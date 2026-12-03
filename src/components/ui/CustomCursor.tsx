"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], summary, label, select";
const TEXT_INPUT = "input, textarea, [contenteditable='true']";

/** Ukuran dasar lingkaran (px); mode lain = skala dari ukuran ini. */
const BASE = 84;
const SCALE = { dot: 10 / BASE, ring: 40 / BASE, media: 1, plain: 56 / BASE, hidden: 0 } as const;
type Mode = keyof typeof SCALE;

/**
 * Kursor "tetes matcha" (desktop saja; kursor sistem tetap tampil).
 * - Biasa: titik hijau tua yang mengikuti dengan jeda lembut dan memanjang ke arah gerak.
 * - Di atas link/tombol: cincin tipis.
 * - Di atas gambar (`data-cursor`): mekar jadi lingkaran lime; isi atribut = label
 *   ("Roll", "Drag"), kosong = tanpa label.
 * Mati di layar sentuh dan bila pengguna memilih "reduce motion".
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const labelEl = labelRef.current;
    if (!el || !labelEl) return;
    const ok = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok || reduce) return;

    const target = { x: -200, y: -200 };
    const pos = { x: -200, y: -200 };
    let scale = 0;
    let mode: Mode = "dot";
    let pressed = false;
    let visible = false;
    let frame = 0;
    let last = performance.now();

    const setMode = (next: Mode, label: string) => {
      if (labelEl.textContent !== label) labelEl.textContent = label;
      if (next === mode) return;
      mode = next;
      el.dataset.mode = next;
    };

    const resolve = (node: EventTarget | null) => {
      const t = node instanceof Element ? node : null;
      if (!t) return setMode("dot", "");
      if (t.closest(TEXT_INPUT)) return setMode("hidden", "");
      if (t.closest(INTERACTIVE)) return setMode("ring", "");
      const media = t.closest<HTMLElement>("[data-cursor]");
      if (media) {
        const label = media.dataset.cursor ?? "";
        return setMode(label ? "media" : "plain", label);
      }
      setMode("dot", "");
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // jeda lembut (tidak bergantung frame rate)
      const k = 1 - Math.exp(-dt * 18);
      const vx = (target.x - pos.x) * k;
      const vy = (target.y - pos.y) * k;
      pos.x += vx;
      pos.y += vy;
      const goal = (visible ? SCALE[mode] : 0) * (pressed ? 0.82 : 1);
      scale += (goal - scale) * (1 - Math.exp(-dt * 14));

      // memanjang ke arah gerak, hanya saat berupa titik
      let stretch = "";
      if (mode === "dot") {
        const speed = Math.min(1, Math.hypot(vx, vy) / 30);
        if (speed > 0.02) {
          const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
          stretch = ` rotate(${angle}deg) scale(${1 + speed * 0.9}, ${1 - speed * 0.35})`;
        }
      }
      el.style.transform = `translate3d(${pos.x - BASE / 2}px, ${pos.y - BASE / 2}px, 0)${stretch} scale(${scale})`;

      const settled =
        Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1 && Math.abs(goal - scale) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x; // muncul langsung di posisi kursor, bukan meluncur dari pojok
        pos.y = target.y;
      }
      resolve(e.target);
      kick();
    };
    const onDown = () => { pressed = true; kick(); };
    const onUp = () => { pressed = false; kick(); };
    const onLeave = () => { visible = false; kick(); };
    // isi halaman bisa bergerak di bawah kursor yang diam (scroll, carousel)
    const onScroll = () => {
      if (!visible) return;
      resolve(document.elementFromPoint(target.x, target.y));
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    el.dataset.ready = "true";
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll, { capture: true });
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden data-mode="dot" className="matcha-cursor">
      <span ref={labelRef} className="matcha-cursor-label" />
    </div>
  );
}
