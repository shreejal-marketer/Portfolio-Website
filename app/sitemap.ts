import { MetadataRoute } from 'next';
import { blogPosts } from '@/content/blog';
import { services } from '@/content/services';
import { siteConfig } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap { const staticRoutes = ['', '/about', '/services', '/blog', '/contact', '/privacy-policy', '/terms']; const serviceRoutes = services.map((service) => '/services/' + service.slug); const blogRoutes = blogPosts.map((post) => '/blog/' + post.slug); return [...staticRoutes, ...serviceRoutes, ...blogRoutes].map((route) => ({ url: siteConfig.url + route, lastModified: new Date(), changeFrequency: (route === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly', priority: route === '' ? 1 : 0.8 })); }
