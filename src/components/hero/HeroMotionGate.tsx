"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Pembungkus <section> hero yang menandai `data-offscreen` saat hero keluar layar,
 * sehingga loop langit & rumput dijeda (CSS di globals.css), dan menggerakkan gradasi headline (`.flow-text`).
 */
const FLOW_PERIOD = 18000; // ms per putaran gradasi
const FLOW_TICK = 150; // ±7 update/detik: cukup halus untuk gerak selambat ini, jauh lebih hemat dari 60 fps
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

  useEffect(() => {
    if (offscreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = ref.current?.querySelectorAll<HTMLElement>(".flow-text");
    if (!els?.length) return;
    const tick = () => {
      if (document.hidden) return;
      const phase = (performance.now() % FLOW_PERIOD) / FLOW_PERIOD;
      const pos = `${((1 - phase) * 100).toFixed(2)}% 0`;
      els.forEach((el) => (el.style.backgroundPosition = pos));
    };
    tick();
    const id = window.setInterval(tick, FLOW_TICK);
    return () => window.clearInterval(id);
  }, [offscreen]);

  return (
    <section ref={ref} data-offscreen={offscreen} className={className}>
      {children}
    </section>
  );
}
