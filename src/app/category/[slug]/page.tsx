import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategories, getCategoryBySlug, getRecipesByCategory } from '@/lib/db';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/seo';
import { RecipeCard } from '@/components/RecipeCard';
import { NewsletterBox } from '@/components/NewsletterBox';
import type { RecipeCategorySlug } from '@/types/recipe';

export const revalidate = 300;

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: 'Category Not Found' };

  const siteUrl = getSiteUrl();
  return {
    title: cat.seoTitle,
    description: cat.seoDescription,
    alternates: { canonical: `${siteUrl}/category/${cat.slug}` }
  };
}

export default async function CategoryPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const recipes = await getRecipesByCategory(category.slug as RecipeCategorySlug);
  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: siteUrl },
    { name: category.name, url: `${siteUrl}/category/${category.slug}` }
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <header className="max-w-3xl">
        <Link href="/" className="text-xs font-semibold text-brand-600 hover:underline">
          &larr; All Air Fryer Recipes
        </Link>
        <h1 className="mt-3 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">{category.name}</h1>
        <p className="mt-2 text-base leading-relaxed text-stone-600">{category.description}</p>
      </header>

      {recipes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <p className="font-serif text-lg font-semibold text-stone-800">New recipes coming soon in this category.</p>
          <Link href="/" className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:underline">
            Explore all high-protein recipes &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe, idx) => (
            <RecipeCard key={recipe.slug} recipe={recipe} priority={idx < 3} />
          ))}
        </div>
      )}

      <NewsletterBox source={`category:${category.slug}`} />
    </div>
  );
}
