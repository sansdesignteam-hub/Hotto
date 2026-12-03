import Image from "next/image";
import type { CSSProperties } from "react";

type Props = {
  text: string;
  src: string;
  /** Ukuran asli SVG (atribut width/height-nya). */
  svg: { w: number; h: number; rotate: number };
  /** Kotak luar = bounding box SVG setelah diputar (Figma). */
  box: { w: number; h: number };
  textRotate: number;
  textClass: string;
  /** Jeda muncul (ms) setelah masuk layar. */
  delay: number;
  className?: string;
};

/**
 * Stiker bentuk bebas (Figma "Figure 9/12") dengan teks miring.
 * Lapisan: pop (muncul memantul) → float (melayang pelan, properti `translate`) → isi.
 */
export function Sticker({ text, src, svg, box, textRotate, textClass, delay, className = "" }: Props) {
  return (
    <div className={`sticker-pop ${className}`} style={{ "--pop-delay": `${delay}ms` } as CSSProperties}>
      <div className="sticker-float relative flex items-center justify-center" style={{ width: box.w, height: box.h }}>
        <Image
          src={src}
          alt=""
          width={svg.w}
          height={svg.h}
          unoptimized
          className="pointer-events-none absolute max-w-none select-none"
          style={{ transform: `rotate(${svg.rotate}deg)` }}
        />
        <p
          className={`relative whitespace-nowrap text-[20px] font-medium leading-[1.4] ${textClass}`}
          style={{ transform: `rotate(${textRotate}deg)` }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}
