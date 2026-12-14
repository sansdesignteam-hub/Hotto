"use client";

export type ModalKind = "contact" | "signup";

/** Buka modal form (lihat `FormModal`). Tautan `href="#contact"` / `href="#signup"` juga membukanya. */
export function openModal(kind: ModalKind, topic?: string) {
  window.dispatchEvent(new CustomEvent("hotto:modal", { detail: { kind, topic } }));
}
