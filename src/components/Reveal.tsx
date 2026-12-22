import type { ReactNode } from "react";

/** Subtelne pojawianie się przy przewijaniu (CSS scroll-driven, z łagodnym fallbackiem). */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={`reveal ${className}`} style={delay ? { animationDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
