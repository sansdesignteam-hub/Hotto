import type { Crop } from "./products";

/** Section "Feature" (Figma 16:55). Harga & teks persis dari desain. */
export type FeatureCard = {
  grade: string;
  size: string;
  price: string;
  unitPrice: string;
  photo: { src: string; alt: string; crop: Crop };
  href: string;
};

export const feature = {
  eyebrow: "Premium Purity",
  title: ["Fuel Your Day with", "Premium Matcha"],
  body: "Packed with natural antioxidants and smooth, long-lasting energy to keep you focused and refreshed throughout the day.",
  // Kiri atas & kanan bawah di desain
  cards: [
    {
      grade: "Ceremonial Grade",
      size: "Matcha 30 Gr",
      price: "€55,00",
      unitPrice: "€1.833,33/Kg",
      // Gambar 454×663 di kotak 336×378, digeser (-59, -164.19)
      photo: {
        src: "/images/card-tin.jpg",
        alt: "HOTTO Ceremonial Grade matcha tin on a marble ledge under a blue sky",
        crop: { width: 135.12, height: 175.4, left: -17.56, top: -43.44 },
      },
      href: "#products",
    },
    {
      grade: "Premium Grade",
      size: "Matcha 100 Gr",
      price: "€49,00",
      unitPrice: "€490,00/Kg",
      // Gambar 403×589 di kotak 336×378, digeser (-34, -105.19)
      photo: {
        src: "/images/card-pouch.jpg",
        alt: "HOTTO Premium Grade matcha pouch on a marble ledge under a blue sky",
        crop: { width: 119.94, height: 155.82, left: -10.12, top: -27.83 },
      },
      href: "#products",
    },
  ] satisfies FeatureCard[],
};
