"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ModalKind } from "@/lib/modal";

type State = { kind: ModalKind; topic?: string };

const copy = {
  contact: { title: "Get in touch", sub: "Send us a message and we'll reply within one business day.", cta: "Send message" },
  signup: { title: "Create your account", sub: "Save your favourites and get early access to new blends.", cta: "Sign up" },
} as const;

/**
 * Modal form untuk tombol/tautan yang belum punya halaman tujuan (akun, bantuan, FAQ, kebijakan…).
 * Dibuka lewat `openModal()` atau klik tautan `href="#contact"` / `href="#signup"`.
 * Catatan: form belum mengirim data ke mana pun — hanya menampilkan status sukses.
 */
export function FormModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<State>({ kind: "contact" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const open = (next: State) => {
      setState(next);
      setSent(false);
      if (!ref.current?.open) ref.current?.showModal();
    };
    const onEvent = (e: Event) => open((e as CustomEvent<State>).detail);
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.('a[href="#contact"], a[href="#signup"]');
      if (!a) return;
      e.preventDefault();
      const kind = a.getAttribute("href") === "#signup" ? "signup" : "contact";
      const topic = (a.querySelector(".ft-roll-a") ?? a).textContent?.trim();
      open({ kind, topic: kind === "contact" ? topic : undefined });
    };
    window.addEventListener("hotto:modal", onEvent);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hotto:modal", onEvent);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const close = () => ref.current?.close();
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  const c = copy[state.kind];
  const field =
    "h-12 w-full rounded-full bg-field px-5 text-[16px] text-ink outline-none transition-shadow placeholder:text-placeholder focus:ring-2 focus:ring-forest";

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="modal m-auto w-[min(440px,calc(100vw-40px))] rounded-[28px] bg-white p-0 text-ink backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
    >
      <div className="relative flex flex-col gap-6 p-7 sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="press group absolute right-5 top-5 flex size-10 items-center justify-center rounded-full bg-field hover:bg-pebble"
        >
          <Image src="/icons/close.svg" alt="" width={14} height={14} className="transition-transform duration-300 group-hover:rotate-90" />
        </button>

        {sent ? (
          <div key="sent" className="drop-in flex flex-col items-center gap-4 py-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-lime text-[26px] text-forest">✓</span>
            <h2 id="modal-title" className="text-[26px] font-medium leading-tight tracking-[-0.02em]">
              {state.kind === "signup" ? "You're on the list!" : "Message sent!"}
            </h2>
            <p className="text-[16px] leading-[1.5] text-ink/60">
              {state.kind === "signup"
                ? "We'll email you as soon as accounts open."
                : "Thanks for reaching out. We'll get back to you soon."}
            </p>
            <button
              type="button"
              onClick={close}
              className="press mt-2 h-12 rounded-full bg-btn-dark px-7 text-[16px] font-medium text-white hover:bg-ink"
            >
              Done
            </button>
          </div>
        ) : (
          <form key="form" onSubmit={onSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2 pr-10">
              {state.topic && (
                <span className="w-fit rounded-[10px] bg-lime px-3 py-0.5 text-[12px] font-medium text-forest">{state.topic}</span>
              )}
              <h2 id="modal-title" className="text-[28px] font-medium leading-tight tracking-[-0.02em]">
                {c.title}
              </h2>
              <p className="text-[15px] leading-[1.5] text-ink/60">{c.sub}</p>
            </div>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Name
              <input required name="name" autoComplete="name" placeholder="Your name" className={field} />
            </label>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Email
              <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" className={field} />
            </label>
            {state.kind === "contact" && (
              <label className="flex flex-col gap-1.5 text-[14px] font-medium">
                Message
                <textarea
                  required
                  name="message"
                  rows={3}
                  placeholder="How can we help?"
                  className={`${field} h-auto resize-none rounded-[20px] py-3`}
                />
              </label>
            )}
            <button
              type="submit"
              className="press group mt-1 flex h-12 items-center justify-center gap-2 rounded-full bg-btn-dark text-[16px] font-medium text-white hover:bg-ink"
            >
              {c.cta}
              <Image
                src="/icons/arrow.svg"
                alt=""
                width={20}
                height={20}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
