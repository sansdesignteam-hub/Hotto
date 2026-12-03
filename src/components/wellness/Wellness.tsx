import Image from "next/image";
import type { CSSProperties } from "react";
import { wellness } from "@/data/wellness";
import { InView } from "@/components/ui/InView";
import { RiseReveal } from "@/components/ui/RiseReveal";
import { CroppedImage } from "@/components/ui/CroppedImage";
import { QuoteFill } from "./QuoteFill";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/**
 * Section "Wellness" (Figma 20:101, 1440×2156): judul, foto besar dengan stiker
 * "Yummy!", lalu bento 3 kartu (wellness, lifestyle, testimoni).
 * Mobile/tablet: semua kartu bertumpuk satu kolom.
 */
export function Wellness() {
  const { hero, wellnessCard, lifestyleCard, testimonials } = wellness;
  const t = testimonials[0];

  return (
    <section id="wellness" className="bg-mint px-5 py-16 sm:px-10 lg:px-20 lg:py-20">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-12 lg:gap-[60px]">
        {/* Judul */}
        <InView threshold={0.4} className="flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center gap-4 text-leaf">
            <p className="reveal-up font-mono text-[14px] uppercase leading-[16.2px]">{wellness.eyebrow}</p>
            <h2 className="text-[40px] leading-none tracking-[-0.02em] sm:text-[52px] lg:text-[60px]">
              {wellness.title.map((line, i) => (
                <span key={line} className="block">
                  <RiseReveal text={line} delay={120 + i * 140} block="var(--color-forest)" />
                </span>
              ))}
            </h2>
          </div>
          <p className="reveal-up max-w-[512px] text-[14px] leading-[1.5] text-leaf/80" style={delay(520)}>
            {wellness.body}
          </p>
        </InView>

        <div className="flex w-full flex-col gap-6">
          {/* Foto besar: melebar dari tengah saat di-scroll + stiker "Yummy!" */}
          <InView threshold={0.25} className="relative">
            <div className="wl-hero relative aspect-[4/5] overflow-clip rounded-[24px] bg-line sm:aspect-[16/10] lg:aspect-[1280/715]">
              <div className="wl-hero-img absolute inset-0">
                <CroppedImage {...hero} sizes="(min-width: 1440px) 1280px, 100vw" />
              </div>
            </div>
            <div className="burst absolute right-[4%] top-[5%] scale-[0.75] sm:right-auto sm:left-[52.03%] sm:top-[13.09%] sm:scale-100">
              <div className="burst-bob relative flex h-[124px] w-[165px] items-center justify-center">
                <Image src="/images/burst-yummy.svg" alt="" width={165} height={124} unoptimized className="burst-spin absolute inset-0" />
                <p className="relative w-[81px] text-center font-mono text-[16px] leading-[1.1] text-burst-ink">{wellness.burst}</p>
              </div>
            </div>
          </InView>

          {/* Bento */}
          <div className="grid gap-6 lg:h-[978px] lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              {/* Wellness */}
              <InView threshold={0.2} className="reveal-up">
                <article className="wl-card relative aspect-[628/459] overflow-hidden rounded-[24px] border border-card-line bg-white shadow-soft lg:aspect-auto lg:h-[459px]">
                  <div className="absolute inset-x-[-1px] bottom-0 h-[77.1%] overflow-hidden">
                    <Image
                      src={wellnessCard.image.src}
                      alt={wellnessCard.image.alt}
                      fill
                      sizes="(min-width: 1024px) 630px, 100vw"
                      className="wl-zoom object-cover object-top"
                    />
                  </div>
                  <h3 className="relative mx-6 mt-6 max-w-[279px] text-[28px] leading-[1.05] text-black sm:text-[36px] lg:ml-[35px] lg:mr-0 lg:mt-[38.57px]">
                    {wellnessCard.title}
                  </h3>
                </article>
              </InView>

              {/* Lifestyle */}
              <InView threshold={0.2} className="reveal-up flex-1" style={delay(120)}>
                <article className="wl-card relative aspect-[628/495] h-full overflow-hidden rounded-[24px] border border-card-line shadow-soft lg:aspect-auto">
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="wl-zoom absolute inset-0">
                      <CroppedImage {...lifestyleCard.image} sizes="(min-width: 1024px) 630px, 100vw" />
                    </div>
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/50 to-transparent" />
                  <h3 className="relative mx-6 mt-6 max-w-[355px] text-[28px] leading-[1.05] text-white sm:text-[36px] lg:ml-[62px] lg:mr-0 lg:mt-[52px]">
                    {lifestyleCard.title}
                  </h3>
                  <ul className="absolute bottom-6 right-6 flex flex-col items-end gap-3 sm:gap-4 lg:bottom-auto lg:right-[47px] lg:top-[302px]">
                    {lifestyleCard.benefits.map((b, i) => (
                      <li
                        key={b}
                        className="pill rounded-full border-[0.5px] border-white/50 bg-black/24 px-4 py-1.5 text-[14px] leading-[1.6] text-white backdrop-blur-[16px] sm:text-[16px]"
                        style={{ "--pill-delay": `${350 + i * 120}ms` } as CSSProperties}
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </InView>
            </div>

            {/* Testimoni */}
            <InView threshold={0.2} className="reveal-up" style={delay(240)}>
              <figure className="testimonial-card flex h-full flex-col items-center justify-between gap-10 rounded-[24px] border border-card-line bg-white px-6 py-12 shadow-soft sm:px-[110px] lg:gap-0 lg:py-[45px]">
                <div className="flex w-full max-w-[408px] flex-col items-center justify-center gap-8 lg:h-[720px] lg:pt-[45px]">
                  <div className="avatar-pop relative size-[104px] overflow-hidden rounded-[12px] bg-line">
                    <Image src={t.avatar} alt={`Portrait of ${t.name}`} fill sizes="104px" className="object-cover" />
                  </div>
                  <blockquote className="w-full text-[26px] leading-[1.2] text-black sm:text-[37px]">
                    <QuoteFill quote={t.quote} />
                  </blockquote>
                  <figcaption className="w-full">
                    <p className="flex items-center gap-1.5 text-[20px] font-medium leading-[1.5] text-black sm:text-[24px]">
                      {t.name}
                      {t.verified && <Image src="/icons/verify.svg" alt="Verified" width={24} height={24} />}
                    </p>
                    <p className="text-[16px] leading-[1.5] text-soft-gray sm:text-[18px]">{t.role}</p>
                  </figcaption>
                </div>
                {/* Indikator slide — jumlahnya mengikuti data testimoni */}
                <div className="flex items-center gap-1.5" aria-hidden>
                  {testimonials.map((x, i) => (
                    <span key={x.name} className={`h-1 rounded-[32px] ${i === 0 ? "w-[55px] bg-black" : "w-[28px] bg-black/12"}`} />
                  ))}
                </div>
              </figure>
            </InView>
          </div>
        </div>
      </div>
    </section>
  );
}
