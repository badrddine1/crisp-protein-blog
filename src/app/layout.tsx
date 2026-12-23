import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { buildWebsiteJsonLd, getSiteName, getSiteUrl } from '@/lib/seo';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap'
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap'
});

const siteUrl = getSiteUrl();
const siteName = getSiteName();
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-N2KS2E0MKP';

export const viewport: Viewport = {
  themeColor: '#ea580c',
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Crispy Air Fryer & High-Protein Meal Prep Recipes`,
    template: `%s | ${siteName}`
  },
  description:
    'Super-fast high-protein air fryer meal prep recipes (35g–48g protein in under 20 minutes). Complete macro breakdowns, exact air fryer temperatures, and 4-day reheating guides.',
  keywords: [
    'air fryer meal prep',
    'high protein air fryer recipes',
    'high protein meal prep',
    'macro friendly air fryer',
    'crispy air fryer chicken',
    'cottage cheese egg bites'
  ],
  alternates: {
    canonical: siteUrl,
    types: {
      'application/rss+xml': `${siteUrl}/feed.xml`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName,
    title: `${siteName} — Crispy Air Fryer & High-Protein Meal Prep Recipes`,
    description:
      '35g–48g protein air fryer meal prep recipes ready in under 20 minutes. Built for crisp texture, exact macros, and fast weeknight cooking.'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} — Air Fryer & High-Protein Meal Prep`,
    description: 'Crispy 35g+ protein air fryer recipes ready in under 20 minutes.'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || 'C8EEA61DFD71E5D32BE28ED940FEEC00'
    }
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteJsonLd = buildWebsiteJsonLd();

  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-cream text-stone-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
