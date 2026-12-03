"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

/**
 * Kutipan yang "terbaca": saat kutipan benar-benar terlihat (≥ 60% di layar, termasuk
 * saat slide-nya masuk), kata demi kata berubah dari abu ke hitam. Keluar dari layar →
 * kembali abu, sehingga diputar lagi saat dilihat lagi. Reduce motion: langsung hitam.
 */
export function QuoteFill({ quote }: { quote: [string, string] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [play, setPlay] = useState(false);
  const words = [...quote[0].split(" "), ...quote[1].split(" ")];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.6) setPlay(true);
        else if (!e.isIntersecting) setPlay(false);
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <p ref={ref} className="quote-fill" data-play={play}>
      {words.map((word, i) => (
        <span key={i} className="qf-word" style={{ "--qi": i } as CSSProperties}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
