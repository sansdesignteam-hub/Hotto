import type { CSSProperties } from "react";

/**
 * Kutipan yang "terbaca" saat di-scroll: kata demi kata berubah dari abu ke hitam.
 * Tepat saat kartu di tengah layar, batas hitam/abu jatuh di posisi yang sama dengan
 * Figma (setelah kata "powerful"), lalu sisanya ikut menghitam saat terus di-scroll.
 * Tanpa dukungan scroll-driven animation / reduce motion: tampil dua warna seperti Figma.
 */
export function QuoteFill({ quote }: { quote: [string, string] }) {
  const strong = quote[0].split(" ");
  const soft = quote[1].split(" ");
  const k = strong.length;
  const n = k + soft.length;

  return (
    <p className="quote-fill">
      {[...strong, ...soft].map((word, i) => {
        // kata tebal selesai sebelum 50% (kartu di tengah layar), sisanya 50%..76%
        const start = i < k ? 16 + (i / k) * 30 : 50 + ((i - k) / (n - k)) * 22;
        const style = { "--qs": `${start.toFixed(1)}%`, "--qe": `${(start + 4).toFixed(1)}%` } as CSSProperties;
        return (
          <span key={i} className={`qf-word ${i < k ? "qf-strong" : "qf-soft"}`} style={style}>
            {word}
            {i < n - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
