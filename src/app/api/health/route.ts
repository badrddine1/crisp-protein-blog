import { NextResponse } from 'next/server';
import { getActiveStorageMode, getAllRecipes } from '@/lib/db';

export async function GET() {
  const storage = getActiveStorageMode();
  const recipes = await getAllRecipes();
  return NextResponse.json({
    ok: true,
    storage,
    recipeCount: recipes.length,
    timestamp: new Date().toISOString()
  });
}
