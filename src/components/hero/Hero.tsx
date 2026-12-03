import Image from "next/image";
import { SiteHeader } from "./SiteHeader";
import { HeroPackages } from "./HeroPackages";
import { ScrollDownButton } from "./ScrollDownButton";
import { HeroMotionGate } from "./HeroMotionGate";

const headlineLines = ["Premium Matcha,", "Perfectly Crafted"];

export function Hero() {
  return (
    <HeroMotionGate className="hero-timeline relative isolate flex flex-col overflow-hidden bg-white lg:block lg:h-[978px]">
      {/* ── Background loop: langit (awan bergeser pelan) ── */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="px-sky absolute inset-0">
          <div className="anim-sky absolute left-[-5.23%] top-0 h-[132.56%] w-[110.46%]">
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

      {/* ── Teks ── */}
      <div className="px-text relative z-30 order-1 mx-auto flex w-full max-w-[625px] flex-col items-center gap-6 px-5 pt-[160px] text-center sm:pt-[190px] lg:absolute lg:left-[max(24px,calc(50%-625px))] lg:top-[calc(50%+17.5px)] lg:mx-0 lg:w-[520px] lg:-translate-y-1/2 lg:px-0 lg:pt-0 xl:w-[625px]">
        <div className="flex w-full flex-col items-center gap-4">
          <a
            href="#products"
            className="intro-fade group flex items-center gap-3 whitespace-nowrap rounded-full border border-white/30 py-1 pl-1 pr-2 sm:gap-4"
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
              <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <span
                  className="intro-line block bg-gradient-to-r from-white to-lime-glow bg-clip-text text-transparent"
                  style={{ animationDelay: `${150 + i * 120}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          <p
            className="intro-fade max-w-[458px] text-[16px] leading-[1.5] text-white sm:text-[18px]"
            style={{ animationDelay: "850ms" }}
          >
            Boost your energy and focus with ceremonial-grade matcha made from the finest tea leaves.
          </p>

          <div
            className="intro-fade flex items-start gap-3 rounded-full bg-btn-dark p-2"
            style={{ animationDelay: "950ms" }}
          >
            <a
              href="#products"
              className="flex h-[45px] items-center justify-center gap-2 rounded-full px-4 text-[16px] font-medium text-white transition-colors hover:bg-white/10"
            >
              <Image src="/icons/bag.svg" alt="" width={21.4} height={21.4} />
              Shop Now
            </a>
            <a
              href="#products"
              className="group flex h-[45px] items-center justify-center gap-2 rounded-[24px] border border-white/24 pl-5 pr-3.5 text-[16px] font-medium text-white transition-colors hover:bg-white/10"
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

      {/* ── Kemasan ── */}
      <div className="px-packages relative z-10 order-2 mx-auto mt-6 h-[300px] w-[358px] sm:h-[410px] sm:w-[486px] lg:absolute lg:left-[calc(100%-570px)] lg:top-[430px] lg:mx-0 lg:mt-0 lg:h-[532px] lg:w-[558px] xl:left-[calc(50%-16px)] xl:top-[354px] xl:h-[682px] xl:w-[715px]">
        <HeroPackages />
      </div>

      {/* ── Rumput depan (menutup bagian bawah kemasan) ── */}
      <div
        aria-hidden
        className="px-grass pointer-events-none absolute left-[-2%] z-20 aspect-[2880/1256] w-[104%]"
        style={{ top: "calc(100% - 23.9vw)" }}
      >
        <div className="anim-grass absolute inset-0">
          <Image src="/images/grass.webp" alt="" fill sizes="104vw" loading="eager" fetchPriority="low" className="object-cover" />
        </div>
      </div>

      <ScrollDownButton />
    </HeroMotionGate>
  );
}
