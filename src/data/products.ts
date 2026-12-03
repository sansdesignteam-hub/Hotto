/**
 * Crop gambar kemasan persis seperti di Figma: gambar sumber (1000×1460) diperbesar
 * dan digeser di dalam kotaknya. Nilai dalam persen terhadap kotak.
 */
export type Crop = { width: number; height: number; left: number; top: number };

export type PackageKey = "pouch" | "tin" | "foil";

export const packages: Record<PackageKey, { src: string; alt: string; crop: Crop }> = {
  pouch: {
    src: "/images/pouch.png",
    alt: "HOTTO Premium Grade matcha pouch",
    crop: { width: 242.17, height: 234.32, left: -67.96, top: -65.98 },
  },
  tin: {
    src: "/images/tin.png",
    alt: "HOTTO Ceremonial Grade matcha tin",
    crop: { width: 292.89, height: 386.43, left: -92.39, top: -169.82 },
  },
  foil: {
    src: "/images/foil.png",
    alt: "HOTTO Culinary Grade matcha foil pack",
    crop: { width: 145.01, height: 624.49, left: -21.65, top: -305.52 },
  },
};

export type Product = {
  grade: string;
  size: string;
  description: string;
  image: PackageKey;
};

export const products: Product[] = [
  {
    grade: "Premium Grade",
    size: "Matcha 100 Gr",
    description: "Smooth and balanced flavor, perfect for daily enjoyment and lattes.",
    image: "pouch",
  },
  {
    grade: "Ceremonial Grade",
    size: "Matcha 30 Gr",
    description: "Vibrant, naturally sweet matcha crafted for a pure traditional experience.",
    image: "tin",
  },
  {
    grade: "Culinary Grade",
    size: "Matcha 1 Kg",
    description: "Bold flavor and rich color, ideal for baking, desserts, and beverages.",
    image: "foil",
  },
];
