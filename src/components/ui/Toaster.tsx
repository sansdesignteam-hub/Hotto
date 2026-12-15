"use client";

import { useEffect, useRef, useState } from "react";

/** Notifikasi kecil di bawah layar (keranjang, pencarian). */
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
    window.addEventListener("hotto:toast", onToast);
    return () => {
      window.removeEventListener("hotto:toast", onToast);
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
