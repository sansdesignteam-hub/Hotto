"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Testimonial } from "@/data/wellness";
import { QuoteFill } from "./QuoteFill";

/** Lama tiap slide sebelum berganti otomatis (ms). */
const DURATION = 7000;

/**
 * Kartu testimoni yang bisa digeser.
 * - Geser dengan jari / tarik dengan mouse (ambang 18% lebar atau lemparan cepat),
 *   klik garis indikator, atau tombol panah kiri/kanan saat kartu difokus.
 * - Berganti otomatis tiap 7 s; garis aktif terisi sebagai penanda waktu.
 *   Berhenti saat kursor di atas kartu, saat digeser, saat di luar layar,
 *   dan bila pengguna memilih "reduce motion".
 * - Kutipan menghitam kata demi kata mengikuti scroll; saat slide berganti diputar ulang (QuoteFill).
 */
export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  // setelah slide pertama berganti, kutipan slide aktif diputar ulang (abu → hitam)
  const [changed, setChanged] = useState(false);
  const shown = useRef(0);
  useEffect(() => {
    if (index === shown.current) return;
    shown.current = index;
    setChanged(true);
  }, [index]);
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startY: 0, dx: 0, t: 0, axis: "" as "" | "x" | "y" });
  const count = items.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preferensi hanya ada di klien
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Ganti otomatis
  const autoplay = count > 1 && visible && !paused && !reduce;
  useEffect(() => {
    if (!autoplay) return;
    const id = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(id);
  }, [autoplay, index, go]);

  // Geser / tarik
  const setOffset = (px: number, animate: boolean) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.transition = animate ? "" : "none";
    el.style.transform = `translate3d(calc(${-index * 100}% + ${px}px), 0, 0)`;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (count < 2 || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag.current = { active: true, moved: false, startX: e.clientX, startY: e.clientY, dx: 0, t: e.timeStamp, axis: "" };
    setPaused(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; // vertikal = biarkan halaman scroll
      if (d.axis === "x") (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.axis !== "x") return;
    d.moved = true;
    // di ujung terasa "berat"
    const edge = (index === 0 && dx > 0) || (index === count - 1 && dx < 0);
    d.dx = edge ? dx * 0.35 : dx;
    setOffset(d.dx, false);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    setPaused(e.pointerType === "mouse" && rootRef.current?.matches(":hover") === true);
    if (d.axis !== "x") return;
    const width = trackRef.current?.parentElement?.clientWidth ?? 1;
    const speed = d.dx / Math.max(1, e.timeStamp - d.t); // px/ms
    const next =
      d.dx < -width * 0.18 || speed < -0.5 ? index + 1 : d.dx > width * 0.18 || speed > 0.5 ? index - 1 : index;
    setOffset(0, true);
    setIndex(Math.max(0, Math.min(count - 1, next)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <figure
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Testimonials"
      tabIndex={count > 1 ? 0 : undefined}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && !drag.current.active && setPaused(false)}
      className="testimonial-card flex h-full flex-col items-center justify-between gap-10 rounded-[24px] border border-card-line bg-white py-12 shadow-soft outline-none focus-visible:ring-2 focus-visible:ring-leaf/40 lg:gap-0 lg:py-[45px]"
    >
      {/* Slide */}
      <div
        className={`w-full overflow-clip ${count > 1 ? "cursor-grab touch-pan-y select-none active:cursor-grabbing" : ""}`}
        data-cursor={count > 1 ? "Drag" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          ref={trackRef}
          className="testimonial-track flex"
          style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}
        >
          {items.map((t, i) => (
            <div
              key={t.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              className="testimonial-slide flex w-full shrink-0 justify-center px-6 sm:px-[110px]"
              data-active={i === index}
            >
              <div className="flex w-full max-w-[408px] flex-col items-center justify-center gap-8 lg:h-[720px] lg:pt-[45px]">
                <div className="avatar-pop relative size-[104px] overflow-hidden rounded-[12px] bg-line">
                  {t.avatar ? (
                    <Image src={t.avatar} alt={`Portrait of ${t.name}`} fill sizes="104px" className="pointer-events-none object-cover" draggable={false} />
                  ) : (
                    <span aria-hidden className="flex size-full items-center justify-center bg-lime text-[32px] font-medium text-leaf">
                      {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                    </span>
                  )}
                </div>
                <blockquote className="w-full text-[26px] leading-[1.2] text-black sm:text-[37px]">
                  <QuoteFill key={changed && i === index ? `r${index}` : "s"} quote={t.quote} replay={changed && i === index} />
                </blockquote>
                <figcaption className="w-full">
                  <p className="flex items-center gap-1.5 text-[20px] font-medium leading-[1.5] text-black sm:text-[24px]">
                    {t.name}
                    {t.verified && <Image src="/icons/verify.svg" alt="Verified" width={24} height={24} draggable={false} />}
                  </p>
                  <p className="text-[16px] leading-[1.5] text-soft-gray sm:text-[18px]">{t.role}</p>
                </figcaption>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Indikator: garis aktif lebih panjang & terisi selama slide tampil */}
      {count > 1 && (
        <div className="flex items-center gap-1.5">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className="group/dot py-3"
            >
              <span
                className={`dot relative block h-1 overflow-hidden rounded-[32px] bg-black/12 transition-[width] duration-500 ease-(--ease-out-expo) group-hover/dot:bg-black/25 ${i === index ? "w-[55px]" : "w-[28px]"}`}
              >
                {i === index && (
                  <span
                    key={`${index}-${autoplay}`}
                    className={`dot-fill absolute inset-0 bg-black ${autoplay ? "dot-run" : ""}`}
                    style={{ "--dot-duration": `${DURATION}ms` } as CSSProperties}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
