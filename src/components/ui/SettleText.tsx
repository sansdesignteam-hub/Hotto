import type { CSSProperties } from "react";

type Props = {
  text: string;
  /** Mulai animasi (ms). */
  delay?: number;
  /** Jeda antar huruf (ms). */
  stagger?: number;
  /** Gradasi kiri→kanan (warna CSS). Tanpa ini teks memakai warna induk. */
  gradient?: [string, string];
  className?: string;
};

/**
 * "Settle": huruf demi huruf turun pelan dari keadaan buram & sedikit miring,
 * lalu mengendap tajam di tempatnya — seperti bubuk matcha yang menetap.
 *
 * Gradasi dibagi per huruf (huruf ke-i mendapat potongan i/n → (i+1)/n), jadi
 * tetap terlihat menyambung walau tiap huruf dianimasikan terpisah.
 * Huruf-huruf ditulis berdampingan tanpa spasi tambahan, jadi teks yang terbaca
 * (mesin pencari, screen reader, copy-paste) tetap utuh: "Premium Matcha,".
 * Di dalam elemen ber-`data-inview`, animasi menunggu sampai masuk layar.
 */
export function SettleText({ text, delay = 0, stagger = 24, gradient, className = "" }: Props) {
  const chars = [...text];
  const n = chars.length;
  const mix = (t: number) =>
    gradient ? `color-mix(in oklab, ${gradient[0]}, ${gradient[1]} ${(t * 100).toFixed(1)}%)` : "";

  return (
    <span className={`inline-block whitespace-nowrap ${className}`}>
      {chars.map((ch, i) => {
        if (ch === " ") return " ";
        const style: CSSProperties = {
          animationDelay: `${delay + i * stagger}ms`,
          ...(gradient && {
            backgroundImage: `linear-gradient(90deg, ${mix(i / n)}, ${mix((i + 1) / n)})`,
          }),
        };
        return (
          <span key={i} className={`settle-char ${gradient ? "settle-gradient" : ""}`} style={style}>
            {ch}
          </span>
        );
      })}
    </span>
  );
}
