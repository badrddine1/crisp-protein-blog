import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllRecipes, getCategoryBySlug, getRecipeBySlug } from '@/lib/db';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildRecipeJsonLd, getSiteUrl } from '@/lib/seo';
import { RecipeInteractiveCard } from '@/components/RecipeInteractiveCard';
import { RecipeCard } from '@/components/RecipeCard';
import { NewsletterBox } from '@/components/NewsletterBox';

export const revalidate = 300;

export async function generateStaticParams() {
  const recipes = await getAllRecipes();
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) return { title: 'Recipe Not Found' };

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/recipes/${recipe.slug}`;
  const ogImage = recipe.image.startsWith('http') ? recipe.image : `${siteUrl}${recipe.image}`;

  return {
    title: recipe.seoTitle || recipe.title,
    description: recipe.seoDescription || recipe.excerpt,
    keywords: [recipe.focusKeyword, ...recipe.tags],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: recipe.seoTitle || recipe.title,
      description: recipe.seoDescription || recipe.excerpt,
      publishedTime: recipe.publishedAt,
      modifiedTime: recipe.updatedAt,
      authors: [recipe.author],
      images: [{ url: ogImage, width: 1200, height: 675, alt: recipe.imageAlt }]
    },
    twitter: {
      card: 'summary_large_image',
      title: recipe.seoTitle || recipe.title,
      description: recipe.seoDescription || recipe.excerpt,
      images: [ogImage]
    }
  };
}

export default async function RecipeDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [recipe, allRecipes] = await Promise.all([getRecipeBySlug(slug), getAllRecipes()]);

  if (!recipe) notFound();

  const category = getCategoryBySlug(recipe.category);
  // Internal linking: same-category recipes first, then newest others
  const others = allRecipes.filter((r) => r.slug !== recipe.slug);
  const related = [
    ...others.filter((r) => r.category === recipe.category),
    ...others.filter((r) => r.category !== recipe.category)
  ].slice(0, 3);
  const siteUrl = getSiteUrl();

  const recipeJsonLd = buildRecipeJsonLd(recipe);
  const faqJsonLd = buildFaqJsonLd(recipe);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: siteUrl },
    { name: category?.name || recipe.category, url: `${siteUrl}/category/${recipe.category}` },
    { name: recipe.shortTitle, url: `${siteUrl}/recipes/${recipe.slug}` }
  ]);

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Structured Data for Google Rich Recipe Snippets & FAQ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="no-print mb-5 flex flex-wrap items-center gap-2 text-xs text-stone-500">
        <Link href="/" className="hover:text-brand-600">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${recipe.category}`} className="hover:text-brand-600">
          {category?.name || recipe.category}
        </Link>
        <span>/</span>
        <span className="font-medium text-stone-800">{recipe.shortTitle}</span>
      </nav>

      {/* Editorial Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-sage-700 px-3 py-1 text-white">{recipe.nutrition.protein}g Protein</span>
          <span className="rounded-full bg-brand-100 px-3 py-1 text-brand-700">
            {recipe.airFryerTempF}&deg;F &bull; {recipe.totalMinutes} Mins Total
          </span>
          <span className="rounded-full bg-stone-200/80 px-3 py-1 text-stone-700">
            {recipe.nutrition.calories} kcal
          </span>
        </div>

        <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl sm:leading-[1.12]">
          {recipe.title}
        </h1>

        <p className="text-base leading-relaxed text-stone-600 sm:text-lg">{recipe.excerpt}</p>

        <div className="no-print flex flex-wrap items-center justify-between gap-4 border-y border-stone-200 py-3.5 text-xs text-stone-600">
          <div>
            By <strong className="text-stone-900">{recipe.author}</strong> &bull; Updated{' '}
            <time dateTime={recipe.updatedAt}>
              {new Date(recipe.updatedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </time>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#recipe-card"
              className="rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 transition-colors"
            >
              Jump to Recipe &darr;
            </a>
          </div>
        </div>
      </header>

      {/* LCP Hero Image */}
      <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-3xl bg-stone-100 shadow-sm">
        <Image
          src={recipe.image}
          alt={recipe.imageAlt}
          fill
          priority
          fetchPriority="high"
          quality={80}
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      {/* Intro & Why This Recipe Works (High E-E-A-T Helpful Content) */}
      <div className="mt-8 space-y-6 text-base leading-relaxed text-stone-700">
        <p>{recipe.intro}</p>

        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-stone-900">Why This Air Fryer Recipe Works</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-700">
            {recipe.whyItWorks.map((point, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="font-bold text-sage-600">&#10003;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interactive Recipe Card (Scaler + Checkboxes + Cook Mode + Print + Ratings) */}
      <div className="mt-10">
        <RecipeInteractiveCard recipe={recipe} />
      </div>

      {/* Pro Tips */}
      {recipe.proTips.length > 0 && (
        <section className="mt-10 rounded-2xl border border-brand-200/80 bg-brand-50/60 p-6">
          <h2 className="font-serif text-xl font-bold text-stone-900">Chef Notes &amp; Swaps</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700">
            {recipe.proTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ Section (Matches FAQPage JSON-LD for Google People Also Ask) */}
      {recipe.faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-stone-900">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-3">
            {recipe.faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-stone-200 bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-stone-900 flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="ml-4 text-brand-600 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related Recipes for Strong Internal Linking */}
      <section className="no-print mt-14 border-t border-stone-200 pt-10">
        <h2 className="font-serif text-2xl font-bold text-stone-900">More High-Protein Air Fryer Meals</h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          {related.map((item) => (
            <RecipeCard key={item.slug} recipe={item} />
          ))}
        </div>
      </section>

      <div className="mt-12">
        <NewsletterBox source={`recipe:${recipe.slug}`} />
      </div>
    </article>
  );
}
