import type { Crop } from "./products";

export type Testimonial = {
  /** [bagian tebal, bagian abu] — lihat QuoteFill */
  quote: [string, string];
  name: string;
  role: string;
  verified?: boolean;
  /** Foto; tanpa foto tampil inisial. */
  avatar?: string;
  /** Testimoni contoh (bukan asli) — wajib diganti sebelum live. */
  sample?: boolean;
};

/** Section "Wellness" (Figma 20:101). Teks persis dari desain. */
export const wellness = {
  eyebrow: "Premium Purity",
  title: ["Fuel Your Day with", "Premium Matcha"],
  body: "Packed with natural antioxidants and smooth, long-lasting energy to keep you focused and refreshed throughout the day.",
  hero: {
    src: "/images/wellness-drink.jpg",
    alt: "A woman sipping an iced matcha latte at home beside a window and a fiddle-leaf fig",
    // gambar selebar kotak, tinggi 119.32%, digeser -2.99% (Figma 20:111)
    crop: { width: 100, height: 119.32, left: 0, top: -2.99 } satisfies Crop,
  },
  burst: "Yummy!",
  wellnessCard: {
    title: "Enjoy Better Wellness with Our Daily Matcha",
    image: { src: "/images/wellness-leaves.webp", alt: "Fresh green tea leaves growing on a matcha plantation" },
  },
  lifestyleCard: {
    title: "Which Matcha Fits Your Lifestyle?",
    image: {
      src: "/images/wellness-latte.jpg",
      alt: "Hands holding a cup of matcha latte with leaf latte art",
      crop: { width: 100, height: 151, left: 0, top: -37.36 } satisfies Crop,
    },
    benefits: ["Rich in Antioxidants", "100% Premium Matcha", "Naturally Energizing"],
  },
  testimonials: [
    {
      // bagian pertama tebal, sisanya abu (Figma 20:131)
      quote: [
        "Crafted from premium matcha leaves, every cup delivers natural energy, powerful",
        "antioxidants, and a smooth, refreshing taste to support your daily wellness.",
      ],
      name: "Sarah Chen",
      role: "Certified Nutritionist & Food Blogger",
      verified: true,
      avatar: "/images/testimonial-sarah.jpg",
    },
    // ⚠️ CONTOH (sample: true) — hanya untuk mencoba slider. Ganti dengan testimoni ASLI
    // pelanggan (nama, peran, foto, izin tampil) sebelum website live, atau hapus.
    {
      quote: [
        "I swapped my afternoon coffee for a matcha latte, and",
        "the calm, steady energy now carries me through the whole day without the crash.",
      ],
      name: "Maya R.",
      role: "Home Barista",
      sample: true,
    },
    {
      quote: [
        "The ceremonial grade whisks up silky and bright,",
        "with a naturally sweet finish that makes my morning ritual feel special.",
      ],
      name: "Daniel K.",
      role: "Runner & Early Riser",
      sample: true,
    },
    {
      quote: [
        "Smooth, vibrant and never bitter, it has become",
        "the one ingredient I reach for in lattes, smoothies and weekend baking.",
      ],
      name: "Aiko T.",
      role: "Tea Enthusiast",
      sample: true,
    },
  ] satisfies Testimonial[],
};
