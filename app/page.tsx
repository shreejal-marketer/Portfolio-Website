import { Metadata } from 'next';
import { AboutPreview } from '@/components/sections/about-preview';
import { BlogPreview } from '@/components/sections/blog-preview';
import { CtaBanner } from '@/components/sections/cta-banner';
import { FaqSection } from '@/components/sections/faq-section';
import { Hero } from '@/components/sections/hero';
import { ProcessSection } from '@/components/sections/process-section';
import { ServicesPreview } from '@/components/sections/services-preview';
import { Testimonials } from '@/components/sections/testimonials';
import { TrustedBy } from '@/components/sections/trusted-by';
import { WhyWorkWithMe } from '@/components/sections/why-work-with-me';
import { siteConfig } from '@/lib/site';
export const metadata: Metadata = { title: 'AI Marketing Expert & Consultant', description: 'Digital Shreejal helps businesses grow with AI marketing strategy, automation, paid advertising, and measurable growth systems.', alternates: { canonical: siteConfig.url } };
export default function HomePage() { return <><Hero /><TrustedBy /><ServicesPreview /><AboutPreview /><WhyWorkWithMe /><ProcessSection /><Testimonials /><BlogPreview /><FaqSection /><CtaBanner /></>; }
