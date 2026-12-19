import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { rateRecipe } from '@/lib/db';

export async function POST(request: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const { stars } = (await request.json()) as { stars?: number };
    if (!stars || stars < 1 || stars > 5) {
      return NextResponse.json({ error: 'stars must be between 1 and 5' }, { status: 400 });
    }
    const updated = await rateRecipe(slug, stars);
    if (!updated) {
      return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
    }
    revalidatePath(`/recipes/${slug}`);
    return NextResponse.json({
      ratingValue: updated.ratingValue,
      ratingCount: updated.ratingCount
    });
  } catch {
    return NextResponse.json({ error: 'Invalid rating request' }, { status: 400 });
  }
}
