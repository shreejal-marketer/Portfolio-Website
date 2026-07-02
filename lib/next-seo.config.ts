import type { NextSeoProps } from 'next-seo';
import { siteConfig } from '@/lib/site';

export const defaultSeo: NextSeoProps = {
  titleTemplate: '%s | Digital Shreejal',
  defaultTitle: 'Digital Shreejal | AI Marketing Expert & Consultant',
  description: 'AI marketing consulting, automation, paid advertising, and growth systems for ambitious businesses.',
  canonical: siteConfig.url,
  openGraph: { type: 'website', locale: 'en_US', url: siteConfig.url, siteName: siteConfig.name },
  twitter: { cardType: 'summary_large_image' }
};
