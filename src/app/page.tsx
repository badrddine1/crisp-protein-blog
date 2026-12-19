import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllRecipes, getCategories } from '@/lib/db';
import { getSiteName, getSiteUrl } from '@/lib/seo';
import { RecipeExplorer } from '@/components/RecipeExplorer';
import { NewsletterBox } from '@/components/NewsletterBox';

export const revalidate = 300;

export const metadata: Metadata = {
  title: `${getSiteName()} — Crispy Air Fryer & High-Protein Meal Prep Recipes`,
  description:
    'Super-fast high-protein air fryer meal prep recipes (35g–48g protein in under 20 minutes). Complete macro breakdowns, exact air fryer temperatures, and 4-day reheating guides.',
  alternates: { canonical: getSiteUrl() }
};

export default async function HomePage() {
  const [recipes, categories] = await Promise.all([
    getAllRecipes(),
    Promise.resolve(getCategories())
  ]);

  const heroRecipe = recipes.find((r) => r.featured) || recipes[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-16">
      {/* Hero Section */}
      {heroRecipe && (
        <section className="grid items-center gap-8 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
              <span>35g–48g Protein</span>
              <span>&bull;</span>
              <span>Under 20 Minutes</span>
            </div>

            <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl sm:leading-[1.1]">
              Crispy Air Fryer &amp; High-Protein Meal Prep—Without Dry Chicken.
            </h1>

            <p className="text-base leading-relaxed text-stone-600">
              Every recipe is kitchen-tested for exact air fryer temperature, verified macros, and crispy 4-day
              reheating. Skip the 45-minute oven bake and hit your protein goals faster.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/recipes/${heroRecipe.slug}`}
                className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition-colors"
              >
                Try Top Recipe ({heroRecipe.nutrition.protein}g Protein)
              </Link>
              <Link
                href="/guides/air-fryer-meal-prep"
                className="rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 hover:border-stone-400 transition-colors"
              >
                Read Meal Prep Guide
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-stone-200 pt-5 text-center sm:text-left">
              <div>
                <span className="block font-serif text-2xl font-bold text-stone-900">40g+</span>
                <span className="text-xs text-stone-600">Avg Protein / Bowl</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-stone-900">15 min</span>
                <span className="text-xs text-stone-600">Avg Total Time</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-stone-900">4 Days</span>
                <span className="text-xs text-stone-600">Tested Reheat Crisp</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link
              href={`/recipes/${heroRecipe.slug}`}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-stone-100"
            >
              <Image
                src={heroRecipe.image}
                alt={heroRecipe.imageAlt}
                fill
                priority
                fetchPriority="high"
                quality={75}
                sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 90vw, 520px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-950/35 to-transparent p-5 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-200">
                  Featured Recipe &bull; {heroRecipe.totalMinutes} Mins
                </span>
                <p className="mt-0.5 font-serif text-lg font-bold">{heroRecipe.title}</p>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Category Pills for Internal Linking & SEO Topic Clusters */}
      <section aria-labelledby="categories-heading">
        <div className="flex items-end justify-between">
          <div>
            <h2 id="categories-heading" className="font-serif text-2xl font-bold text-stone-900">
              Browse by Protein Category
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Dedicated air fryer hubs for lean chicken, salmon, steak, breakfast, and plant protein.
            </p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group rounded-2xl border border-stone-200 bg-white p-4 hover:border-brand-400 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-brand-600">
                  {cat.name}
                </h3>
                <span className="text-xs font-semibold text-brand-600">&rarr;</span>
              </div>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-600">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Recipe Explorer */}
      <div>
        <div className="mb-5">
          <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
            Latest High-Protein Air Fryer Recipes
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Filter by protein target, cook time, or ingredient to build your weekly prep menu.
          </p>
        </div>
        <RecipeExplorer initialRecipes={recipes} categories={categories} />
      </div>

      {/* Newsletter CTA */}
      <NewsletterBox source="homepage" />
    </div>
  );
}
