import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/ui/InView";
import { footerColumns, socials, wordmarkLetters } from "@/data/footer";
import { PROJECT_NAME, enquiry } from "@/lib/enquiry";

/**
 * Teks yang naik dari balik garis (masker) saat footer terlihat.
 * Tautan: saat hover teks "berguling" ke atas dan salinannya masuk dari bawah.
 */
function Line({ children, delay, href, external }: { children: string; delay: number; href?: string; external?: boolean }) {
  const style = { "--d": `${delay}ms` } as CSSProperties;
  const text: ReactNode = href ? (
    <>
      <span className="ft-roll-a">{children}</span>
      <span aria-hidden className="ft-roll-b">{children}</span>
    </>
  ) : (
    children
  );
  return (
    <span className="ft-mask" style={style}>
      {href ? (
        <a
          href={href}
          className="ft-text ft-link"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {text}
        </a>
      ) : (
        <span className="ft-text">{text}</span>
      )}
    </span>
  );
}

/** Footer (Figma 24:206). Animasi teks: baris naik bergantian, wordmark naik per huruf, tautan berguling saat hover. */
export function Footer() {
  return (
    <footer className="relative overflow-clip bg-pine text-[16px] leading-[1.5] text-white">
      <InView threshold={0.2} className="relative flex flex-col gap-12 px-5 pt-16 pb-[26vw] sm:px-10 lg:gap-[60px] lg:px-[80px] lg:pt-[80px] lg:pb-[60px]">
        {/* Wordmark "HOTTO" di belakang, 8%, dipotong per huruf */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[calc(100%-30vw)] aspect-[1826/562] w-[min(126.8vw,1826px)] -translate-x-1/2 opacity-8 lg:top-[142.57px]"
        >
          {wordmarkLetters.map(([l, r], i) => (
            <span
              key={i}
              className="ft-letter absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - r}% 0 ${l}%)`, "--d": `${200 + i * 90}ms` } as CSSProperties}
            >
              <Image src="/images/footer-wordmark.png" alt="" fill sizes="(min-width: 1024px) 1826px, 127vw" className="object-cover" />
            </span>
          ))}
        </div>

        <div className="relative flex flex-col gap-10 lg:h-[275px] lg:gap-[10px]">
          <nav aria-label="Footer" className="grid flex-1 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-0">
            {footerColumns.map((col, c) => (
              <ul
                key={c}
                className={`flex flex-col gap-2 ${["lg:w-[239px]", "lg:w-[239px]", "lg:w-[246px]", "lg:w-[239px]", "lg:w-[198px]"][c]} ${c >= 3 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                {col.map((item, r) => (
                  <li key={item.label}>
                    <Line href={item.href} delay={c * 70 + r * 55}>
                      {item.label}
                    </Line>
                  </li>
                ))}
              </ul>
            ))}
          </nav>

          <div className="flex flex-col gap-3 lg:items-end">
          <p className="ft-mask text-[14px] text-white/70" style={{ "--d": "420ms" } as CSSProperties}>
            <span className="ft-text">Follow Sans Brothers</span>
          </p>
          <ul aria-label="Follow Sans Brothers" className="flex flex-wrap items-center gap-[17.391px] lg:justify-end">
            {socials.map((s, i) => (
              <li key={s.name} className="ft-pop" style={{ "--d": `${450 + i * 70}ms` } as CSSProperties}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (opens in a new tab)`}
                  className="press flex size-[36.957px] items-center justify-center rounded-[8px] bg-white hover:-translate-y-0.5 hover:bg-lime"
                >
                  <Image src={s.icon} alt="" width={s.w} height={s.h} className={s.boxed ? "size-full" : undefined} />
                </a>
              </li>
            ))}
          </ul>
          </div>
        </div>

        <div className="relative flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Line href={enquiry("Privacy Policy")} delay={520}>Privacy Policy</Line>
          <span className="ft-mask sm:order-none" style={{ "--d": "580ms" } as CSSProperties}>
            <span className="ft-text">©{PROJECT_NAME} x SANS BROTHERS</span>
          </span>
          <Line href={enquiry("Term of service")} delay={640}>Term of service</Line>
        </div>

        {/* Blok kredit SB (wajib, standar G1): konsep + disclaimer */}
        <div className="relative flex flex-col gap-2 border-t border-white/15 pt-5 text-[14px] leading-[1.5] text-white/75 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <p className="flex flex-wrap items-center gap-x-1">
            <span className="ft-mask" style={{ "--d": "700ms" } as CSSProperties}>
              <span className="ft-text">A concept project by</span>
            </span>
            <span className="inline-flex font-medium text-white">
              <Line href="https://www.sansbrothers.com/" delay={740} external>
                Sans Brothers
              </Line>
              <span className="ft-mask" style={{ "--d": "760ms" } as CSSProperties}>
                <span className="ft-text">.</span>
              </span>
            </span>
          </p>
          <p className="ft-mask lg:max-w-[640px] lg:text-right" style={{ "--d": "800ms" } as CSSProperties}>
            <span className="ft-text">
              {PROJECT_NAME} is a concept project and is not for sale. Product images are AI-generated or edited.
            </span>
          </p>
        </div>
      </InView>
    </footer>
  );
}
