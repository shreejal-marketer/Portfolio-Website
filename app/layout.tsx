import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { GoogleAnalytics } from '@/components/analytics/google-analytics';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { BackToTop } from '@/components/ui/back-to-top';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { siteConfig } from '@/lib/site';
import { organizationSchema, personSchema, websiteSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: 'Digital Shreejal | AI Marketing Expert & Consultant', template: '%s | Digital Shreejal' },
  description: 'AI marketing consulting, automation, paid advertising, and growth systems for ambitious businesses in Nepal and beyond.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_US', url: siteConfig.url, siteName: siteConfig.name, title: 'Digital Shreejal | AI Marketing Expert & Consultant', description: 'Build smarter marketing systems with AI strategy, automation, paid ads, analytics, and consulting.', images: [{ url: '/images/og-image.svg', width: 1200, height: 630, alt: 'Digital Shreejal' }] },
  twitter: { card: 'summary_large_image', title: 'Digital Shreejal | AI Marketing Expert & Consultant', description: 'AI-powered marketing strategy, automation, and consulting.', images: ['/images/og-image.svg'] },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Script id="site-structured-data" type="application/ld+json">{JSON.stringify([organizationSchema, personSchema, websiteSchema])}</Script>
        <GoogleAnalytics />
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
