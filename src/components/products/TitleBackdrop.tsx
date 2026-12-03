"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export type BackdropVariant = "mist" | "marquee" | "powder";
export const backdropVariants: BackdropVariant[] = ["mist", "marquee", "powder"];

/**
 * Latar beranimasi di belakang judul "Our Products". Tiga variasi untuk dieksplorasi:
 *   mist    — kabut matcha lembut yang bergeser pelan
 *   marquee — teks raksasa bergaris tipis berjalan pelan
 *   powder  — butiran matcha melayang naik
 * Animasi dijeda saat tidak terlihat di layar.
 */
export function TitleBackdrop({ variant }: { variant: BackdropVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden data-paused={!visible} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {variant === "mist" && <Mist />}
      {variant === "marquee" && <Marquee />}
      {variant === "powder" && <Powder />}
    </div>
  );
}

function Mist() {
  return (
    <>
      <span className="mist-blob mist-a left-[30%] top-1/2 size-[560px] -translate-y-1/2 bg-[radial-gradient(closest-side,var(--color-lime),transparent)] opacity-80" />
      <span className="mist-blob mist-b left-[55%] top-1/2 size-[480px] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(30_79_56/0.22),transparent)]" />
      <span className="mist-blob mist-c left-[75%] top-1/2 size-[520px] -translate-y-1/2 bg-[radial-gradient(closest-side,var(--color-banner),transparent)]" />
    </>
  );
}

const marqueeWords = ["Premium", "Ceremonial", "Culinary", "Uji · Kyoto"];

function Marquee() {
  const row = (
    <span className="flex shrink-0 items-center gap-16 pr-16">
      {marqueeWords.map((w) => (
        <span key={w} className="text-outline whitespace-nowrap text-[120px] leading-none tracking-[-0.03em] sm:text-[150px]">
          {w}
        </span>
      ))}
    </span>
  );
  return (
    <div className="absolute inset-y-0 left-0 flex items-center">
      <div className="marquee-track flex">
        {row}
        {row}
      </div>
    </div>
  );
}

// Angka acak deterministik (hash integer) supaya render server & klien identik.
function hash01(seed: number) {
  // mulberry32
  let t = (seed * 0x9e3779b9 + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const dots = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => hash01(i * 97 + n * 13 + 7);
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    top: `${(15 + r(2) * 90).toFixed(2)}%`,
    size: 4 + Math.round(r(3) * 7),
    lime: r(4) > 0.6,
    o: (0.25 + r(5) * 0.4).toFixed(2),
    d: `${(7 + r(6) * 7).toFixed(1)}s`,
    delay: `${(-r(7) * 12).toFixed(1)}s`,
    dx: `${((r(8) - 0.5) * 40).toFixed(0)}px`,
  };
});

function Powder() {
  return (
    <>
      {dots.map((d, i) => (
        <span
          key={i}
          className={`powder-dot ${d.lime ? "bg-lime ring-1 ring-forest/20" : "bg-forest"}`}
          style={
            {
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              "--o": d.o,
              "--d": d.d,
              "--delay": d.delay,
              "--dx": d.dx,
            } as CSSProperties
          }
        />
      ))}
    </>
  );
}
