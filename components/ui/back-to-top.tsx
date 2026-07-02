'use client';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const onScroll = () => setVisible(window.scrollY > 700); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={'focus-ring fixed bottom-6 right-6 z-50 grid h-11 w-11 place-items-center rounded-full brand-gradient text-white shadow-premium transition ' + (visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0')}><ArrowUp size={18} /></button>;
}
