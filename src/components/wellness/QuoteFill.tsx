import type { CSSProperties } from "react";

/**
 * Kutipan yang "terbaca": kata demi kata berubah dari abu ke hitam sampai seluruhnya hitam.
 * - Saat di-scroll: mengikuti posisi kartu, selesai ketika kartu sudah penuh di layar.
 * - `replay` (slide berganti): diputar ulang berdasarkan waktu, kata demi kata.
 * Tanpa dukungan scroll-driven animation / reduce motion: langsung hitam.
 */
export function QuoteFill({ quote, replay = false }: { quote: [string, string]; replay?: boolean }) {
  const words = [...quote[0].split(" "), ...quote[1].split(" ")];
  const n = words.length;

  return (
    <p className={`quote-fill ${replay ? "qf-replay" : ""}`}>
      {words.map((word, i) => {
        // scroll: kata pertama mulai di cover 8%, kata terakhir selesai di cover 40%
        const start = 8 + (i / Math.max(1, n - 1)) * 28;
        const style = {
          "--qs": `${start.toFixed(1)}%`,
          "--qe": `${(start + 4).toFixed(1)}%`,
          "--qi": i,
        } as CSSProperties;
        return (
          <span key={i} className="qf-word" style={style}>
            {word}
            {i < n - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
