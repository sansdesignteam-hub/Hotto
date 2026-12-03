import type { CSSProperties } from "react";

type Props = {
  text: string;
  /** Mulai animasi (ms). */
  delay?: number;
  /** Warna balok (warna CSS). */
  block: string;
  /** Gradasi teks yang mengalir pelan kiri → kanan (warna CSS). Tanpa ini teks memakai warna induk. */
  gradient?: [string, string];
  className?: string;
};

/**
 * "Rise reveal" per baris: balok warna naik dari garis dasar menutupi baris,
 * teks muncul di baliknya, lalu balok terangkat ke atas sementara teks ikut
 * naik sedikit ke posisinya. Satu gerak vertikal yang tenang dan cepat selesai,
 * jadi tidak berebut perhatian dengan animasi lain.
 * Di dalam elemen ber-`data-inview`, animasi menunggu sampai masuk layar.
 * Lihat `.rr-*` di globals.css.
 */
export function RiseReveal({ text, delay = 0, block, gradient, className = "" }: Props) {
  const style = {
    "--rr-delay": `${delay}ms`,
    ...(gradient && { "--ga": gradient[0], "--gb": gradient[1] }),
  } as CSSProperties;

  return (
    <span className={`relative inline-block whitespace-nowrap ${gradient ? "flow-line" : ""} ${className}`} style={style}>
      <span className={`rr-text inline-block ${gradient ? "flow-text" : ""}`}>{text}</span>
      <span aria-hidden className="rr-block" style={{ background: block }} />
    </span>
  );
}
