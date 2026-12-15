"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import { useInView } from "@/components/ui/useInView";
import { ProductCard } from "./ProductCard";
import { RiseReveal } from "@/components/ui/RiseReveal";
import { TitleBackdrop, backdropVariants, type BackdropVariant } from "./TitleBackdrop";

/** Jumlah salinan deretan produk; mulai dari salinan tengah agar bisa digeser ke dua arah. */
const COPIES = 3;
/** Kecepatan gulir otomatis (px/detik). */
const SPEED = 40;
/** Jeda sebelum gulir otomatis lanjut setelah pengguna menggulir sendiri (ms). */
const RESUME_AFTER = 2000;

export function OurProducts() {
  const [titleRef, titleInView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const trackRef = useRef<HTMLUListElement>(null);
  const pauseUntil = useRef(0);
  const [openKey, setOpenKey] = useState<string | null>(null);
  // Latar judul opsional untuk eksplorasi: ?bg=marquee | powder (default: tanpa latar).
  const [backdrop, setBackdrop] = useState<BackdropVariant | null>(null);

  useEffect(() => {
    const bg = new URLSearchParams(window.location.search).get("bg") as BackdropVariant | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- nilai URL hanya ada di klien
    if (bg && backdropVariants.includes(bg)) setBackdrop(bg);
  }, []);

  /*
   * Deretan tanpa ujung:
   *  - produk dirender 3× dan posisi awal di salinan tengah;
   *  - saat posisi keluar dari salinan tengah, scrollLeft dilompatkan ±1 set (tak terlihat
   *    karena isinya identik);
   *  - bergulir pelan sendiri, berhenti saat kursor di atas deretan, saat pengguna
   *    menggulir sendiri (lanjut 2 detik kemudian), saat di luar layar, dan bila
   *    pengguna memilih "reduce motion" atau memakai layar sentuh.
   */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const starts = () => el.querySelectorAll<HTMLElement>("[data-set-start]");
    let setWidth = 0;
    const measure = () => {
      const s = starts();
      if (s.length < 2) return;
      const prev = setWidth;
      setWidth = s[1].offsetLeft - s[0].offsetLeft;
      // posisi awal / pertahankan posisi relatif saat ukuran berubah
      if (!prev) el.scrollLeft = s[1].offsetLeft - s[0].offsetLeft;
    };
    measure();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hoverable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const auto = hoverable && !reduce;

    let pos = el.scrollLeft;
    let lastSet = pos;
    let hovering = false;
    let visible = false;
    let userUntil = 0;
    let frame = 0;
    let prevT = 0;

    const wrap = () => {
      if (!setWidth) return;
      // jangan melompat saat ada card terbuka (card yang dilihat akan "pindah")
      if (el.querySelector('[data-open="true"], .product-card:hover')) return;
      if (el.scrollLeft < setWidth * 0.5) el.scrollLeft += setWidth;
      else if (el.scrollLeft > setWidth * 1.5) el.scrollLeft -= setWidth;
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - prevT) / 1000 || 0);
      prevT = t;
      // posisi diubah dari luar (panah, lompatan loop, gulir pengguna) → ikuti
      if (Math.abs(el.scrollLeft - lastSet) > 2) pos = el.scrollLeft;
      if (!hovering && t > Math.max(userUntil, pauseUntil.current)) {
        pos += SPEED * dt;
        el.scrollLeft = pos; // browser membulatkan; akumulasi di `pos` agar tetap halus
        wrap();
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      } else {
        pos = el.scrollLeft;
      }
      lastSet = el.scrollLeft;
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!auto || frame || !visible) return;
      prevT = performance.now();
      pos = el.scrollLeft;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(el);

    const onEnter = () => (hovering = true);
    const onLeave = () => {
      hovering = false;
      pos = el.scrollLeft;
    };
    const onUser = () => (userUntil = performance.now() + RESUME_AFTER);
    const onScroll = () => {
      if (!frame) wrap(); // saat gulir otomatis mati, tetap jaga deretan tanpa ujung
    };
    const onScrollEnd = () => wrap();

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("wheel", onUser, { passive: true });
    el.addEventListener("touchstart", onUser, { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", measure);
    return () => {
      stop();
      io.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("wheel", onUser);
      el.removeEventListener("touchstart", onUser);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Tutup card yang terbuka (sentuh) saat tap di luar deretan.
  useEffect(() => {
    if (!openKey) return;
    const onDown = (e: PointerEvent) => {
      if (!trackRef.current?.contains(e.target as Node)) setOpenKey(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openKey]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const li = el.querySelector("li");
    const step = li ? li.getBoundingClientRect().width : 300;
    pauseUntil.current = performance.now() + RESUME_AFTER; // biarkan animasi panah selesai
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="products"
      className="flex scroll-mt-0 flex-col items-center gap-12 overflow-clip bg-white pb-[60px] md:gap-[70px]"
    >
      {/* Judul + garis pemisah */}
      <div ref={titleRef} data-inview={titleInView} className="relative isolate w-full overflow-hidden px-5 py-8 sm:px-[60px] sm:py-10">
        {backdrop && <TitleBackdrop variant={backdrop} />}
        <h2 className="flex text-[44px] leading-none tracking-[-0.02em] text-ink sm:text-[56px] lg:text-[70px]">
          <RiseReveal text="Our Products" delay={100} block="var(--color-forest)" />
        </h2>
        <span aria-hidden className="reveal-line absolute inset-x-0 bottom-0 h-px bg-line" />
      </div>

      {/* Deretan produk — bisa digulir langsung, tanpa ujung */}
      <ul ref={trackRef} aria-label="Products" className="product-track flex w-full items-center overflow-x-auto py-6">
        {Array.from({ length: COPIES }, (_, c) => (
          <Fragment key={c}>
            {products.map((product, i) => {
              const key = `${c}-${i}`;
              return (
                <li
                  key={key}
                  data-set-start={i === 0 ? "" : undefined}
                  aria-hidden={c !== 1 || undefined}
                  className="flex shrink-0 snap-start items-center gap-8 pr-8 md:gap-[47px] md:pr-[47px]"
                >
                  <span aria-hidden className="h-[183px] w-px shrink-0 bg-line" />
                  <ProductCard
                    product={product}
                    index={i}
                    open={openKey === key}
                    onToggle={() => setOpenKey((k) => (k === key ? null : key))}
                    duplicate={c !== 1}
                  />
                </li>
              );
            })}
          </Fragment>
        ))}
      </ul>

      {/* Panah carousel */}
      <div className="hidden gap-[45px] md:flex">
        <ArrowButton direction="prev" onClick={() => scrollBy(-1)} />
        <ArrowButton direction="next" onClick={() => scrollBy(1)} />
      </div>
    </section>
  );
}

function ArrowButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous products" : "Next products"}
      className="press group flex size-[45px] items-center justify-center rounded-full bg-pebble hover:bg-line"
    >
      <Image
        src="/icons/chevron-dark.svg"
        alt=""
        width={24}
        height={24}
        className={`transition-transform duration-300 ease-(--ease-out-expo) ${direction === "prev" ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
      />
    </button>
  );
}
