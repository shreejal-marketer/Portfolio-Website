import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/_next/static/', '/_next/image/'],
      disallow: ['/api/', '/admin/', '/internal/', '/_debug']
    },
    sitemap: siteConfig.url + '/sitemap.xml'
  };
}
