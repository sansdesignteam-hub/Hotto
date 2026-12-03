import Image from "next/image";
import type { Crop } from "@/data/products";

type Props = {
  src: string;
  alt: string;
  crop: Crop;
  sizes: string;
  eager?: boolean;
  className?: string;
};

/** Menampilkan bagian gambar sesuai crop Figma, mengisi penuh elemen induk. */
export function CroppedImage({ src, alt, crop, sizes, eager, className = "" }: Props) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute"
        style={{
          width: `${crop.width}%`,
          height: `${crop.height}%`,
          left: `${crop.left}%`,
          top: `${crop.top}%`,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="pointer-events-none select-none object-cover"
          draggable={false}
        />
      </div>
    </div>
  );
}
