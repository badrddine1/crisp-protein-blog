import type { Recipe } from '@/types/recipe';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://crispprep.vercel.app';
  return raw.replace(/\/+$/, '');
}

export function getSiteName(): string {
  return process.env.NEXT_PUBLIC_SITE_NAME || 'CrispPrep';
}

export function toIsoDuration(minutes: number): string {
  return `PT${Math.max(1, Math.round(minutes))}M`;
}

export function formatIngredientLine(ing: Recipe['ingredients'][number]): string {
  const parts = [
    ing.amount !== null ? String(ing.amount) : '',
    ing.unit,
    ing.item,
    ing.note ? `(${ing.note})` : ''
  ].filter(Boolean);
  return parts.join(' ').trim();
}

export function buildWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  const siteName = getSiteName();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    description: 'Super-fast high-protein air fryer meal prep recipes with exact macros, cook times, and 4-day reheating guides.',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

export function buildRecipeJsonLd(recipe: Recipe) {
  const siteUrl = getSiteUrl();
  const siteName = getSiteName();
  const imageUrl = recipe.image.startsWith('http') ? recipe.image : `${siteUrl}${recipe.image}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.seoDescription || recipe.excerpt,
    image: [imageUrl],
    author: {
      '@type': 'Person',
      name: recipe.author
    },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: siteUrl
    },
    datePublished: recipe.publishedAt,
    dateModified: recipe.updatedAt,
    prepTime: toIsoDuration(recipe.prepMinutes),
    cookTime: toIsoDuration(recipe.cookMinutes),
    totalTime: toIsoDuration(recipe.totalMinutes),
    recipeYield: `${recipe.servings} servings`,
    recipeCategory: recipe.category,
    recipeCuisine: 'American',
    keywords: [recipe.focusKeyword, ...recipe.tags].join(', '),
    nutrition: {
      '@type': 'NutritionInformation',
      calories: `${recipe.nutrition.calories} calories`,
      proteinContent: `${recipe.nutrition.protein} g`,
      carbohydrateContent: `${recipe.nutrition.carbs} g`,
      fatContent: `${recipe.nutrition.fat} g`,
      fiberContent: `${recipe.nutrition.fiber} g`,
      ...(recipe.nutrition.sodiumMg ? { sodiumContent: `${recipe.nutrition.sodiumMg} mg` } : {})
    },
    recipeIngredient: recipe.ingredients.map(formatIngredientLine),
    recipeInstructions: recipe.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.title,
      text: step.instruction,
      url: `${siteUrl}/recipes/${recipe.slug}#step-${i + 1}`
    })),
    // Only emit ratings backed by real reader votes (Google structured data policy)
    ...(recipe.ratingCount > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: recipe.ratingValue,
            ratingCount: recipe.ratingCount,
            bestRating: 5,
            worstRating: 1
          }
        }
      : {})
  };
}

export function buildFaqJsonLd(recipe: Recipe) {
  if (!recipe.faqs?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: recipe.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}
