import { getAllRecipes } from '@/lib/db';
import { getSiteName, getSiteUrl } from '@/lib/seo';

export const revalidate = 3600;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const recipes = await getAllRecipes();
  const siteUrl = getSiteUrl();
  const siteName = getSiteName();

  const itemsXml = recipes
    .map((r) => {
      const link = `${siteUrl}/recipes/${r.slug}`;
      const imageUrl = r.image.startsWith('http') ? r.image : `${siteUrl}${r.image}`;
      return `
    <item>
      <title>${escapeXml(r.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(r.excerpt)}</description>
      <pubDate>${new Date(r.publishedAt).toUTCString()}</pubDate>
      <category>${escapeXml(r.category)}</category>
      <enclosure url="${escapeXml(imageUrl)}" type="image/jpeg" />
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)} — Air Fryer &amp; High-Protein Meal Prep</title>
    <link>${siteUrl}</link>
    <description>Fast, crispy air fryer high-protein meal prep recipes with exact macros and reheating instructions.</description>
    <language>en-us</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
    }
  });
}
