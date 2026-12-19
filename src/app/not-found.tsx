import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
      <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">404</span>
      <h1 className="font-serif text-3xl font-bold text-stone-900">Recipe Not Found</h1>
      <p className="text-sm text-stone-600">
        That recipe page moved or does not exist. Explore our tested high-protein air fryer meals below.
      </p>
      <Link
        href="/"
        className="inline-block rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
      >
        Back to CrispPrep Home
      </Link>
    </div>
  );
}
