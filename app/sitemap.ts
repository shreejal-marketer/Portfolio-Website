import { MetadataRoute } from 'next';
import { blogPosts } from '@/content/blog';
import { services } from '@/content/services';
import { siteConfig } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/about', '/services', '/blog', '/contact', '/privacy-policy', '/terms'];

  return [
    ...staticRoutes.map((route) => ({ url: siteConfig.url + route })),
    ...services.map((service) => ({ url: siteConfig.url + '/services/' + service.slug })),
    ...blogPosts.map((post) => ({
      url: siteConfig.url + '/blog/' + post.slug,
      lastModified: post.date
    }))
  ];
}
