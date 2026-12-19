import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { deleteRecipeBySlug, getRecipeBySlug } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/auth';

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) {
    return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
  }
  return NextResponse.json({ recipe });
}

export async function DELETE(request: Request, context: { params: Promise<{ slug: string }> }) {
  if (!(await isAdminAuthenticated(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { slug } = await context.params;
  const deleted = await deleteRecipeBySlug(slug);
  if (!deleted) {
    return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
  }
  revalidatePath('/');
  revalidatePath(`/recipes/${slug}`);
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ deleted: true, slug });
}
