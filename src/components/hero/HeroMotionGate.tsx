"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Pembungkus <section> hero yang menandai `data-offscreen` saat hero keluar layar,
 * sehingga loop langit & rumput dijeda (CSS di globals.css).
 */
export function HeroMotionGate({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} data-offscreen={offscreen} className={className}>
      {children}
    </section>
  );
}
