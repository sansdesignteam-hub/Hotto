"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "@/lib/cart";

/**
 * Notifikasi kecil di bawah layar. Juga menangkap klik pada tautan placeholder
 * (`href="#"`) supaya tidak melompat ke atas halaman, dan memberi tahu bahwa
 * halaman tujuannya belum tersedia.
 */
export function Toaster() {
  const [msg, setMsg] = useState<{ text: string; id: number } | null>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => {
    const onToast = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setMsg({ text, id: Date.now() });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setMsg(null), 2600);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.('a[href="#"]');
      if (!a) return;
      e.preventDefault();
      const label = a.getAttribute("aria-label") || (a.querySelector(".ft-roll-a") ?? a).textContent?.trim() || "This page";
      toast(`${label} is coming soon`);
    };
    window.addEventListener("hotto:toast", onToast);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hotto:toast", onToast);
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-5">
      {msg && (
        <p key={msg.id} className="toast rounded-full bg-btn-dark px-5 py-3 text-[14px] font-medium text-white shadow-lg">
          {msg.text}
        </p>
      )}
    </div>
  );
}
