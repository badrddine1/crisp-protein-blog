import type { Metadata } from 'next';
import { getAllRecipes, getCategories, getSubscribers } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/auth';
import { AdminDashboard } from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin CMS',
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  const [recipes, subscribers] = await Promise.all([
    getAllRecipes(),
    authed ? getSubscribers() : Promise.resolve([])
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <AdminDashboard
        initialAuthenticated={authed}
        initialRecipes={recipes}
        initialSubscribers={subscribers}
        categories={getCategories()}
      />
    </div>
  );
}
