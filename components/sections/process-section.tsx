import { SectionHeading } from '@/components/ui/section-heading';
const steps = ['Diagnose the current funnel', 'Prioritize high-leverage opportunities', 'Build or improve the system', 'Measure, learn, and optimize'];
export function ProcessSection() { return <section className="brand-gradient py-12 sm:py-16 lg:py-20 text-white"><div className="container"><SectionHeading eyebrow="Process" title="A clear path from idea to measurable system." description="Every project follows a simple consulting flow so decisions stay focused and execution stays manageable." /><div className="mt-9 grid gap-5 md:grid-cols-4">{steps.map((step, index) => <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-6"><span className="text-sm font-semibold text-secondary">0{index + 1}</span><h3 className="mt-5 font-heading text-xl font-semibold">{step}</h3></div>)}</div></div></section>; }


