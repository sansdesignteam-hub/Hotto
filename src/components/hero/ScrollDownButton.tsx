import Image from "next/image";

export function ScrollDownButton() {
  return (
    <a
      href="#products"
      className="intro-appear press group absolute bottom-[23px] right-[60px] z-30 hidden flex-col items-center gap-3 rounded-full border border-white/50 bg-white/12 p-6 text-center text-[14px] leading-[1.08] text-white backdrop-blur-[4px] hover:bg-white/20 lg:flex"
      style={{ animationDelay: "2400ms" }}
    >
      <span>
        Scroll
        <br />
        Down
      </span>
      <Image
        src="/icons/mouse.svg"
        alt=""
        width={20}
        height={20}
        className="transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-y-1"
      />
    </a>
  );
}
