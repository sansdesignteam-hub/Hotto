import Image from "next/image";
import { SiteHeader } from "./SiteHeader";
import { HeroPackages } from "./HeroPackages";
import { ScrollDownButton } from "./ScrollDownButton";
import { HeroMotionGate } from "./HeroMotionGate";
import { RiseReveal } from "@/components/ui/RiseReveal";

const headlineLines = ["Premium Matcha,", "Perfectly Crafted"];

export function Hero() {
  return (
    <HeroMotionGate className="hero-timeline relative isolate flex flex-col overflow-hidden bg-white lg:block lg:h-svh lg:max-h-[1000px] lg:min-h-[640px]">
      {/* ── Background: langit (diam; hanya parallax saat scroll) ── */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="px-sky absolute inset-0">
          <div className="absolute left-[-5.23%] top-0 h-[132.56%] w-[110.46%]">
            <Image
              src="/images/sky.jpg"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="110vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-black/[0.06]" />
      </div>

      <SiteHeader />

      {/* ── Teks (lapisan: langit < teks < kemasan < rumput, supaya kemasan yang ditarik lewat di depan teks) ── */}
      <div className="px-text relative z-[11] order-1 mx-auto flex w-full max-w-[625px] flex-col items-center gap-6 px-5 pt-[160px] text-center sm:pt-[190px] lg:absolute lg:left-[max(24px,calc(50%-625px))] lg:top-[calc(50%+17.5px)] lg:mx-0 lg:w-[520px] lg:-translate-y-1/2 lg:px-0 lg:pt-0 xl:w-[625px]">
        <div className="flex w-full flex-col items-center gap-4">
          <a
            href="#products"
            className="intro-fade press group flex items-center gap-3 whitespace-nowrap rounded-full border border-white/30 py-1 pl-1 pr-2 hover:border-white/60 hover:bg-white/10 sm:gap-4"
            style={{ animationDelay: "60ms" }}
          >
            <span className="rounded-[10px] bg-lime px-3 py-0.5 text-[12px] font-medium leading-[1.5] text-forest">
              Special Order
            </span>
            <span className="flex items-center gap-2 text-[13px] font-medium leading-[1.5] text-white sm:text-[14px]">
              Enjoy Premium Matcha for Less
              <Image
                src="/icons/chevron-right.svg"
                alt=""
                width={20}
                height={20}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </a>

          <h1 className="w-full whitespace-nowrap text-[clamp(34px,11.2vw,44px)] font-medium leading-none sm:text-[60px] lg:text-[66px] xl:text-[80px]">
            {headlineLines.map((line, i) => (
              <span key={line} className="block">
                <RiseReveal
                  text={line}
                  delay={150 + i * 140}
                  block="var(--color-lime)"
                  gradient={["#ffffff", "var(--color-lime-glow)"]}
                />
              </span>
            ))}
          </h1>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          <p
            className="intro-fade max-w-[458px] text-[16px] leading-[1.5] text-white sm:text-[18px]"
            style={{ animationDelay: "700ms" }}
          >
            Boost your energy and focus with ceremonial-grade matcha made from the finest tea leaves.
          </p>

          <div
            className="intro-fade flex items-start gap-3 rounded-full bg-btn-dark p-2"
            style={{ animationDelay: "800ms" }}
          >
            <a
              href="#products"
              className="press group flex h-[45px] items-center justify-center gap-2 rounded-full px-4 text-[16px] font-medium text-white hover:bg-white/10"
            >
              <Image
                src="/icons/bag.svg"
                alt=""
                width={21.4}
                height={21.4}
                className="transition-transform duration-300 group-hover:-rotate-12"
              />
              Shop Now
            </a>
            <a
              href="#products"
              className="press group flex h-[45px] items-center justify-center gap-2 rounded-[24px] border border-white/24 pl-5 pr-3.5 text-[16px] font-medium text-white hover:bg-white/10"
            >
              Explore Flavors
              <Image
                src="/icons/arrow.svg"
                alt=""
                width={24}
                height={24}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* ── Kemasan: kanvas 715×682 menempel di bawah hero, tingginya ikut tinggi hero ── */}
      <div className="px-packages pointer-events-none relative z-[12] order-2 mx-auto mt-6 -mb-10 aspect-[715/682] w-[358px] sm:-mb-14 sm:w-[486px] lg:absolute lg:bottom-[-5.9%] lg:right-[2%] lg:mx-0 lg:mb-0 lg:mt-0 lg:h-[56%] lg:w-auto xl:left-[calc(50%+341.5px)] xl:right-auto xl:-translate-x-1/2 xl:h-[69.7%]">
        <HeroPackages />
      </div>

      {/* ── Rumput depan (menutup bagian bawah kemasan) ── */}
      <div
        aria-hidden
        className="px-grass pointer-events-none absolute left-[-2%] z-20 aspect-[2880/1256] w-[104%]"
        style={{ top: "calc(100% - min(23.9vw, 40%))" }}
      >
        <Image src="/images/grass.webp" alt="" fill sizes="104vw" loading="eager" fetchPriority="low" className="object-cover" />
      </div>

      <ScrollDownButton />
    </HeroMotionGate>
  );
}
