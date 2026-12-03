import type { Crop } from "./products";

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
  /**
   * Testimoni. Indikator di bawah kartu mengikuti jumlah testimoni; tambahkan entri
   * (asli) di sini dan kartu otomatis menjadi slider.
   */
  testimonials: [
    {
      // bagian pertama tebal, sisanya abu (Figma 20:131)
      quote: [
        "Crafted from premium matcha leaves, every cup delivers natural energy, powerful",
        "antioxidants, and a smooth, refreshing taste to support your daily wellness.",
      ] as [string, string],
      name: "Sarah Chen",
      role: "Certified Nutritionist & Food Blogger",
      verified: true,
      avatar: "/images/testimonial-sarah.jpg",
    },
  ],
};
