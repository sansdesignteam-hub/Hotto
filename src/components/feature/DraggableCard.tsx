"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Kartu yang terakhir disentuh selalu di depan. */
let topZ = 10;

const ENABLED = "(pointer: fine) and (min-width: 1024px)";

/**
 * Kartu bisa ditarik ke mana saja di dalam section dan tetap di posisi barunya.
 * - Mulai menarik setelah kursor bergeser > 4px, jadi klik tombol tetap berfungsi
 *   (klik setelah menarik dibatalkan).
 * - Saat ditarik kartu miring mengikuti arah gerak; dilepas → meluncur pelan
 *   (inersia), memantul lembut di tepi section, lalu tegak kembali.
 * - Hanya desktop (mouse/pen, ≥ 1024px). Di mobile kartu ada di deretan geser.
 */
export function DraggableCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia(ENABLED);
    const s = { x: 0, y: 0, vx: 0, vy: 0, rot: 0 };
    const bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
    let pressed = false;
    let dragging = false;
    let start = { x: 0, y: 0 };
    let last = { x: 0, y: 0, t: 0 };
    let frame = 0;
    let prevT = 0;

    const render = () => {
      el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rot}deg)`;
    };

    // Batas gerak = section, dihitung dari posisi kartu tanpa geseran.
    const measure = () => {
      const section = el.closest("section");
      if (!section) return;
      const b = section.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const left = r.left - s.x;
      const top = r.top - s.y;
      const pad = 12;
      bounds.minX = b.left + pad - left;
      bounds.maxX = b.right - pad - (left + r.width);
      bounds.minY = b.top + pad - top;
      bounds.maxY = b.bottom - pad - (top + r.height);
    };
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

    // Inersia + pantulan di tepi + miring kembali ke 0.
    const glide = (t: number) => {
      const dt = Math.min(0.032, (t - prevT) / 1000 || 0.016);
      prevT = t;
      const friction = Math.exp(-5 * dt);
      s.vx *= friction;
      s.vy *= friction;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.x < bounds.minX || s.x > bounds.maxX) { s.x = clamp(s.x, bounds.minX, bounds.maxX); s.vx *= -0.3; }
      if (s.y < bounds.minY || s.y > bounds.maxY) { s.y = clamp(s.y, bounds.minY, bounds.maxY); s.vy *= -0.3; }
      s.rot += (0 - s.rot) * Math.min(1, dt * 9);
      render();
      if (Math.hypot(s.vx, s.vy) < 4 && Math.abs(s.rot) < 0.05) {
        s.rot = 0;
        render();
        return;
      }
      frame = requestAnimationFrame(glide);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0 || !mq.matches) return;
      e.preventDefault(); // tanpa seleksi teks / ghost image
      cancelAnimationFrame(frame);
      pressed = true;
      dragging = false;
      start = { x: e.clientX, y: e.clientY };
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      s.vx = s.vy = 0;
      measure();
      // pembungkus parallax membentuk stacking context sendiri → angkat pembungkusnya
      (el.parentElement ?? el).style.zIndex = String(++topZ);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    };

    const onMove = (e: PointerEvent) => {
      if (!pressed) return;
      if (!dragging) {
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 4) return;
        dragging = true;
        el.dataset.dragging = "true";
      }
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      const dt = Math.max(1, e.timeStamp - last.t) / 1000;
      const px = s.x;
      const py = s.y;
      s.x = clamp(s.x + dx, bounds.minX, bounds.maxX);
      s.y = clamp(s.y + dy, bounds.minY, bounds.maxY);
      // kecepatan dari gerak kartu yang sebenarnya (tertahan di tepi → 0, tanpa pantulan palsu)
      s.vx = s.vx * 0.6 + ((s.x - px) / dt) * 0.4;
      s.vy = s.vy * 0.6 + ((s.y - py) / dt) * 0.4;
      // miring mengikuti arah gerak, dihaluskan
      s.rot += (clamp(s.vx * 0.006, -7, 7) - s.rot) * 0.25;
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      render();
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      pressed = false;
      if (!dragging) return;
      dragging = false;
      delete el.dataset.dragging;
      // klik yang menyusul tarikan bukan klik sungguhan
      const block = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", block, { capture: true }), 0);
      s.vx = clamp(s.vx, -2200, 2200);
      s.vy = clamp(s.vy, -2200, 2200);
      prevT = performance.now();
      frame = requestAnimationFrame(glide);
    };

    // Kembali ke posisi semula bila layar mengecil ke layout mobile.
    const syncCursor = () => {
      if (mq.matches) el.dataset.cursor = "Drag";
      else delete el.dataset.cursor;
    };
    syncCursor();

    const onMq = () => {
      syncCursor();
      if (mq.matches) return;
      cancelAnimationFrame(frame);
      Object.assign(s, { x: 0, y: 0, vx: 0, vy: 0, rot: 0 });
      el.style.transform = "";
      (el.parentElement ?? el).style.zIndex = "";
    };

    el.addEventListener("pointerdown", onDown);
    mq.addEventListener("change", onMq);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      mq.removeEventListener("change", onMq);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={`drag-card relative ${className}`}>
      {children}
    </div>
  );
}
