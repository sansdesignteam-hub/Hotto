"use client";

import { useEffect, useRef } from "react";

/**
 * Tarik-dan-gulingkan kemasan dengan kursor.
 * - Saat ditarik: ikut kursor, rotasi = jarak horizontal / radius (seperti menggelinding),
 *   ditambah sedikit miring dari gerak vertikal.
 * - Saat dilepas: terlempar sesuai kecepatan tarikan, lalu kembali ke posisi semula
 *   dengan pegas teredam sambil berguling balik ke putaran terdekat.
 * Hanya untuk mouse/pen; sentuhan dibiarkan untuk scroll halaman.
 */
export function useRollDrag<T extends HTMLElement>(radius: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const s = { x: 0, y: 0, rot: 0, vx: 0, vy: 0, vr: 0 };
    let dragging = false;
    let last = { x: 0, y: 0, t: 0 };
    let frame = 0;
    let prevT = 0;

    const render = () => {
      el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rot}deg)`;
    };

    // Pegas teredam kembali ke 0 (k = kekakuan, c = redaman), per detik.
    const K = 55;
    const C = 8.5;
    const KR = 45;
    const CR = 7.5;

    const step = (t: number) => {
      const dt = Math.min(0.032, (t - prevT) / 1000 || 0.016);
      prevT = t;
      s.vx += (-K * s.x - C * s.vx) * dt;
      s.vy += (-K * s.y - C * s.vy) * dt;
      s.vr += (-KR * s.rot - CR * s.vr) * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      // Selama masih bergerak horizontal tetap menggelinding; pegas lalu meluruskan putaran.
      s.rot += s.vr * dt + ((s.vx * dt) / radius) * 57.3 * 0.6;
      render();
      const resting =
        Math.abs(s.x) < 0.3 && Math.abs(s.y) < 0.3 && Math.abs(s.rot) < 0.2 &&
        Math.abs(s.vx) < 2 && Math.abs(s.vy) < 2 && Math.abs(s.vr) < 2;
      if (resting) {
        Object.assign(s, { x: 0, y: 0, rot: 0, vx: 0, vy: 0, vr: 0 });
        render();
        if (el.parentElement) el.parentElement.style.zIndex = "";
        delete el.dataset.active;
        return;
      }
      frame = requestAnimationFrame(step);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      e.preventDefault();
      cancelAnimationFrame(frame);
      dragging = true;
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      s.vx = s.vy = s.vr = 0;
      // angkat ke atas kemasan lain (pembungkus jatuh membentuk stacking context)
      if (el.parentElement) el.parentElement.style.zIndex = "5";
      el.dataset.dragging = "true";
      el.dataset.active = "true"; // tetap di depan sampai kembali diam
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      const dt = Math.max(1, e.timeStamp - last.t) / 1000;
      s.x += dx;
      s.y += dy;
      s.rot += (dx / radius) * 57.3 + dy * 0.08; // menggelinding + sedikit miring
      // kecepatan dihaluskan untuk lemparan
      s.vx = s.vx * 0.6 + (dx / dt) * 0.4;
      s.vy = s.vy * 0.6 + (dy / dt) * 0.4;
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      render();
    };

    const onUp = () => {
      dragging = false;
      delete el.dataset.dragging;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      // Gulingkan balik ke putaran terdekat (bukan memutar penuh berkali-kali).
      s.rot = ((((s.rot + 180) % 360) + 360) % 360) - 180;
      s.vx = Math.max(-2500, Math.min(2500, s.vx));
      s.vy = Math.max(-2500, Math.min(2500, s.vy));
      prevT = performance.now();
      frame = requestAnimationFrame(step);
    };

    el.addEventListener("pointerdown", onDown);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      cancelAnimationFrame(frame);
    };
  }, [radius]);

  return ref;
}
