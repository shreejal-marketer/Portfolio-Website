import Link from 'next/link';
import { SectionHeading } from '@/components/ui/section-heading';
import { blogPosts } from '@/content/blog';
export function BlogPreview() { return <section className="bg-surface py-12 sm:py-16 lg:py-20"><div className="container"><SectionHeading eyebrow="Blog" title="Practical thinking on AI, automation, and growth." /><div className="mt-9 grid gap-5 md:grid-cols-3">{blogPosts.map((post) => <Link key={post.slug} href={'/blog/' + post.slug} className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-premium"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{post.category}</span><h3 className="mt-4 font-heading text-xl font-semibold">{post.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{post.description}</p><p className="mt-5 text-xs font-medium text-muted">{post.readTime}</p></Link>)}</div></div></section>; }


