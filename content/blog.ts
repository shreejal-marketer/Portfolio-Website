export type BlogPost = { slug: string; title: string; description: string; category: string; date: string; readTime: string; featured?: boolean; coverImage?: string; content: string[] };

export const blogPosts: BlogPost[] = [
  { slug: 'facebook-ads-for-business-growth', title: 'Facebook Ads for Business Growth: A Practical Guide for Small and Medium Businesses', description: 'A practical guide to Facebook ads for business growth, covering goals, targeting, budgets, tracking, AI-assisted optimization and common mistakes.', category: 'Paid Ads', date: '2026-12-21', readTime: '18 min read', coverImage: '/images/facebook-ads-business-growth.jpg', content: [] }
];

export const categories = ['All', ...Array.from(new Set(blogPosts.map((post) => post.category)))];
export function getPost(slug: string) { return blogPosts.find((post) => post.slug === slug); }
