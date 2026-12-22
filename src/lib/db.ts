import fs from 'fs';
import path from 'path';
import { cache } from 'react';
import { neon } from '@neondatabase/serverless';
import { CATEGORIES, SEED_RECIPES } from '@/data/seed-recipes';
import type { Recipe, RecipeCategory, RecipeCategorySlug, Subscriber } from '@/types/recipe';

interface StoreState {
  recipes: Recipe[];
  subscribers: Subscriber[];
}

const RUNTIME_FILE = path.join(process.cwd(), 'data', 'runtime-store.json');

// In-memory fallback for local dev or serverless environments without DATABASE_URL
let memoryStore: StoreState | null = null;
let neonInitPromise: Promise<void> | null = null;

function getNeonUrl(): string | null {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || null;
}

export function getActiveStorageMode(): 'neon-postgres' | 'supabase' | 'local-json-seed' {
  if (getNeonUrl()) return 'neon-postgres';
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return 'supabase';
  return 'local-json-seed';
}

function getSql() {
  const url = getNeonUrl();
  if (!url) throw new Error('DATABASE_URL is not configured');
  return neon(url);
}

async function ensureNeonReady(): Promise<void> {
  if (!getNeonUrl()) return;
  if (!neonInitPromise) {
    neonInitPromise = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS recipes (
          slug TEXT PRIMARY KEY,
          category TEXT NOT NULL,
          published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          payload JSONB NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS subscribers (
          id BIGSERIAL PRIMARY KEY,
          email TEXT NOT NULL UNIQUE,
          source TEXT NOT NULL DEFAULT 'homepage',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_recipes_category ON recipes (category)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_recipes_published_at ON recipes (published_at DESC)`;

      // Insert any seed recipes missing from the DB (new articles added in code).
      // Existing rows are never overwritten, so reader ratings and admin edits persist.
      for (const recipe of SEED_RECIPES) {
        await sql`
          INSERT INTO recipes (slug, category, published_at, payload)
          VALUES (${recipe.slug}, ${recipe.category}, ${recipe.publishedAt}, ${JSON.stringify(recipe)}::jsonb)
          ON CONFLICT (slug) DO NOTHING
        `;
        if (recipe.image.startsWith('https://')) {
          await sql`
            UPDATE recipes
            SET payload = jsonb_set(payload, '{image}', to_jsonb(${recipe.image}::text))
            WHERE slug = ${recipe.slug}
              AND (
                payload->>'image' LIKE '/images/recipes/%'
                OR payload->>'image' LIKE 'https://pub-5c7731729b5446a78886b7e14a6e060c.r2.dev/%'
                OR payload->>'image' LIKE 'https://images.mealmasterpiece.com/recipes/%.jpg'
              )
          `;
        }
      }
    })().catch((err) => {
      neonInitPromise = null;
      throw err;
    });
  }
  return neonInitPromise;
}

function hasSupabaseConfig(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

async function supabaseFetch<T>(tablePath: string, init?: RequestInit): Promise<T> {
  const url = `${process.env.SUPABASE_URL}/rest/v1/${tablePath}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY!}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(init?.headers || {})
    },
    cache: 'no-store'
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase REST error (${res.status}): ${text}`);
  }
  if (res.status === 204) return [] as unknown as T;
  return res.json() as Promise<T>;
}

function readLocalStore(): StoreState {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(RUNTIME_FILE)) {
      const raw = fs.readFileSync(RUNTIME_FILE, 'utf8');
      const parsed = JSON.parse(raw) as StoreState;
      if (Array.isArray(parsed.recipes) && parsed.recipes.length > 0) {
        memoryStore = parsed;
        return memoryStore;
      }
    }
  } catch {
    // Read-only filesystem fallback
  }
  memoryStore = {
    recipes: structuredClone(SEED_RECIPES),
    subscribers: []
  };
  return memoryStore;
}

function writeLocalStore(state: StoreState): void {
  memoryStore = state;
  try {
    const dir = path.dirname(RUNTIME_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(RUNTIME_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch {
    // Gracefully stay in-memory on read-only disk
  }
}

export function getCategories(): RecipeCategory[] {
  return CATEGORIES;
}

export function getCategoryBySlug(slug: string): RecipeCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const getAllRecipes = cache(async (): Promise<Recipe[]> => {
  if (getNeonUrl()) {
    try {
      await ensureNeonReady();
      const sql = getSql();
      const rows = await sql`SELECT payload FROM recipes ORDER BY published_at DESC`;
      if (rows.length > 0) {
        return rows.map((r) => (r as { payload: Recipe }).payload);
      }
    } catch {
      // Fall back to seed data if DB is temporarily unreachable during build
    }
  }

  if (hasSupabaseConfig()) {
    try {
      const rows = await supabaseFetch<Array<{ payload: Recipe }>>('recipes?select=payload&order=published_at.desc');
      if (rows.length > 0) return rows.map((r) => r.payload);
    } catch {
      // Fall back to seed data
    }
  }

  const store = readLocalStore();
  return [...store.recipes].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
});

export const getRecipeBySlug = cache(async (slug: string): Promise<Recipe | null> => {
  const recipes = await getAllRecipes();
  return recipes.find((r) => r.slug === slug) ?? null;
});

export const getRecipesByCategory = cache(async (category: RecipeCategorySlug): Promise<Recipe[]> => {
  const recipes = await getAllRecipes();
  return recipes.filter((r) => r.category === category);
});

export async function filterRecipes(params: {
  q?: string;
  category?: string;
  minProtein?: number;
  maxTime?: number;
}): Promise<Recipe[]> {
  let list = await getAllRecipes();
  if (params.category && params.category !== 'all') {
    list = list.filter((r) => r.category === params.category);
  }
  if (params.minProtein && params.minProtein > 0) {
    list = list.filter((r) => r.nutrition.protein >= params.minProtein!);
  }
  if (params.maxTime && params.maxTime > 0) {
    list = list.filter((r) => r.totalMinutes <= params.maxTime!);
  }
  if (params.q?.trim()) {
    const q = params.q.trim().toLowerCase();
    list = list.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.excerpt.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q)) ||
        r.ingredients.some((i) => i.item.toLowerCase().includes(q))
    );
  }
  return list;
}

export async function upsertRecipe(recipe: Recipe): Promise<Recipe> {
  if (getNeonUrl()) {
    await ensureNeonReady();
    const sql = getSql();
    await sql`
      INSERT INTO recipes (slug, category, published_at, payload)
      VALUES (${recipe.slug}, ${recipe.category}, ${recipe.publishedAt}, ${JSON.stringify(recipe)}::jsonb)
      ON CONFLICT (slug) DO UPDATE SET
        category = EXCLUDED.category,
        published_at = EXCLUDED.published_at,
        payload = EXCLUDED.payload
    `;
    return recipe;
  }

  if (hasSupabaseConfig()) {
    await supabaseFetch('recipes?on_conflict=slug', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify({
        slug: recipe.slug,
        category: recipe.category,
        published_at: recipe.publishedAt,
        payload: recipe
      })
    });
    return recipe;
  }

  const store = readLocalStore();
  const idx = store.recipes.findIndex((r) => r.slug === recipe.slug);
  if (idx >= 0) {
    store.recipes[idx] = recipe;
  } else {
    store.recipes.unshift(recipe);
  }
  writeLocalStore(store);
  return recipe;
}

export async function deleteRecipeBySlug(slug: string): Promise<boolean> {
  if (getNeonUrl()) {
    await ensureNeonReady();
    const sql = getSql();
    const deleted = await sql`DELETE FROM recipes WHERE slug = ${slug} RETURNING slug`;
    return deleted.length > 0;
  }

  if (hasSupabaseConfig()) {
    await supabaseFetch(`recipes?slug=eq.${encodeURIComponent(slug)}`, { method: 'DELETE' });
    return true;
  }

  const store = readLocalStore();
  const prevLen = store.recipes.length;
  store.recipes = store.recipes.filter((r) => r.slug !== slug);
  writeLocalStore(store);
  return store.recipes.length < prevLen;
}

export async function rateRecipe(slug: string, stars: number): Promise<Recipe | null> {
  const clamped = Math.max(1, Math.min(5, Math.round(stars)));
  const existing = await getRecipeBySlug(slug);
  if (!existing) return null;

  const totalScore = existing.ratingValue * existing.ratingCount + clamped;
  const nextCount = existing.ratingCount + 1;
  const updated: Recipe = {
    ...existing,
    ratingValue: Number((totalScore / nextCount).toFixed(2)),
    ratingCount: nextCount,
    updatedAt: new Date().toISOString()
  };

  return upsertRecipe(updated);
}

export async function addSubscriber(email: string, source = 'homepage'): Promise<Subscriber> {
  const normalized = email.trim().toLowerCase();
  const sub: Subscriber = {
    id: `sub-${Date.now()}`,
    email: normalized,
    source,
    createdAt: new Date().toISOString()
  };

  if (getNeonUrl()) {
    await ensureNeonReady();
    const sql = getSql();
    await sql`
      INSERT INTO subscribers (email, source, created_at)
      VALUES (${normalized}, ${source}, ${sub.createdAt})
      ON CONFLICT (email) DO NOTHING
    `;
    return sub;
  }

  if (hasSupabaseConfig()) {
    await supabaseFetch('subscribers?on_conflict=email', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify({
        email: normalized,
        source,
        created_at: sub.createdAt
      })
    });
    return sub;
  }

  const store = readLocalStore();
  if (!store.subscribers.some((s) => s.email === normalized)) {
    store.subscribers.unshift(sub);
    writeLocalStore(store);
  }
  return sub;
}

export async function getSubscribers(): Promise<Subscriber[]> {
  if (getNeonUrl()) {
    try {
      await ensureNeonReady();
      const sql = getSql();
      const rows = await sql`SELECT id, email, source, created_at FROM subscribers ORDER BY created_at DESC`;
      return rows.map((r) => {
        const row = r as { id: number | string; email: string; source: string; created_at: string };
        return {
          id: String(row.id),
          email: row.email,
          source: row.source,
          createdAt: new Date(row.created_at).toISOString()
        };
      });
    } catch {
      return [];
    }
  }

  if (hasSupabaseConfig()) {
    try {
      const rows = await supabaseFetch<Array<{ id: string; email: string; source: string; created_at: string }>>(
        'subscribers?select=*&order=created_at.desc'
      );
      return rows.map((r) => ({ id: String(r.id), email: r.email, source: r.source, createdAt: r.created_at }));
    } catch {
      return [];
    }
  }

  return readLocalStore().subscribers;
}
