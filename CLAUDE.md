# HOTTO Matcha Landing — panduan project

Implementasi kode dari desain Figma **Hero Section - Product**.

- Figma file key: `KiF53OyhdsDOvxvC3LEMkv`
- Frame utama: `4:108` (Hero Section - Product, 1440×1615)

## Stack
- Next.js 16 (App Router) + TypeScript, Tailwind CSS v4 (token di `src/app/globals.css` lewat `@theme`).
- Font lokal di `src/fonts` lewat `next/font/local` (preload + fallback Arial yang disesuaikan). Fira Code tidak di-preload.
- Animasi murni CSS (keyframes + IntersectionObserver), tanpa library animasi.
- Aset dari Figma ada di `public/images` (foto, kemasan, logo) dan `public/icons` (SVG).

## Struktur
```
src/
  app/            layout, page, globals.css (token + semua keyframes)
  components/
    hero/         Hero, SiteHeader, HeroPackages, ScrollDownButton
    products/     OurProducts (judul, carousel), ProductCard
    ui/           CroppedImage (crop gambar ala Figma), useInView
  data/products.ts  data produk + crop kemasan
```

## Section
| Section | Node | Isi |
|---|---|---|
| Hero | `4:109` (1440×978) | banner promo, navbar, foto langit + produk + rumput (3 layer), headline, CTA, tombol scroll down |
| Our Products | `4:166` (1440×637) | judul, 3 produk dengan garis pemisah, panah carousel |

## Token desain (dari Figma)
- Font: **Inter Tight** (Regular/Medium) untuk semua teks; **Fira Code** hanya untuk banner promo.
- Warna:
  - teks `#0A0A0A`, latar halaman `#F6F6F6`
  - tombol gelap `#262626`
  - lime aksen `#E0F490`, lime gradasi judul `#ECF69B`, hijau tua `#1E4F38`
  - banner `#D5F3FF` / `#A31E5E`
  - abu input `#EEE`, abu tombol carousel `#E7E7DF`, garis `#D9D9D9`
- Radius: kapsul penuh (rounded-full) hampir di semua elemen.
- Judul hero 80px leading 1, gradasi white → `#ECF69B`; judul section 70px tracking −1.4px.

## Catatan desain
- Layer `image 90` (gradasi ungu 1401px) tertutup foto — abaikan.
- Ukuran pecahan di Our Products (18.793 / 13.155 / gap 46.983) dibulatkan ke 19 / 13 / 47.
- Gambar produk di Our Products = aset yang sama dengan hero (pouch, kaleng, sachet).
- Logo HOTTO berupa PNG di Figma.
- Desain hanya desktop 1440px; layout tablet & mobile dirancang sendiri (teks hero di atas produk, baris produk jadi carousel geser).

## Interaktif
Tutup banner, search, keranjang, akun, CTA Shop Now / Explore Flavors, scroll down → Our Products, carousel prev/next.

## Motion
**Hero (sekali saat load)**
| Waktu | Yang terjadi |
|---|---|
| sejak awal | loop: langit bergeser pelan (`.anim-sky`), rumput bergoyang (`.anim-grass`) |
| 0,15–0,9 s | headline per baris naik dari balik mask, baris 2 +120 ms |
| 0,35–1,4 s | kemasan jatuh: pouch (mantap) → kaleng (1 pantulan, rotasi) → foil (melayang, berhenti diagonal) |
| 0,85–1,45 s | deskripsi & tombol fade; drop-shadow kemasan menguat saat mendarat |

**Our Products (saat di-scroll)**: judul naik dari mask, garis tumbuh dari kiri; card Premium → Ceremonial → Culinary
muncul berurutan (jeda 100 ms, naik 20 px; mobile 10 px tanpa jeda, per card). Hover desktop: gambar naik 6 px.

**Parallax saat scroll** (CSS scroll-driven, `.px-*` + `view-timeline: --hero`): langit paling lambat, teks naik & memudar,
kemasan naik, rumput paling cepat. Browser tanpa dukungan `animation-timeline` tampil statis.

Loop langit & rumput dijeda saat hero keluar layar (`HeroMotionGate` → `data-offscreen`).

Semua animasi dimatikan saat `prefers-reduced-motion: reduce`.

## Performa (jaga angka ini)
- Gambar dilayani AVIF → WebP (`next.config.ts`). Langit `fetchPriority="high"` (elemen LCP), rumput `fetchPriority="low"`.
- Baris headline & pil "Special Order" `whitespace-nowrap`: font fallback lebih lebar dari Inter Tight dan
  bikin teks terbungkus → layout shift. Jangan dihapus.
- Ukuran terakhir (lokal, mobile 1,6 Mbps + CPU 4×): LCP ±1,7 dtk, CLS ±0,014, halaman ±440 KB.

Catatan teknis: kelas animasi di `globals.css` berada di luar `@layer`, jadi utility Tailwind seperti
`[animation-delay:…]` kalah. Atur delay lewat `style` inline atau kelas CSS tersendiri.
