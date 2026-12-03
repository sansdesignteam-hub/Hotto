import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { feature } from "@/data/feature";
import { InView } from "@/components/ui/InView";
import { RiseReveal } from "@/components/ui/RiseReveal";
import { FeatureCard } from "./FeatureCard";
import { Sticker } from "./Sticker";
import { DraggableCard } from "./DraggableCard";

/**
 * Section "Feature" (Figma 16:55, 1440×1039).
 * Desktop (lg+): komposisi bebas seperti Figma — posisi dihitung dari tengah layar
 * supaya tetap seimbang di layar yang lebih lebar dari 1440.
 * Mobile/tablet: judul → stiker → foto latar dengan kartu yang bisa digeser.
 */
export function Feature() {
  const [tinCard, pouchCard] = feature.cards;
  // Foto latar HD (sumber 2732×4096, dipertajam ringan) — art direction per ukuran layar.
  const bgCommon = { alt: "", fill: true, sizes: "100vw" } as const;
  const bgWide = getImageProps({ ...bgCommon, src: "/images/feature-bg-wide.jpg" }).props.srcSet;
  const bgTall = getImageProps({ ...bgCommon, src: "/images/feature-bg-tall.jpg" }).props;

  return (
    <section id="feature" className="feature-timeline relative isolate overflow-clip bg-white pb-16 lg:pb-0">
      {/* Foto latar (dibalik horizontal sesuai Figma) + pudar putih di atasnya */}
      <div className="absolute inset-x-[-7px] bottom-0 top-[400px] -z-10 sm:top-[380px] lg:top-[113px]">
        <div className="feature-bg absolute inset-0">
          {/* Desktop: potongan tengah persegi (bagian yang terlihat); mobile/tablet: potret penuh */}
          <picture>
            <source media="(min-width: 1024px)" srcSet={bgWide} sizes="100vw" />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" ada di props dari getImageProps */}
            <img {...bgTall} className="-scale-x-100 object-cover" />
          </picture>
        </div>
        <div
          aria-hidden
          className="absolute inset-x-0 top-[-113px] h-[452px] bg-[linear-gradient(to_bottom,var(--color-white)_30.686%,rgb(255_255_255/0.73)_58.173%,rgb(255_255_255/0)_100%)]"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] lg:h-[1100px] xl:h-[1039px]">
        {/* Judul */}
        <InView
          threshold={0.4}
          className="flex flex-col items-center gap-6 px-5 pt-16 text-center lg:absolute lg:left-1/2 lg:top-[68px] lg:w-[640px] lg:-translate-x-1/2 lg:px-0 lg:pt-0"
        >
          <div className="flex flex-col items-center gap-4 text-ink">
            <p className="reveal-up font-mono text-[14px] uppercase leading-[16.2px]">{feature.eyebrow}</p>
            <h2 className="text-[40px] leading-none tracking-[-0.02em] sm:text-[52px] lg:text-[60px]">
              {feature.title.map((line, i) => (
                <span key={line} className="block">
                  <RiseReveal text={line} delay={120 + i * 140} block="var(--color-forest)" />
                </span>
              ))}
            </h2>
          </div>
          <p
            className="reveal-up max-w-[512px] text-[14px] leading-[1.5] text-muted"
            style={{ "--reveal-delay": "520ms" } as CSSProperties}
          >
            {feature.body}
          </p>
        </InView>

        {/* Stiker */}
        <InView
          threshold={0.3}
          className="mt-8 flex items-center justify-center gap-4 sm:gap-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:mt-0 lg:block lg:h-[260px]"
        >
          <Sticker
            text="Pure Harmony"
            src="/images/sticker-harmony.svg"
            svg={{ w: 184.439, h: 77.177, rotate: -8.33 }}
            box={{ w: 193.67, h: 103.07 }}
            textRotate={-9.53}
            textClass="text-moss"
            delay={650}
            className="scale-[0.8] sm:scale-100 lg:pointer-events-auto lg:absolute lg:left-[calc(50%-503.73px)] lg:top-[92.5px]"
          />
          <Sticker
            text="Calm Essence"
            src="/images/sticker-calm.svg"
            svg={{ w: 84, h: 159.97, rotate: 101.43 }}
            box={{ w: 173.45, h: 114.04 }}
            textRotate={11.43}
            textClass="text-umber"
            delay={800}
            className="scale-[0.8] sm:scale-100 lg:pointer-events-auto lg:absolute lg:left-[calc(50%+296px)] lg:top-[103.57px]"
          />
        </InView>

        {/* Kartu produk */}
        <div className="feature-cards mt-[150px] flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:justify-center lg:contents">
          <div className="px-card-a shrink-0 snap-center lg:absolute lg:left-[max(24px,calc(50%-653px))] lg:top-[330px] xl:top-[260px]">
            <DraggableCard>
              <InView threshold={0.2} className="reveal-up">
                <FeatureCard card={tinCard} />
              </InView>
            </DraggableCard>
          </div>
          <div className="px-card-b shrink-0 snap-center lg:absolute lg:right-[max(24px,calc(50%-661px))] lg:top-[470px] xl:top-[421px]">
            <DraggableCard>
              <InView threshold={0.2} className="reveal-up" style={{ "--reveal-delay": "150ms" } as CSSProperties}>
                <FeatureCard card={pouchCard} />
              </InView>
            </DraggableCard>
          </div>
        </div>
      </div>
    </section>
  );
}
