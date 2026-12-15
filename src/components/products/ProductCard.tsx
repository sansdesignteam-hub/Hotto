"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { CroppedImage } from "@/components/ui/CroppedImage";
import { packages, type Product } from "@/data/products";
import { useInView } from "@/components/ui/useInView";
import { addToCart, toast } from "@/lib/cart";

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

type Props = {
  product: Product;
  /** Posisi dalam satu set (0–2), untuk jeda reveal kiri → kanan. */
  index: number;
  open: boolean;
  onToggle: () => void;
  /** Salinan untuk deretan tanpa ujung: disembunyikan dari screen reader & urutan Tab. */
  duplicate?: boolean;
};

/**
 * Card produk. Terbuka saat kursor di atasnya (desktop), saat difokus keyboard,
 * atau saat di-tap (perangkat sentuh): card melebar, gambar membesar, dan panel
 * aksi muncul di kanan. Lihat `.product-card` di globals.css.
 */
export function ProductCard({ product, index, open, onToggle, duplicate = false }: Props) {
  const tab = duplicate ? -1 : undefined;
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.3 });
  // Desktop: jeda 100 ms berurutan kiri → kanan. Mobile: tiap card muncul sendiri.
  const delay = { "--stagger": `${index * 100}ms` } as CSSProperties;

  // "Add to cart": tambah ke keranjang + label berubah "Added" sebentar.
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(t);
  }, [added]);
  const onAdd = (e: MouseEvent) => {
    e.stopPropagation();
    addToCart();
    setAdded(true);
    toast(`${product.grade} ${product.size} added to cart`);
  };

  const onClick = () => {
    if (window.matchMedia("(hover: none)").matches) onToggle();
  };

  return (
    <article
      ref={ref}
      data-inview={inView}
      data-open={open}
      onClick={onClick}
      style={delay}
      className="product-card relative isolate flex h-[242.4px] items-center gap-[22.5px] [--reveal-delay:0ms] [--reveal-y:10px] md:[--reveal-delay:var(--stagger)] md:[--reveal-y:20px]"
    >
      <span aria-hidden className="card-bg absolute -inset-4 -z-10 rounded-[24px] bg-page" />

      <div className="reveal-up shrink-0">
        <div className="card-img" data-cursor="">
          <PackageImage image={product.image} />
        </div>
      </div>

      <div className="reveal-up flex h-[223.6px] w-[172px] shrink-0 flex-col justify-between text-ink">
        <h3 className="flex flex-col gap-[7.5px] text-[19px] font-normal leading-none tracking-[-0.02em]">
          <span>{product.grade}</span>
          <span>{product.size}</span>
        </h3>
        <p className="card-desc text-[13px] leading-[1.2]">{product.description}</p>
      </div>

      {/* Panel aksi — melebar saat card terbuka */}
      <div className="card-extra h-[223.6px] shrink-0">
        <div className="card-extra-inner flex h-full w-[190px] flex-col justify-end gap-3 pl-6">
          <button
            type="button"
            tabIndex={tab}
            onClick={onAdd}
            className={`press group/add flex h-[45px] items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium hover:bg-ink hover:text-white ${added ? "bg-lime text-forest" : "bg-btn-dark text-white"}`}
          >
            {added ? (
              <span className="drop-in">Added ✓</span>
            ) : (
              <>
                <Image
                  src="/icons/bag.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="transition-transform duration-300 group-hover/add:-rotate-12"
                />
                Add to cart
              </>
            )}
          </button>
          <a
            href="#feature"
            tabIndex={tab}
            onClick={(e) => e.stopPropagation()}
            className="press group/link flex h-[45px] items-center justify-center gap-1 rounded-full border border-line text-[15px] font-medium text-ink hover:border-ink/30 hover:bg-white"
          >
            View details
            <Image
              src="/icons/chevron-dark.svg"
              alt=""
              width={20}
              height={20}
              className="transition-transform group-hover/link:translate-x-0.5"
            />
          </a>
          <p className="text-center text-[12px] leading-[1.3] text-ink/60">Free shipping on U.S orders over $50</p>
        </div>
      </div>
    </article>
  );
}
