import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type ButtonProps = { href?: string; children: React.ReactNode; variant?: 'primary' | 'secondary' | 'ghost'; className?: string; type?: 'button' | 'submit' };

export function Button({ href, children, variant = 'primary', className, type = 'button' }: ButtonProps) {
  const classes = cn('focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition', variant === 'primary' && 'brand-gradient text-white shadow-soft hover:-translate-y-0.5 hover:brightness-105', variant === 'secondary' && 'border border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand/30 hover:text-brand', variant === 'ghost' && 'text-ink hover:bg-surface', className);
  if (href) return <Link href={href} className={classes}>{children}<ArrowRight aria-hidden size={16} /></Link>;
  return <button type={type} className={classes}>{children}</button>;
}
