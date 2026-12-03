import Image from "next/image";
import { CroppedImage } from "@/components/ui/CroppedImage";
import type { FeatureCard as Card } from "@/data/feature";

/** Kartu produk mengambang di section Feature (Figma 16:59 / 16:86). */
export function FeatureCard({ card }: { card: Card }) {
  return (
    <article className="feature-card w-[280px] overflow-hidden rounded-[12px] bg-white sm:w-[336px]">
      <h3 className="px-4 pb-3 pt-[18px] text-center text-[20px] leading-[1.2] tracking-[-0.02em] text-ink">
        {card.grade}
        <br />
        {card.size}
      </h3>

      <div className="relative aspect-[336/378] overflow-hidden">
        <div className="feature-photo absolute inset-0">
          <CroppedImage {...card.photo} sizes="(min-width: 640px) 336px, 280px" />
        </div>
      </div>

      <div className="flex items-center justify-between whitespace-nowrap px-4 py-3 leading-[0.9]">
        <p className="text-[20px] font-medium tracking-[-0.02em] text-ink">{card.price}</p>
        <p className="text-[16px] tracking-[-0.02em] text-muted">{card.unitPrice}</p>
      </div>

      <div className="p-3">
        <a
          href={card.href}
          className="detail-btn group/btn relative flex h-12 w-full items-center justify-center overflow-hidden rounded-[8px] border border-line-soft text-[16px] leading-[1.2] text-ink"
        >
          <span aria-hidden className="detail-fill absolute inset-0 bg-ink" />
          <span className="relative flex items-center gap-1.5">
            Detail Product
            <Image src="/icons/arrow.svg" alt="" width={16} height={16} className="detail-arrow" />
          </span>
        </a>
      </div>
    </article>
  );
}
