/** Footer (Figma 24:206). Teks persis dari desain; tautan tanpa halaman membuka email bisnis (standar SB G1). */
import { BUSINESS_EMAIL, enquiry } from "@/lib/enquiry";

export type FooterLink = { label: string; href?: string };

export const footerColumns: FooterLink[][] = [
  [
    { label: "Help", href: enquiry("Help") },
    { label: "Contact Us", href: enquiry("Contact Us") },
    { label: "Shipping & Returns", href: enquiry("Shipping & Returns") },
    { label: "FAQ", href: enquiry("FAQ") },
  ],
  [
    { label: "Social Athletics", href: enquiry("Social Athletics") },
    { label: "About Us", href: "#feature" },
    { label: "Test Pilots", href: enquiry("Test Pilots") },
    { label: "Press", href: enquiry("Press") },
    { label: "Sustainability", href: enquiry("Sustainability") },
  ],
  [
    { label: "About Us", href: "#feature" },
    { label: "Our Product", href: "#products" },
    { label: "Service", href: enquiry("Service") },
  ],
  // alamat: teks biasa
  [{ label: "1234 Elm Street, Apt 56B," }, { label: "London, SW1A 1AA," }, { label: "United Kingdom." }],
  [{ label: "Business enquiry" }, { label: BUSINESS_EMAIL, href: `mailto:${BUSINESS_EMAIL}` }],
];

/** "Follow Sans Brothers" — urutan wajib standar SB G1, dibuka di tab baru. Ikon di kotak putih radius 8px (LinkedIn sudah termasuk kotaknya). */
export const socials = [
  { name: "Dribbble", href: "https://dribbble.com/sansbrothers", icon: "/icons/social-dribbble.svg", w: 16, h: 16 },
  { name: "Behance", href: "https://www.behance.net/sansbrothers", icon: "/icons/social-behance.svg", w: 18, h: 12 },
  { name: "Instagram", href: "https://www.instagram.com/hellosansbrothers/", icon: "/icons/social-instagram.svg", w: 15.77, h: 15.77 },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/hello-sans-brothers/", icon: "/icons/social-linkedin.svg", w: 36.96, h: 36.96, boxed: true },
  { name: "Contra", href: "https://contra.com/sansbrothers/work", icon: "/icons/social-contra.svg", w: 16, h: 16 },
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
