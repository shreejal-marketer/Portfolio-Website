import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/ui/motion';

const outcomes = ['AI strategy', 'Automation', 'Paid ads', 'Analytics'];
export function Hero() {
  return (
    <section className="mesh-bg premium-grid relative overflow-hidden border-b border-line">
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" aria-hidden />
      <div className="absolute right-0 top-36 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden />
      <div className="container grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10 lg:py-14 xl:gap-12">
        <FadeIn className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-none lg:text-left">
          <Badge>AI Marketing Expert & Consultant</Badge>
          <h1 className="mt-5 max-w-5xl font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl xl:text-7xl">
            Digital marketing systems built for the AI era.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted sm:text-lg lg:mx-0">
            I help businesses turn scattered marketing activity into clear AI-powered systems for leads, automation,
            advertising, analytics, and smarter decisions.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button href="/contact">Book Consultation</Button>
            <Button href="/services" variant="secondary">
              View Services
            </Button>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            {outcomes.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-2 text-sm font-semibold text-ink shadow-sm">
                <CheckCircle2 size={16} className="text-success" />
                {item}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="relative">
          <div className="glass-panel relative rounded-[2rem] p-3 sm:p-4">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 brand-gradient-soft px-5 pt-8 sm:px-7 sm:pt-10">
              <div className="absolute inset-0 premium-grid opacity-60" aria-hidden />
              <div className="absolute left-10 top-12 h-36 w-36 rounded-full bg-secondary/20 blur-3xl" aria-hidden />
              <div className="absolute bottom-0 right-8 h-44 w-44 rounded-full bg-accent/20 blur-3xl" aria-hidden />
              <Image
                src="/images/shreejal-maharjan.png"
                alt="Shreejal Maharjan, AI Marketing Expert and Consultant"
                width={980}
                height={1260}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 520px"
                priority
                className="relative z-10 mx-auto max-h-[500px] w-auto object-contain drop-shadow-[0_28px_48px_rgba(17,24,39,0.24)] sm:max-h-[580px] lg:max-h-[640px]"
              />
              <div className="absolute bottom-4 left-4 z-20 rounded-2xl border border-white/70 bg-white/85 p-4 shadow-premium backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Digital Shreejal</p>
                <p className="mt-1 font-heading text-lg font-semibold text-ink">Shreejal Maharjan</p>
                <p className="mt-1 text-sm text-muted">AI Marketing Expert & Consultant</p>
              </div>
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
}
