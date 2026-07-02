import { BrainCircuit, LineChart, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
const items = [{ icon: BrainCircuit, title: 'AI with business context', text: 'Tool choices are tied to customer journeys, offers, and daily workflows.' }, { icon: LineChart, title: 'Performance-minded execution', text: 'Campaigns and systems are measured with clear metrics and review cycles.' }, { icon: ShieldCheck, title: 'Premium, calm delivery', text: 'Clean communication, accessible design, and practical implementation details.' }];
export function WhyWorkWithMe() { return <section className="py-12 sm:py-16 lg:py-20"><div className="container"><SectionHeading align="center" eyebrow="Why Work With Me" title="A modern marketing partner for intelligent growth." /><div className="mt-9 grid gap-5 md:grid-cols-3">{items.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-line bg-white p-7 shadow-sm"><Icon className="text-brand" size={26} /><h3 className="mt-6 font-heading text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-muted">{text}</p></div>)}</div></div></section>; }


