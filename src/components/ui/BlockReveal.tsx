import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Mulai animasi (ms). */
  delay?: number;
  /** Warna balok pertama & balok aksen (nilai CSS). */
  lead?: string;
  accent?: string;
  className?: string;
};

/**
 * Block reveal per baris: balok `lead` tumbuh dari kiri menutupi teks, balok `accent`
 * menyusul di atasnya, lalu keduanya menyusut ke kanan dan menyisakan teks.
 * Teks muncul saat tertutup balok. Di dalam elemen ber-`data-inview`, animasi
 * menunggu sampai elemen itu masuk layar (lihat globals.css).
 */
export function BlockReveal({
  children,
  delay = 0,
  lead = "#fff",
  accent = "var(--color-lime)",
  className = "",
}: Props) {
  const style = { "--br-delay": `${delay}ms`, "--br-lead": lead, "--br-accent": accent } as CSSProperties;
  return (
    <span className="relative inline-block" style={style}>
      <span className={`br-text block ${className}`}>{children}</span>
      <span aria-hidden className="br-block br-lead" />
      <span aria-hidden className="br-block br-accent" />
    </span>
  );
}
