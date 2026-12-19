import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsletterBox } from '@/components/NewsletterBox';
import { getSiteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Air Fryer High-Protein Meal Prep Guide (Temps, Containers & Reheating)',
  description:
    'Master high-protein air fryer meal prep with our tested temperature cheat sheet, crispy reheating rules, and 1-hour Sunday prep workflow.',
  alternates: { canonical: `${getSiteUrl()}/guides/air-fryer-meal-prep` }
};

const TEMP_CHART = [
  { protein: 'Chicken Breast (1-inch cubes)', temp: '400°F / 200°C', time: '9–11 mins', internal: '165°F', proteinPer6oz: '52g' },
  { protein: 'Salmon Fillets / Cubes', temp: '400°F / 200°C', time: '6–8 mins', internal: '135–140°F', proteinPer6oz: '38g' },
  { protein: 'Top Sirloin Steak Bites', temp: '400°F / 200°C', time: '6–8 mins', internal: '135°F (Med-Rare)', proteinPer6oz: '49g' },
  { protein: 'Super-Firm Tofu Cubes', temp: '400°F / 200°C', time: '13–15 mins', internal: 'Golden Crisp', proteinPer6oz: '24g' },
  { protein: 'Cottage Cheese Egg Bites', temp: '300°F / 150°C', time: '11–13 mins', internal: 'Set Center', proteinPer6oz: '32g (3 bites)' }
];

export default function AirFryerMealPrepGuidePage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-10">
      <header className="space-y-3">
        <span className="inline-block rounded-full bg-sage-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sage-700">
          Pillar Meal Prep Guide
        </span>
        <h1 className="font-serif text-3xl font-bold text-stone-900 sm:text-5xl">
          The Complete Air Fryer High-Protein Meal Prep Guide
        </h1>
        <p className="text-base leading-relaxed text-stone-600 sm:text-lg">
          Stop eating soggy microwaved chicken. Use this tested air fryer temperature chart, storage system, and
          3-minute reheat workflow to prep 150g+ daily protein in under 1 hour on Sunday.
        </p>
      </header>

      <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-stone-900">
          Air Fryer High-Protein Temperature &amp; Time Cheat Sheet
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-xs uppercase text-stone-500">
                <th className="py-3 pr-4">Protein</th>
                <th className="py-3 pr-4">Temp</th>
                <th className="py-3 pr-4">Time</th>
                <th className="py-3 pr-4">Pull Temp</th>
                <th className="py-3">Protein / 6oz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-800">
              {TEMP_CHART.map((row) => (
                <tr key={row.protein}>
                  <td className="py-3 pr-4 font-semibold text-stone-900">{row.protein}</td>
                  <td className="py-3 pr-4 text-brand-600 font-medium">{row.temp}</td>
                  <td className="py-3 pr-4">{row.time}</td>
                  <td className="py-3 pr-4">{row.internal}</td>
                  <td className="py-3 font-bold text-sage-700">{row.proteinPer6oz}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-stone-900">1. Never Lid Hot Containers</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Let air-fried proteins cool uncovered for 10 minutes before snapping container lids shut. Trapping steam
            instantly turns a crisp crust soft.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-stone-900">2. Sauce After Air Frying</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Honey, teriyaki, and maple glazes burn above 380°F. Air fry your protein naked with dry spices and a light
            cornstarch dusting, then toss in warm sauce at the end.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-stone-900">3. Use Borosilicate Glass</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Two-compartment glass containers keep sauces and cold crunchy toppings (cucumber, avocado, lettuce) away
            from warm rice and protein.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-stone-900">4. The 350°F 3-Minute Reheat</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            When reheating at home, drop prepped chicken, steak, or tofu back in the air fryer at 350°F for 3 minutes
            for brand-new crunch without drying out the center.
          </p>
        </div>
      </section>

      <div className="text-center">
        <Link
          href="/#recipes"
          className="inline-block rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
        >
          Browse All High-Protein Air Fryer Recipes &rarr;
        </Link>
      </div>

      <NewsletterBox source="pillar-guide" />
    </article>
  );
}
