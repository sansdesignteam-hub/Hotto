"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "./useInView";

/** Pembungkus yang memberi `data-inview` saat masuk layar, untuk animasi CSS di dalamnya. */
export function InView({
  children,
  className,
  style,
  threshold = 0.25,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  threshold?: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold });
  return (
    <div ref={ref} data-inview={inView} className={className} style={style}>
      {children}
    </div>
  );
}
