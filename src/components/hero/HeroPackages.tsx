import { CroppedImage } from "@/components/ui/CroppedImage";
import { packages } from "@/data/products";

/**
 * Komposisi tiga kemasan di hero. Koordinat memakai kanvas Figma 715×682 (node 4:112),
 * lalu diskalakan per breakpoint. Urutan DOM = urutan tumpukan: kaleng → pouch → foil.
 *
 * Tiap kemasan punya dua lapis: lapis luar = gerak jatuh (translate),
 * lapis dalam = rotasi (kaleng & foil). Bayangan (drop-shadow) menguat saat kemasan mendarat.
 */
export function HeroPackages() {
  const sizes = "(min-width: 1280px) 900px, 60vw";

  return (
    <div className="absolute left-0 top-0 h-[682px] w-[715px] origin-top-left scale-[0.5] sm:scale-[0.68] lg:scale-[0.78] xl:scale-100">

      {/* Kaleng */}
      <div className="drop-tin absolute left-[473px] top-[216px] flex h-[287.9px] w-[271.6px] items-center justify-center">
        <div className="tilt-tin relative h-[239.8px] w-[216.7px]">
          <CroppedImage {...packages.tin} sizes={sizes} eager className="land-shadow land-tin" />
        </div>
      </div>

      {/* Pouch — fokus utama */}
      <div className="drop-pouch absolute left-[203px] top-[-4px] h-[529px] w-[350px]">
        <CroppedImage {...packages.pouch} sizes={sizes} eager className="land-shadow land-pouch" />
      </div>

      {/* Foil — berhenti diagonal di depan pouch */}
      <div className="drop-foil absolute left-0 top-[365px] flex h-[214px] w-[405.6px] items-center justify-center">
        <div className="tilt-foil relative h-[130.9px] w-[386.1px]">
          <CroppedImage {...packages.foil} sizes={sizes} eager className="land-shadow land-foil" />
        </div>
      </div>
    </div>
  );
}
