/** Footer (Figma 24:206). Teks persis dari desain; tautan sementara "#" sampai halamannya ada. */
export type FooterLink = { label: string; href?: string };

export const footerColumns: FooterLink[][] = [
  [
    { label: "Help", href: "#" },
    { label: "Contact Us", href: "mailto:hello@sansbrothers.com" },
    { label: "Shipping & Returns", href: "#" },
    { label: "FAQ", href: "#" },
  ],
  [
    { label: "Social Athletics", href: "#" },
    { label: "About Us", href: "#feature" },
    { label: "Test Pilots", href: "#" },
    { label: "Press", href: "#" },
    { label: "Sustainability", href: "#" },
  ],
  [
    { label: "About Us", href: "#feature" },
    { label: "Our Product", href: "#products" },
    { label: "Service", href: "#" },
  ],
  // alamat: teks biasa
  [{ label: "1234 Elm Street, Apt 56B," }, { label: "London, SW1A 1AA," }, { label: "United Kingdom." }],
  [
    { label: "+60 32 5781 8915", href: "tel:+603257818915" },
    { label: "hello@sansbrothers.com", href: "mailto:hello@sansbrothers.com" },
  ],
];

/** Ikon dari Figma: kotak putih radius 8px (LinkedIn sudah termasuk kotaknya). */
export const socials = [
  { name: "Facebook", href: "#", icon: "/icons/social-facebook.svg", w: 10.14, h: 16.67 },
  { name: "Instagram", href: "#", icon: "/icons/social-instagram.svg", w: 15.77, h: 15.77 },
  { name: "X", href: "#", icon: "/icons/social-x.svg", w: 13.52, h: 13.52 },
  { name: "LinkedIn", href: "#", icon: "/icons/social-linkedin.svg", w: 36.96, h: 36.96, boxed: true },
];

/**
 * Batas tiap huruf "HOTTO" pada gambar wordmark (persen lebar gambar 1024px),
 * dipakai untuk memotong gambar per huruf agar bisa naik bergantian.
 */
export const wordmarkLetters: [number, number][] = [
  [0, 29.5],
  [29.5, 49.5],
  [49.5, 58.9],
  [58.9, 68.1],
  [68.1, 100],
];
