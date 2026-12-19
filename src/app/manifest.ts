import type { MetadataRoute } from 'next';
import { getSiteName } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  const siteName = getSiteName();
  return {
    name: `${siteName} — Air Fryer & High-Protein Meal Prep`,
    short_name: siteName,
    description: 'Super-fast high-protein air fryer meal prep recipes with exact macros and reheating guides.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fcfaf6',
    theme_color: '#c2410c',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml'
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png'
      }
    ]
  };
}
