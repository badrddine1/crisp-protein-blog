import Link from 'next/link';
import { getCategories } from '@/lib/db';
import { getSiteName } from '@/lib/seo';

export function Footer() {
  const categories = getCategories();
  const siteName = getSiteName();

  return (
    <footer className="mt-20 border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="font-serif text-2xl font-bold text-white">
            {siteName}
          </Link>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-400">
            Tested, crispy air fryer and high-protein meal prep recipes built for busy schedules. Every recipe is
            verified for exact air fryer temperature, macro accuracy, and 4-day reheating quality.
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs text-stone-400">
            <Link href="/feed.xml" className="hover:text-white underline underline-offset-4">
              RSS Feed
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white underline underline-offset-4">
              Sitemap
            </Link>
            <Link href="/admin" className="hover:text-white underline underline-offset-4">
              CMS Admin
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Recipe Categories</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/category/${cat.slug}`} className="text-stone-400 hover:text-white transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Resources</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/guides/air-fryer-meal-prep" className="text-stone-400 hover:text-white transition-colors">
                Air Fryer Meal Prep Guide
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-stone-400 hover:text-white transition-colors">
                About &amp; Nutrition Standards
              </Link>
            </li>
            <li>
              <Link href="/#newsletter" className="text-stone-400 hover:text-white transition-colors">
                Free Weekly Meal Plan
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800 py-5 text-center text-xs text-stone-400">
        &copy; {new Date().getFullYear()} {siteName}. Fast, macro-verified air fryer cooking.
      </div>
    </footer>
  );
}
