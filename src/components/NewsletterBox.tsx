'use client';

import { useState } from 'react';

export function NewsletterBox({ source = 'homepage' }: { source?: string }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source })
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Could not subscribe. Please check your email.');
        return;
      }
      setStatus('success');
      setMessage('You are in! Your 5-Day High-Protein Air Fryer Meal Plan is ready.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error—please try again.');
    }
  }

  return (
    <section
      id="newsletter"
      className="no-print rounded-3xl bg-stone-900 px-6 py-10 text-white sm:px-10 md:flex md:items-center md:justify-between md:gap-8"
    >
      <div className="max-w-xl">
        <span className="inline-block rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-200">
          Free Weekly Meal Plan
        </span>
        <h2 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">
          Get 5 Air Fryer Recipes (180g+ Daily Protein) Every Sunday
        </h2>
        <p className="mt-2 text-sm text-stone-300">
          Includes a printable grocery list, exact macros, and 1-hour Sunday prep checklist. Zero fluff.
        </p>
      </div>

      <form onSubmit={handleSubmit} suppressHydrationWarning className="mt-6 w-full max-w-md md:mt-0">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-sm text-white placeholder-stone-400 focus:border-brand-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors"
          >
            {status === 'loading' ? 'Joining...' : 'Get Free Plan'}
          </button>
        </div>
        {message && (
          <p className={`mt-2.5 text-xs ${status === 'success' ? 'text-emerald-400' : 'text-amber-300'}`}>
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
