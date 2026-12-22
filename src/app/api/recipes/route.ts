import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { filterRecipes, upsertRecipe } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/auth';
import type { Recipe } from '@/types/recipe';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || undefined;
  const category = searchParams.get('category') || undefined;
  const minProtein = Number(searchParams.get('minProtein')) || undefined;
  const maxTime = Number(searchParams.get('maxTime')) || undefined;

  const recipes = await filterRecipes({ q, category, minProtein, maxTime });
  return NextResponse.json(
    { count: recipes.length, recipes },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300'
      }
    }
  );
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Recipe>;
    if (!body.title || !body.category) {
      return NextResponse.json({ error: 'title and category are required' }, { status: 400 });
    }

    const slug = (body.slug || body.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const now = new Date().toISOString();
    const prepMinutes = Number(body.prepMinutes) || 5;
    const cookMinutes = Number(body.cookMinutes) || 12;
    const tempF = Number(body.airFryerTempF) || 400;

    const recipe: Recipe = {
      id: body.id || `rec-${Date.now()}`,
      slug,
      title: body.title.trim(),
      shortTitle: body.shortTitle?.trim() || body.title.trim(),
      excerpt: body.excerpt?.trim() || 'High-protein air fryer meal prep recipe ready in under 20 minutes.',
      intro: body.intro?.trim() || body.excerpt?.trim() || '',
      whyItWorks: Array.isArray(body.whyItWorks) && body.whyItWorks.length > 0 ? body.whyItWorks : ['High-protein macro ratio', 'Crispy air fryer texture in minutes'],
      category: body.category,
      tags: Array.isArray(body.tags) ? body.tags : ['air fryer', 'high protein', 'meal prep'],
      image: body.image?.trim() || 'https://pub-5c7731729b5446a78886b7e14a6e060c.r2.dev/recipes/honey-garlic-chicken.jpg',
      imageAlt: body.imageAlt?.trim() || body.title.trim(),
      prepMinutes,
      cookMinutes,
      totalMinutes: prepMinutes + cookMinutes,
      servings: Number(body.servings) || 4,
      airFryerTempF: tempF,
      airFryerTempC: Math.round(((tempF - 32) * 5) / 9),
      difficulty: body.difficulty || 'Easy',
      mealPrepDays: Number(body.mealPrepDays) || 4,
      reheatInstructions: body.reheatInstructions?.trim() || 'Air fry at 350°F for 3 minutes until crispy and warmed through.',
      nutrition: {
        calories: Number(body.nutrition?.calories) || 420,
        protein: Number(body.nutrition?.protein) || 40,
        carbs: Number(body.nutrition?.carbs) || 35,
        fat: Number(body.nutrition?.fat) || 12,
        fiber: Number(body.nutrition?.fiber) || 4,
        sodiumMg: Number(body.nutrition?.sodiumMg) || 550
      },
      ingredients: Array.isArray(body.ingredients) ? body.ingredients : [],
      steps: Array.isArray(body.steps) ? body.steps : [],
      proTips: Array.isArray(body.proTips) ? body.proTips : [],
      faqs: Array.isArray(body.faqs) ? body.faqs : [],
      ratingValue: body.ratingValue ?? 0,
      ratingCount: body.ratingCount ?? 0,
      views: body.views ?? 0,
      author: body.author?.trim() || 'Chef Maya Lin, RD',
      publishedAt: body.publishedAt || now,
      updatedAt: now,
      seoTitle: body.seoTitle?.trim() || body.title.trim(),
      seoDescription: body.seoDescription?.trim() || body.excerpt?.trim() || '',
      focusKeyword: body.focusKeyword?.trim() || slug.replace(/-/g, ' '),
      featured: Boolean(body.featured)
    };

    const saved = await upsertRecipe(recipe);
    revalidatePath('/');
    revalidatePath(`/recipes/${saved.slug}`);
    revalidatePath(`/category/${saved.category}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ recipe: saved }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Failed to save recipe' }, { status: 500 });
  }
}
