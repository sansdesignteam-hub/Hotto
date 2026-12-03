# HOTTO Matcha Landing — panduan project

Implementasi kode dari desain Figma **Hero Section - Product**.

- Figma file key: `KiF53OyhdsDOvxvC3LEMkv`
- Frame utama: `4:108` (Hero Section - Product, 1440×1615)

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
