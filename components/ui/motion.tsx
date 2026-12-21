export function FadeIn({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <div className={`fade-in ${className ?? ''}`} style={{ animationDelay: `${delay}s` }}>{children}</div>;
}
