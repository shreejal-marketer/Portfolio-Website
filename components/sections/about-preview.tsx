import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
export function AboutPreview() {
  return (
    <section className="bg-surface py-16 sm:py-18 lg:py-20">
      <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="glass-panel relative order-2 overflow-hidden rounded-[2rem] px-5 pt-7 lg:order-1">
          <div className="absolute inset-0 brand-gradient-soft" aria-hidden />
          <div className="absolute inset-0 premium-grid opacity-50" aria-hidden />
          <Image
            src="/images/shreejal-maharjan.png"
            alt="Shreejal Maharjan"
            width={760}
            height={980}
            className="relative z-10 mx-auto max-h-[420px] w-auto object-contain drop-shadow-[0_24px_44px_rgba(17,24,39,0.20)]"
          />
          <div className="relative z-20 -mt-7 mb-5 rounded-2xl border border-line bg-white/90 p-4 shadow-premium backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Digital Shreejal</p>
            <p className="mt-1 font-heading text-xl font-semibold text-ink">AI Marketing Expert & Consultant</p>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="About"
            title="Consultative marketing expertise with practical AI execution."
            description="Digital Shreejal is led by Shreejal Maharjan, helping businesses turn AI tools into useful marketing systems that improve speed, clarity, and results."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <p className="rounded-2xl border border-line bg-white p-5 text-sm leading-7 text-muted">Strategy before tools. Every recommendation starts with business goals, audience needs, and measurable priorities.</p>
            <p className="rounded-2xl border border-line bg-white p-5 text-sm leading-7 text-muted">Systems over noise. The work is built to be repeatable, understandable, and useful after launch.</p>
          </div>
          <Button href="/about" className="mt-6">Learn About Me</Button>
        </div>
      </div>
    </section>
  );
}
