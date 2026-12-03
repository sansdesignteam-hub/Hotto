"use client";

import { useEffect, useRef } from "react";
import { CroppedImage } from "@/components/ui/CroppedImage";
import { packages } from "@/data/products";
import { useRollDrag } from "./useRollDrag";

/**
 * Komposisi tiga kemasan di hero (Figma node 4:112, kanvas 715×682).
 * Semua posisi dalam persen terhadap kanvas, jadi kanvas bisa diskalakan bebas
 * (tinggi kanvas mengikuti tinggi hero → pas di layar laptop mana pun).
 *
 * Lapisan per kemasan (luar → dalam):
 *   drop   — animasi jatuh sekali (transform)
 *   roll   — bisa ditarik & digulingkan dengan kursor (useRollDrag, transform via JS)
 *   follow — ikut gerak mouse sesuai kedalaman (transform via --mx/--my) + melayang halus (translate)
 *   tilt   — rotasi (kaleng & foil)
 */
export function HeroPackages() {
  const ref = useRef<HTMLDivElement>(null);

  // Gerak mengikuti mouse (desktop saja). Menulis CSS var langsung, tanpa re-render.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const sizes = "(min-width: 1280px) 900px, 60vw";
  const tinRoll = useRollDrag<HTMLDivElement>(80);
  const pouchRoll = useRollDrag<HTMLDivElement>(130);
  const foilRoll = useRollDrag<HTMLDivElement>(60);
  const grab = "roll-target"; // area yang bisa diraih kursor

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 [--mx:0] [--my:0]">
      {/* Kaleng (paling belakang) */}
      <div className="drop-tin absolute left-[66.15%] top-[31.67%] h-[42.21%] w-[37.99%]">
        <div ref={tinRoll} className="roll absolute inset-0">
          <div className="follow float-tin absolute inset-0 flex items-center justify-center [--depth:10px]">
            <div className="tilt-tin relative h-[83.29%] w-[79.79%]">
              <CroppedImage {...packages.tin} sizes={sizes} eager className={`land-shadow land-tin ${grab}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Pouch — fokus utama */}
      <div className="drop-pouch absolute left-[28.39%] top-[-0.59%] h-[77.57%] w-[48.95%]">
        <div ref={pouchRoll} className="roll absolute inset-0">
          <div className="follow float-pouch absolute inset-0 [--depth:16px]">
            <CroppedImage {...packages.pouch} sizes={sizes} eager className={`land-shadow land-pouch ${grab}`} />
          </div>
        </div>
      </div>

      {/* Foil — paling depan, berhenti diagonal */}
      <div className="drop-foil absolute left-0 top-[53.52%] h-[31.38%] w-[56.73%]">
        <div ref={foilRoll} className="roll absolute inset-0">
          <div className="follow float-foil absolute inset-0 flex items-center justify-center [--depth:26px]">
            <div className="tilt-foil relative h-[61.17%] w-[95.19%]">
              <CroppedImage {...packages.foil} sizes={sizes} eager className={`land-shadow land-foil ${grab}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
