'use client';

import { useState } from 'react';
import type { Recipe } from '@/types/recipe';

function formatScaledAmount(amount: number | null, scale: number): string {
  if (amount === null) return '';
  const val = amount * scale;
  const rounded = Math.round(val * 100) / 100;
  if (Math.abs(rounded - 0.25) < 0.02) return '1/4';
  if (Math.abs(rounded - 0.33) < 0.03) return '1/3';
  if (Math.abs(rounded - 0.5) < 0.02) return '1/2';
  if (Math.abs(rounded - 0.67) < 0.03) return '2/3';
  if (Math.abs(rounded - 0.75) < 0.02) return '3/4';
  if (Math.abs(rounded - 1.5) < 0.02) return '1 1/2';
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
}

export function RecipeInteractiveCard({ recipe }: { recipe: Recipe }) {
  const [scale, setScale] = useState<number>(1);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [cookMode, setCookMode] = useState<boolean>(false);
  const [rating, setRating] = useState<number>(recipe.ratingValue);
  const [ratingCount, setRatingCount] = useState<number>(recipe.ratingCount);
  const [userRated, setUserRated] = useState<number | null>(null);

  async function toggleCookMode() {
    const next = !cookMode;
    setCookMode(next);
    try {
      if (next && 'wakeLock' in navigator) {
        await (navigator as unknown as { wakeLock: { request: (t: string) => Promise<void> } }).wakeLock.request('screen');
      }
    } catch {
      // Wake lock optional on unsupported browsers
    }
  }

  async function submitRating(stars: number) {
    setUserRated(stars);
    try {
      const res = await fetch(`/api/recipes/${recipe.slug}/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stars })
      });
      if (res.ok) {
        const data = (await res.json()) as { ratingValue: number; ratingCount: number };
        setRating(data.ratingValue);
        setRatingCount(data.ratingCount);
      }
    } catch {
      // Ignore network failure gracefully
    }
  }

  const totalServings = Math.round(recipe.servings * scale);

  return (
    <section
      id="recipe-card"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"
    >
      {/* Top Header Strip */}
      <div className="border-b border-stone-200 bg-stone-50/90 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Verified Air Fryer Recipe Card
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
              {recipe.title}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              By {recipe.author}
              {ratingCount > 0 ? (
                <>
                  {' '}&bull; &#9733; {rating.toFixed(1)} ({ratingCount} ratings)
                </>
              ) : null}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleCookMode}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                cookMode
                  ? 'border-sage-600 bg-sage-600 text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400'
              }`}
            >
              {cookMode ? 'Cook Mode: ON' : 'Cook Mode'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-600 transition-colors"
            >
              Print Recipe
            </button>
          </div>
        </div>

        {/* Key Air Fryer Specs Bar */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-xl bg-white p-3 border border-stone-200/80 text-center">
            <span className="block text-[11px] font-semibold uppercase text-stone-500">Air Fryer Temp</span>
            <span className="mt-0.5 block text-base font-bold text-brand-600">
              {recipe.airFryerTempF}&deg;F / {recipe.airFryerTempC}&deg;C
            </span>
          </div>
          <div className="rounded-xl bg-white p-3 border border-stone-200/80 text-center">
            <span className="block text-[11px] font-semibold uppercase text-stone-500">Prep Time</span>
            <span className="mt-0.5 block text-base font-bold text-stone-900">{recipe.prepMinutes} mins</span>
          </div>
          <div className="rounded-xl bg-white p-3 border border-stone-200/80 text-center">
            <span className="block text-[11px] font-semibold uppercase text-stone-500">Cook Time</span>
            <span className="mt-0.5 block text-base font-bold text-stone-900">{recipe.cookMinutes} mins</span>
          </div>
          <div className="rounded-xl bg-white p-3 border border-stone-200/80 text-center">
            <span className="block text-[11px] font-semibold uppercase text-stone-500">Servings</span>
            <span className="mt-0.5 block text-base font-bold text-stone-900">{totalServings}</span>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-xl bg-sage-50 p-3 border border-sage-100 text-center">
            <span className="block text-[11px] font-semibold uppercase text-sage-700">Meal Prep Life</span>
            <span className="mt-0.5 block text-base font-bold text-sage-700">{recipe.mealPrepDays} Days</span>
          </div>
        </div>
      </div>

      {/* Body: Ingredients & Instructions */}
      <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-12">
        {/* Ingredients Column */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-stone-900">Ingredients</h3>
            <div className="no-print inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-xs font-semibold">
              {[1, 2, 3].map((mult) => (
                <button
                  key={mult}
                  type="button"
                  onClick={() => setScale(mult)}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    scale === mult ? 'bg-brand-600 text-white' : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  {mult}x
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-4 space-y-2.5">
            {recipe.ingredients.map((ing, idx) => {
              const isChecked = Boolean(checked[idx]);
              return (
                <li key={idx} className="flex items-start gap-3">
                  <input
                    id={`ing-${idx}`}
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className="mt-1 h-4 w-4 rounded border-stone-300 text-brand-600 focus:ring-brand-500"
                  />
                  <label
                    htmlFor={`ing-${idx}`}
                    className={`cursor-pointer text-sm leading-relaxed ${
                      isChecked ? 'line-through text-stone-400' : 'text-stone-800'
                    }`}
                  >
                    <strong className="font-semibold text-stone-900">
                      {formatScaledAmount(ing.amount, scale)} {ing.unit}
                    </strong>{' '}
                    {ing.item}
                    {ing.note && <span className="text-stone-500"> ({ing.note})</span>}
                  </label>
                </li>
              );
            })}
          </ul>

          {/* Nutrition Box */}
          <div className="mt-8 rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">
              Macros Per Serving
            </h4>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              <div className="rounded-lg bg-white p-2 border border-stone-200/70">
                <span className="block text-lg font-bold text-stone-900">{recipe.nutrition.calories}</span>
                <span className="text-[11px] text-stone-500">Calories</span>
              </div>
              <div className="rounded-lg bg-sage-50 p-2 border border-sage-100">
                <span className="block text-lg font-bold text-sage-700">{recipe.nutrition.protein}g</span>
                <span className="text-[11px] font-medium text-sage-700">Protein</span>
              </div>
              <div className="rounded-lg bg-white p-2 border border-stone-200/70">
                <span className="block text-lg font-bold text-stone-900">{recipe.nutrition.carbs}g</span>
                <span className="text-[11px] text-stone-500">Carbs</span>
              </div>
              <div className="rounded-lg bg-white p-2 border border-stone-200/70">
                <span className="block text-lg font-bold text-stone-900">{recipe.nutrition.fat}g</span>
                <span className="text-[11px] text-stone-500">Fat</span>
              </div>
            </div>
            <p className="mt-2.5 text-[11px] text-stone-500">
              Fiber: {recipe.nutrition.fiber}g{recipe.nutrition.sodiumMg ? ` • Sodium: ${recipe.nutrition.sodiumMg}mg` : ''}
            </p>
          </div>
        </div>

        {/* Instructions Column */}
        <div className="lg:col-span-7">
          <h3 className="font-serif text-xl font-bold text-stone-900">Step-by-Step Instructions</h3>
          <ol className="mt-4 space-y-5">
            {recipe.steps.map((step, idx) => (
              <li key={idx} id={`step-${idx + 1}`} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <h4 className={`font-semibold text-stone-900 ${cookMode ? 'text-lg' : 'text-base'}`}>
                    {step.title}
                  </h4>
                  <p className={`mt-1 leading-relaxed text-stone-700 ${cookMode ? 'text-base' : 'text-sm'}`}>
                    {step.instruction}
                  </p>
                  {step.tip && (
                    <p className="mt-2 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-900">
                      Chef Tip: {step.tip}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {/* Meal Prep & Reheating Box */}
          <div className="mt-8 rounded-2xl border border-sage-100 bg-sage-50/70 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sage-700">
              Meal Prep Storage &amp; Crispy Reheating
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-700">{recipe.reheatInstructions}</p>
          </div>

          {/* Interactive Star Rating */}
          <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 p-4">
            <div>
              <p className="text-sm font-semibold text-stone-900">Made this recipe?</p>
              <p className="text-xs text-stone-500">
                {userRated ? `Thanks for rating ${userRated}/5 stars!` : 'Tap a star to help other meal preppers.'}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => submitRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  className={`text-2xl transition-transform hover:scale-110 ${
                    (userRated || 0) >= star ? 'text-amber-500' : 'text-stone-300 hover:text-amber-400'
                  }`}
                >
                  &#9733;
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
