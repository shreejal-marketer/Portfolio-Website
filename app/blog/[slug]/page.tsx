import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Badge } from '@/components/ui/badge';
import { blogPosts, getPost } from '@/content/blog';
import { siteConfig } from '@/lib/site';
export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const url = siteConfig.url + '/blog/' + post.slug;
  return {
    title: post.slug === 'facebook-ads-for-business-growth' ? { absolute: 'Facebook Ads for Business Growth | Digital Shreejal' } : post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: post.title, description: post.description, url, publishedTime: post.date, authors: ['Shreejal Maharjan'], images: post.coverImage ? [{ url: post.coverImage, width: 1200, height: 800, alt: 'Facebook logo displayed on a laptop beside other digital devices' }] : undefined }
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const isFacebookGuide = post.slug === 'facebook-ads-for-business-growth';
  const markdown = isFacebookGuide
    ? readFileSync(path.join(process.cwd(), 'content/facebook-ads-for-business-growth.md'), 'utf8').replace(/^# .+\r?\n\r?\n/, '')
    : null;

  return <>
    <div className="fixed left-0 top-0 z-[80] h-1 w-full bg-gradient-to-r from-brand via-secondary to-accent" aria-hidden />
    <article className="mesh-bg py-24">
      <div className="container max-w-3xl">
        <Badge>{post.category}</Badge>
        <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">{post.title}</h1>
        <p className="mt-6 text-lg leading-8 text-muted">{post.description}</p>
        <p className="mt-6 text-sm font-medium text-muted">{post.date} - {post.readTime}{isFacebookGuide ? ' - By Shreejal Maharjan' : ''}</p>
      </div>
    </article>
    {markdown ? <section className="py-16 sm:py-20"><div className="container max-w-3xl">{post.coverImage ? <Image src={post.coverImage} alt="Facebook logo displayed on a laptop beside other digital devices" width={1200} height={800} sizes="(max-width: 768px) 100vw, 768px" className="mb-12 h-auto w-full rounded-lg" priority /> : null}<div className="min-w-0 text-base leading-8 text-muted [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mb-5 [&_h2]:mt-12 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:text-ink [&_h3]:mb-4 [&_h3]:mt-9 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-ink [&_p]:mb-5 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2 [&_strong]:font-semibold [&_strong]:text-ink [&_em]:italic [&_table]:my-8 [&_table]:w-full [&_table]:min-w-[520px] [&_table]:border-collapse [&_th]:border [&_th]:border-line [&_th]:bg-surface [&_th]:p-3 [&_th]:text-left [&_th]:text-ink [&_td]:border [&_td]:border-line [&_td]:p-3"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{ table: ({ children }) => <div className="max-w-full overflow-x-auto"><table>{children}</table></div> }}>{markdown}</ReactMarkdown></div></div></section>
      : <section className="py-20"><div className="container grid gap-10 lg:grid-cols-[220px_1fr]"><aside className="hidden lg:block"><div className="sticky top-28 rounded-2xl border border-line p-5"><h2 className="font-heading text-lg font-semibold">Table of contents</h2><div className="mt-4 grid gap-2 text-sm text-muted"><a href="#overview">Overview</a><a href="#system">System thinking</a><a href="#next">Next steps</a></div></div></aside><div className="max-w-3xl"><h2 id="overview" className="font-heading text-3xl font-semibold">Overview</h2><div className="mt-6 grid gap-6 text-base leading-8 text-muted">{post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><h2 id="system" className="mt-12 font-heading text-3xl font-semibold">System thinking</h2><p className="mt-6 text-base leading-8 text-muted">Strong marketing is built from repeatable systems: research, messaging, distribution, conversion, follow-up, and reporting. AI can support each layer when the process is clear.</p><h2 id="next" className="mt-12 font-heading text-3xl font-semibold">Next steps</h2><p className="mt-6 text-base leading-8 text-muted">Start with one workflow, define the desired outcome, and measure whether the change improves speed, quality, or revenue.</p></div></div></section>}
    {related.length > 0 ? <section className="bg-surface py-20"><div className="container"><h2 className="font-heading text-3xl font-semibold">Related posts</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{related.map((item) => <Link href={'/blog/' + item.slug} key={item.slug} className="rounded-2xl border border-line bg-white p-6"><h3 className="font-heading text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{item.description}</p></Link>)}</div></div></section> : null}
  </>;
}
