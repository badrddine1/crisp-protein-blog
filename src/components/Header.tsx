import Link from 'next/link';
import { getSiteName } from '@/lib/seo';

const NAV_LINKS = [
  { href: '/category/chicken', label: 'Chicken' },
  { href: '/category/seafood', label: 'Seafood' },
  { href: '/category/beef', label: 'Beef' },
  { href: '/category/breakfast', label: 'Breakfast' },
  { href: '/category/vegetarian', label: 'Plant Protein' },
  { href: '/guides/air-fryer-meal-prep', label: 'Meal Prep Guide' }
];

export function Header() {
  const siteName = getSiteName();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white font-serif font-bold text-lg shadow-sm group-hover:bg-brand-700 transition-colors">
            C
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-bold tracking-tight text-stone-900">
              {siteName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-stone-600">
              Air Fryer &bull; High-Protein
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-700 hover:text-brand-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/#recipes"
            className="rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-600 transition-colors"
          >
            Browse Recipes
          </Link>
          <Link
            href="/admin"
            className="hidden sm:inline-flex rounded-full border border-stone-300 px-3 py-2 text-xs font-medium text-stone-600 hover:border-stone-400 hover:text-stone-900 transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>

      {/* Mobile quick category strip */}
      <div className="flex md:hidden gap-4 overflow-x-auto border-t border-stone-200/70 px-4 py-2 text-xs font-medium text-stone-600">
        {NAV_LINKS.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-brand-600">
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
