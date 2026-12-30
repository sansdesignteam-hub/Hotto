/** Standar SB (G1): CTA tanpa halaman tujuan membuka email bisnis dengan subjek berisi nama project + tombol. */
export const PROJECT_NAME = "HOTTO";
export const BUSINESS_EMAIL = "hello@sansbrothers.com";

export function enquiry(button: string) {
  return `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(`${PROJECT_NAME} — ${button}`)}`;
}
