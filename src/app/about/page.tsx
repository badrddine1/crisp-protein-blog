import type { Metadata } from 'next';
import Link from 'next/link';
import { getSiteName, getSiteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About CrispPrep & Our Nutrition Testing Standards',
  description:
    'Learn how CrispPrep tests every air fryer recipe for exact temperatures, USDA macro accuracy, and 4-day meal prep reheating quality.',
  alternates: { canonical: `${getSiteUrl()}/about` }
};

export default function AboutPage() {
  const siteName = getSiteName();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
      <h1 className="font-serif text-4xl font-bold text-stone-900">About {siteName}</h1>
      <p className="text-base leading-relaxed text-stone-700">
        {siteName} was created for people who want to hit 140g–200g of daily protein without spending Sunday afternoon
        washing four sheet pans or choking down dry boiled chicken.
      </p>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3">
        <h2 className="font-serif text-2xl font-bold text-stone-900">Our 3-Point Recipe Verification Standard</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-stone-700">
          <li>
            <strong>Real Air Fryer Basket Testing:</strong> Every recipe is timed in standard 5-to-6 quart basket air
            fryers with exact pull temperatures verified by an instant-read thermometer.
          </li>
          <li>
            <strong>USDA Macro Accuracy:</strong> Calories, protein, carbs, fat, and fiber are calculated from raw
            ingredient weights using USDA FoodData Central values.
          </li>
          <li>
            <strong>4-Day Reheat Audit:</strong> We only publish meal prep recipes that still taste crisp and juicy
            after 3–4 days in airtight glass containers.
          </li>
        </ul>
      </section>

      <Link
        href="/"
        className="inline-block rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
      >
        Explore Tested Recipes &rarr;
      </Link>
    </div>
  );
}
