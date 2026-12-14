/** Footer (Figma 24:206). Teks persis dari desain; tautan yang halamannya belum ada membuka modal kontak (`#contact`). */
export type FooterLink = { label: string; href?: string };

export const footerColumns: FooterLink[][] = [
  [
    { label: "Help", href: "#contact" },
    { label: "Contact Us", href: "mailto:hello@sansbrothers.com" },
    { label: "Shipping & Returns", href: "#contact" },
    { label: "FAQ", href: "#contact" },
  ],
  [
    { label: "Social Athletics", href: "#contact" },
    { label: "About Us", href: "#feature" },
    { label: "Test Pilots", href: "#contact" },
    { label: "Press", href: "#contact" },
    { label: "Sustainability", href: "#contact" },
  ],
  [
    { label: "About Us", href: "#feature" },
    { label: "Our Product", href: "#products" },
    { label: "Service", href: "#contact" },
  ],
  // alamat: teks biasa
  [{ label: "1234 Elm Street, Apt 56B," }, { label: "London, SW1A 1AA," }, { label: "United Kingdom." }],
  [
    { label: "+60 32 5781 8915", href: "tel:+603257818915" },
    { label: "hello@sansbrothers.com", href: "mailto:hello@sansbrothers.com" },
  ],
];

/** Sosial Sans Brothers (standar footer), dibuka di tab baru. Ikon di kotak putih radius 8px (LinkedIn sudah termasuk kotaknya). */
export const socials = [
  { name: "Dribbble", href: "https://dribbble.com/sansbrothers", icon: "/icons/social-dribbble.svg", w: 16, h: 16 },
  { name: "Behance", href: "https://www.behance.net/sansbrothers", icon: "/icons/social-behance.svg", w: 18, h: 12 },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/hello-sans-brothers/", icon: "/icons/social-linkedin.svg", w: 36.96, h: 36.96, boxed: true },
  { name: "Instagram", href: "https://www.instagram.com/hellosansbrothers/", icon: "/icons/social-instagram.svg", w: 15.77, h: 15.77 },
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
