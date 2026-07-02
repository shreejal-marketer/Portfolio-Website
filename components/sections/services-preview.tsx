import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { FadeIn } from '@/components/ui/motion';
import { services } from '@/content/services';
export function ServicesPreview() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="AI-powered growth systems, designed with clarity."
            description="Choose focused support for strategy, automation, ads, content, analytics, and conversion."
          />
          <Link href="/services" className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand/30 hover:text-brand">
            Explore all services
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.04}>
              <Link href={'/services/' + service.slug} className="group block h-full overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
                <div className="brand-gradient-soft p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl brand-gradient text-white shadow-soft">
                      <Sparkles size={20} />
                    </span>
                    <ArrowUpRight size={18} className="text-muted/70 transition group-hover:text-brand" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-ink">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{service.summary}</p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-brand">Learn more</span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}


