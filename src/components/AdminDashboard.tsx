'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Recipe, RecipeCategory, RecipeCategorySlug, Subscriber } from '@/types/recipe';

interface Props {
  initialAuthenticated: boolean;
  initialRecipes: Recipe[];
  initialSubscribers: Subscriber[];
  categories: RecipeCategory[];
}

export function AdminDashboard({
  initialAuthenticated,
  initialRecipes,
  initialSubscribers,
  categories
}: Props) {
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [subscribers, setSubscribers] = useState<Subscriber[]>(initialSubscribers);
  const [statusMsg, setStatusMsg] = useState('');

  // Quick Publish Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<RecipeCategorySlug>('chicken');
  const [excerpt, setExcerpt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [protein, setProtein] = useState(40);
  const [calories, setCalories] = useState(420);
  const [carbs, setCarbs] = useState(32);
  const [fat, setFat] = useState(11);
  const [prepMinutes, setPrepMinutes] = useState(6);
  const [cookMinutes, setCookMinutes] = useState(12);
  const [airFryerTempF, setAirFryerTempF] = useState(400);
  const [ingredientsText, setIngredientsText] = useState(
    '24 | oz | chicken breast | cubed\n1 | tbsp | olive oil |\n1 | tsp | garlic powder |'
  );
  const [stepsText, setStepsText] = useState(
    'Preheat Air Fryer | Preheat basket to 400F for 3 minutes.\nSeason & Cook | Toss chicken with seasoning and air fry 10-12 minutes shaking halfway.'
  );

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    if (!res.ok) {
      setAuthError('Wrong admin password. Check ADMIN_PASSWORD in your environment variables.');
      return;
    }
    setAuthed(true);
    const subRes = await fetch('/api/newsletter');
    if (subRes.ok) {
      const data = (await subRes.json()) as { subscribers: Subscriber[] };
      setSubscribers(data.subscribers || []);
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/login', { method: 'DELETE' });
    setAuthed(false);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setStatusMsg('Uploading hero image to Cloudflare R2...');
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (title.trim()) {
        formData.append('slug', title.trim());
      }
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setStatusMsg(`Upload error: ${data.error || 'Could not upload image'}`);
        return;
      }
      setImageUrl(data.url);
      if (!imageAlt && title.trim()) {
        setImageAlt(title.trim());
      }
      setStatusMsg(`Uploaded hero photo to Cloudflare R2: ${data.url}`);
    } catch {
      setStatusMsg('Upload error: Network failure while uploading to Cloudflare R2.');
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleCreateRecipe(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg('Publishing recipe & revalidating SEO pages...');

    const ingredients = ingredientsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [amt, unit, item, note] = line.split('|').map((p) => p.trim());
        return {
          amount: amt ? Number(amt) || null : null,
          unit: unit || '',
          item: item || line,
          note: note || undefined
        };
      });

    const steps = stepsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line, i) => {
        const [stepTitle, instruction] = line.split('|').map((p) => p.trim());
        return {
          title: instruction ? stepTitle : `Step ${i + 1}`,
          instruction: instruction || stepTitle
        };
      });

    const res = await fetch('/api/recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        category,
        excerpt,
        intro: excerpt,
        image: imageUrl.trim() || undefined,
        imageAlt: imageAlt.trim() || title.trim(),
        prepMinutes,
        cookMinutes,
        airFryerTempF,
        nutrition: { calories, protein, carbs, fat, fiber: 4 },
        ingredients,
        steps
      })
    });

    const data = (await res.json()) as { recipe?: Recipe; error?: string };
    if (!res.ok || !data.recipe) {
      setStatusMsg(`Error: ${data.error || 'Could not publish recipe'}`);
      return;
    }

    setRecipes((prev) => [data.recipe!, ...prev.filter((r) => r.slug !== data.recipe!.slug)]);
    setTitle('');
    setExcerpt('');
    setImageUrl('');
    setImageAlt('');
    setStatusMsg(`Published "${data.recipe.title}" and updated sitemap + ISR cache!`);
  }

  async function handleDelete(slug: string) {
    const res = await fetch(`/api/recipes/${slug}`, { method: 'DELETE' });
    if (res.ok) {
      setRecipes((prev) => prev.filter((r) => r.slug !== slug));
      setStatusMsg(`Deleted recipe "${slug}"`);
    }
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md py-16">
        <form onSubmit={handleLogin} className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-stone-900">CrispPrep Admin CMS</h1>
          <p className="text-xs text-stone-500">
            Sign in with your <code className="rounded bg-stone-100 px-1 py-0.5">ADMIN_PASSWORD</code> (default dev:{' '}
            <code className="rounded bg-stone-100 px-1 py-0.5">changeme-admin-2026</code>).
          </p>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
          />
          {authError && <p className="text-xs text-red-600">{authError}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-stone-900 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <h1 className="font-serif text-3xl font-bold text-stone-900">CrispPrep Admin CMS</h1>
          <p className="text-sm text-stone-600">
            Publish SEO-ready recipes with automatic Schema.org JSON-LD &amp; Vercel ISR revalidation.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
        >
          Sign Out
        </button>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-sage-200 bg-sage-50 px-4 py-3 text-sm font-medium text-sage-700">
          {statusMsg}
        </div>
      )}

      {/* Publish New Recipe Form */}
      <form onSubmit={handleCreateRecipe} className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl font-bold text-stone-900">Publish New Air Fryer Recipe</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-stone-700">SEO Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Air Fryer Lemon Pepper Chicken Thighs (44g Protein)"
              className="mt-1 w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as RecipeCategorySlug)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm"
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700">Meta Description / Excerpt</label>
          <textarea
            required
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Crispy high-protein air fryer lemon pepper chicken ready in 15 minutes..."
            className="mt-1 w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm"
          />
        </div>

        <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="block text-xs font-semibold text-stone-700">
              Hero Image (Direct Upload to Cloudflare R2)
            </label>
            <label className="cursor-pointer rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600 transition-colors">
              {uploadingImage ? 'Uploading...' : 'Upload Photo to R2'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleImageUpload}
                disabled={uploadingImage}
                className="hidden"
              />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://pub-5c7731729b5446a78886b7e14a6e060c.r2.dev/recipes/..."
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs"
            />
            <input
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              placeholder="Descriptive SEO alt text for the photo"
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs"
            />
          </div>
          {imageUrl && (
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-white max-w-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt={imageAlt || 'Uploaded preview'} className="aspect-video w-full object-cover" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-7">
          <div>
            <label className="block text-[11px] font-semibold text-stone-600">Protein (g)</label>
            <input type="number" value={protein} onChange={(e) => setProtein(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-stone-600">Calories</label>
            <input type="number" value={calories} onChange={(e) => setCalories(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-stone-600">Carbs (g)</label>
            <input type="number" value={carbs} onChange={(e) => setCarbs(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-stone-600">Fat (g)</label>
            <input type="number" value={fat} onChange={(e) => setFat(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-stone-600">Prep (m)</label>
            <input type="number" value={prepMinutes} onChange={(e) => setPrepMinutes(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-stone-600">Cook (m)</label>
            <input type="number" value={cookMinutes} onChange={(e) => setCookMinutes(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-stone-600">Temp (&deg;F)</label>
            <input type="number" value={airFryerTempF} onChange={(e) => setAirFryerTempF(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-stone-700">
              Ingredients (one per line: amount | unit | item | note)
            </label>
            <textarea
              rows={4}
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700">
              Steps (one per line: Step Title | Instruction)
            </label>
            <textarea
              rows={4}
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 font-mono text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
        >
          Publish Recipe &amp; Revalidate SEO Cache
        </button>
      </form>

      {/* Published Recipes Table */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6">
        <h2 className="font-serif text-xl font-bold text-stone-900">Published Recipes ({recipes.length})</h2>
        <div className="mt-4 divide-y divide-stone-100">
          {recipes.map((r) => (
            <div key={r.slug} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <div>
                <Link href={`/recipes/${r.slug}`} className="font-semibold text-stone-900 hover:text-brand-600">
                  {r.title}
                </Link>
                <p className="text-xs text-stone-500">
                  {r.nutrition.protein}g protein &bull; {r.totalMinutes} min &bull; &#9733; {r.ratingValue} ({r.ratingCount})
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(r.slug)}
                className="rounded-lg border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Subscribers */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6">
        <h2 className="font-serif text-xl font-bold text-stone-900">
          Newsletter Subscribers ({subscribers.length})
        </h2>
        {subscribers.length === 0 ? (
          <p className="mt-2 text-sm text-stone-500">No subscribers yet.</p>
        ) : (
          <ul className="mt-3 space-y-1.5 text-sm text-stone-700">
            {subscribers.map((s) => (
              <li key={s.id}>
                {s.email} <span className="text-xs text-stone-400">({s.source})</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
