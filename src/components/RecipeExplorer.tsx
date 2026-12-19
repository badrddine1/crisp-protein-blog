'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Recipe, RecipeCategory } from '@/types/recipe';
import { RecipeCard } from './RecipeCard';

interface Props {
  initialRecipes: Recipe[];
  categories: RecipeCategory[];
  initialQuery?: string;
}

export function RecipeExplorer({ initialRecipes, categories, initialQuery = '' }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<string>('all');
  const [minProtein, setMinProtein] = useState<number>(0);
  const [maxTime, setMaxTime] = useState<number>(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q');
    if (qParam) setQuery(qParam);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialRecipes.filter((r) => {
      if (category !== 'all' && r.category !== category) return false;
      if (minProtein > 0 && r.nutrition.protein < minProtein) return false;
      if (maxTime > 0 && r.totalMinutes > maxTime) return false;
      if (q) {
        const hay = `${r.title} ${r.excerpt} ${r.tags.join(' ')} ${r.ingredients.map((i) => i.item).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialRecipes, query, category, minProtein, maxTime]);

  return (
    <section id="recipes" className="scroll-mt-24">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="recipe-search" className="sr-only">
              Search air fryer recipes
            </label>
            <input
              id="recipe-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chicken, salmon, tofu, cottage cheese..."
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm text-stone-800 focus:border-brand-500 focus:bg-white focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Minimum protein"
              value={minProtein}
              onChange={(e) => setMinProtein(Number(e.target.value))}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm text-stone-800 focus:border-brand-500 focus:bg-white focus:outline-none"
            >
              <option value={0}>Any Protein</option>
              <option value={30}>30g+ Protein</option>
              <option value={40}>40g+ Protein</option>
              <option value={45}>45g+ Protein</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Maximum total time"
              value={maxTime}
              onChange={(e) => setMaxTime(Number(e.target.value))}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm text-stone-800 focus:border-brand-500 focus:bg-white focus:outline-none"
            >
              <option value={0}>Any Time</option>
              <option value={15}>&le; 15 mins</option>
              <option value={20}>&le; 20 mins</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-xs text-stone-600">
        <span>
          Showing <strong className="text-stone-900">{filtered.length}</strong> high-protein air fryer recipes
        </span>
        {(query || category !== 'all' || minProtein > 0 || maxTime > 0) && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setMinProtein(0);
              setMaxTime(0);
            }}
            className="font-semibold text-brand-600 hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <p className="font-serif text-lg font-semibold text-stone-800">No recipes match those filters.</p>
          <p className="mt-1 text-sm text-stone-500">Try lowering the protein threshold or clearing your search term.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      )}
    </section>
  );
}
