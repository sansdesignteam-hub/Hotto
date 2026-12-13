"use client";

import { useSyncExternalStore } from "react";

/**
 * Keranjang sederhana di sisi klien (belum ada backend). Cukup untuk memberi
 * umpan balik nyata: "Add to cart" menambah jumlah, ikon keranjang menampilkan badge.
 */
let count = 0;
const listeners = new Set<() => void>();

export function addToCart(qty = 1) {
  count += qty;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useCartCount() {
  return useSyncExternalStore(subscribe, () => count, () => 0);
}

/** Notifikasi singkat di pojok bawah (lihat `Toaster`). */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("hotto:toast", { detail: message }));
}
