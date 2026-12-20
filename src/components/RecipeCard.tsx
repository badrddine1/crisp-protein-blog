import Image from 'next/image';
import Link from 'next/link';
import type { Recipe } from '@/types/recipe';

export function RecipeCard({ recipe, priority = false }: { recipe: Recipe; priority?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/recipes/${recipe.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <Image
          src={recipe.image}
          alt={recipe.imageAlt}
          fill
          priority={priority}
          quality={75}
          sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 46vw, 360px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-sage-700/95 px-2.5 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-sm">
            {recipe.nutrition.protein}g Protein
          </span>
          <span className="rounded-full bg-stone-900/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {recipe.totalMinutes} min
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs font-medium text-stone-600">
          <Link
            href={`/category/${recipe.category}`}
            className="uppercase tracking-wider text-brand-700 hover:underline"
          >
            {recipe.category.replace('-', ' & ')}
          </Link>
          {recipe.ratingCount > 0 ? (
            <span aria-label={`Rated ${recipe.ratingValue} out of 5`}>
              &#9733; {recipe.ratingValue.toFixed(1)} ({recipe.ratingCount})
            </span>
          ) : (
            <span className="font-semibold text-sage-700">New</span>
          )}
        </div>

        <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-stone-900 group-hover:text-brand-600 transition-colors">
          <Link href={`/recipes/${recipe.slug}`}>{recipe.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">{recipe.excerpt}</p>

        <div className="mt-auto pt-4">
          <div className="grid grid-cols-3 divide-x divide-stone-200 rounded-xl bg-stone-50 py-2 text-center text-xs">
            <div>
              <span className="block font-bold text-stone-900">{recipe.nutrition.calories}</span>
              <span className="text-stone-600">kcal</span>
            </div>
            <div>
              <span className="block font-bold text-sage-700">{recipe.nutrition.protein}g</span>
              <span className="text-stone-600">protein</span>
            </div>
            <div>
              <span className="block font-bold text-stone-900">{recipe.airFryerTempF}&deg;F</span>
              <span className="text-stone-600">air fryer</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
