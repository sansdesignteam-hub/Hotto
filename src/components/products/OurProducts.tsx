"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import { useInView } from "@/components/ui/useInView";
import { ProductCard } from "./ProductCard";
import { BlockReveal } from "@/components/ui/BlockReveal";
import { TitleBackdrop, backdropVariants, type BackdropVariant } from "./TitleBackdrop";

export function OurProducts() {
  const [titleRef, titleInView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  // Variasi latar judul untuk eksplorasi: ?bg=mist | marquee | powder (default: mist).
  const [backdrop, setBackdrop] = useState<BackdropVariant>("mist");

  useEffect(() => {
    const bg = new URLSearchParams(window.location.search).get("bg") as BackdropVariant | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- nilai URL hanya ada di klien
    if (bg && backdropVariants.includes(bg)) setBackdrop(bg);
  }, []);

  // Carousel aktif hanya bila deretan produk lebih lebar dari layar (tablet).
  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const scrollable = getComputedStyle(el).overflowX !== "visible";
    setCanPrev(scrollable && el.scrollLeft > 4);
    setCanNext(scrollable && el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    window.addEventListener("resize", updateArrows);
    el?.addEventListener("scroll", updateArrows, { passive: true });
    return () => {
      window.removeEventListener("resize", updateArrows);
      el?.removeEventListener("scroll", updateArrows);
    };
  }, [updateArrows]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * (card?.getBoundingClientRect().width ?? 300), behavior: "smooth" });
  };

  return (
    <section
      id="products"
      className="flex scroll-mt-0 flex-col items-center gap-12 overflow-clip bg-white pb-[60px] md:gap-[70px]"
    >
      {/* Judul + garis pemisah */}
      <div ref={titleRef} data-inview={titleInView} className="relative isolate w-full overflow-hidden px-5 py-8 sm:px-[60px] sm:py-10">
        <TitleBackdrop variant={backdrop} />
        <h2 className="flex text-[44px] leading-none tracking-[-0.02em] text-ink sm:text-[56px] lg:text-[70px]">
          <BlockReveal lead="var(--color-forest)" accent="var(--color-lime)">
            Our Products
          </BlockReveal>
        </h2>
        <span aria-hidden className="reveal-line absolute inset-x-0 bottom-0 h-px bg-line" />
      </div>

      {/* Deretan produk */}
      <ul
        ref={trackRef}
        className="flex w-full flex-col items-center gap-10 px-5 md:snap-x md:snap-mandatory md:flex-row md:items-center md:gap-[47px] md:overflow-x-auto md:px-10 md:[scrollbar-width:none] xl:w-[1246px] xl:justify-center xl:overflow-visible xl:px-0"
      >
        {products.map((product, i) => (
          <li key={product.grade} className="flex shrink-0 snap-start flex-col gap-10 md:flex-row md:items-center md:gap-[47px]">
            {i > 0 && <span aria-hidden className="h-px w-full bg-line md:h-[183px] md:w-px" />}
            <ProductCard product={product} index={i} />
          </li>
        ))}
      </ul>

      {/* Panah carousel */}
      <div className="hidden gap-[45px] md:flex">
        <ArrowButton direction="prev" disabled={!canPrev} onClick={() => scrollBy(-1)} />
        <ArrowButton direction="next" disabled={!canNext} onClick={() => scrollBy(1)} />
      </div>
    </section>
  );
}

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous products" : "Next products"}
      className="flex size-[45px] items-center justify-center rounded-full bg-pebble transition-[background-color,opacity] hover:bg-line disabled:cursor-default disabled:hover:bg-pebble"
    >
      <Image
        src="/icons/chevron-dark.svg"
        alt=""
        width={24}
        height={24}
        className={direction === "prev" ? "rotate-180" : undefined}
      />
    </button>
  );
}
