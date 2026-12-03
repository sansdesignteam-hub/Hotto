"use client";

import type { CSSProperties } from "react";
import { CroppedImage } from "@/components/ui/CroppedImage";
import { packages, type Product } from "@/data/products";
import { useInView } from "@/components/ui/useInView";

const sizes = "(min-width: 768px) 420px, 60vw";

/** Kotak gambar per kemasan, ukuran mengikuti Figma (4:171 / 4:179 / 4:187). */
function PackageImage({ image }: { image: Product["image"] }) {
  const pkg = packages[image];
  if (image === "foil") {
    return (
      <div className="flex h-[229.9px] w-[134.3px] items-center justify-center">
        <div className="relative h-[73.85px] w-[217.83px] shrink-0 -rotate-[73deg]">
          <CroppedImage {...pkg} sizes={sizes} />
        </div>
      </div>
    );
  }
  const box = image === "pouch" ? "h-[242.4px] w-[160.7px]" : "h-[157px] w-[141.9px]";
  return (
    <div className={`relative ${box}`}>
      <CroppedImage {...pkg} sizes={sizes} />
    </div>
  );
}

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.3 });
  // Desktop: jeda 100 ms berurutan kiri → kanan. Mobile: tiap card muncul sendiri.
  const delay = { "--stagger": `${index * 100}ms` } as CSSProperties;

  return (
    <article
      ref={ref}
      data-inview={inView}
      style={delay}
      className="group flex h-[242.4px] items-center gap-[22.5px] [--reveal-delay:0ms] [--reveal-y:10px] md:[--reveal-delay:var(--stagger)] md:[--reveal-y:20px]"
    >
      <div className="reveal-up shrink-0">
        <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
          <PackageImage image={product.image} />
        </div>
      </div>

      <div className="reveal-up flex h-[223.6px] w-[172px] flex-col justify-between text-ink">
        <h3 className="flex flex-col gap-[7.5px] text-[19px] font-normal leading-none tracking-[-0.02em]">
          <span>{product.grade}</span>
          <span>{product.size}</span>
        </h3>
        <p className="text-[13px] leading-[1.2]">{product.description}</p>
      </div>
    </article>
  );
}
