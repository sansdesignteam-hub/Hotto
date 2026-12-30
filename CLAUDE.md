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
    feature/      Feature, FeatureCard, Sticker, DraggableCard
    wellness/     Wellness (judul, foto besar + stiker, bento), QuoteFill
    footer/       Footer (kolom tautan, sosial, wordmark HOTTO per huruf)
    ui/           CroppedImage, Toaster, CustomCursor, (crop gambar ala Figma), useInView, InView, RiseReveal
  data/products.ts  data produk + crop kemasan
  data/feature.ts   teks, harga & foto kartu section Feature
  data/wellness.ts  teks, foto & testimoni section Wellness
  data/footer.ts    tautan, sosial, batas huruf wordmark footer
```

## Section
| Section | Node | Isi |
|---|---|---|
| Hero | `4:109` (1440×978) | banner promo, navbar, foto langit + produk + rumput (3 layer), headline, CTA, tombol scroll down |
| Our Products | `4:166` (1440×637) | judul, 3 produk dengan garis pemisah, panah carousel |
| Wellness | `20:101` (1440×2156) | judul hijau di latar mint, foto besar wanita minum matcha + stiker starburst "Yummy!", bento: kartu wellness (daun teh), kartu lifestyle (latte + 3 pil manfaat), kartu testimoni |
| Feature | `16:55` (1440×1039) | label + judul + deskripsi, 2 stiker (Pure Harmony / Calm Essence), foto latar whisk matcha (dibalik horizontal, pudar putih di atas), 2 kartu produk mengambang dengan harga & tombol Detail Product |
| Footer | `24:206` (1440×499) | latar `pine` #06330C, 5 kolom (tautan, alamat, email — nomor telepon dihapus), ikon sosial, Privacy / © Hotto 2026 / Terms, wordmark "HOTTO" 8% di belakang |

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
- Favicon = logo mark "H" (+ manifest `src/app/manifest.ts`, `public/icon-192.png`/`icon-512.png` lime di hijau tua; perbandingan
  tab terang/gelap di project files `hotto/favicon-check.png`) = (vektor hasil trace huruf H dari `logo.png`, latar transparan): `src/app/icon.svg` (hijau tua,
  lime di mode gelap), `favicon.ico` (16/32/48/64, transparan), `apple-icon.png` 180 di latar putih. Ganti dengan SVG logo mark
  resmi bila ada (Figma tidak bisa diakses).
- Desain hanya desktop 1440px; layout tablet & mobile dirancang sendiri (teks hero di atas produk).

## Interaktif
Tutup banner, search, keranjang, akun, CTA Shop Now / Explore Flavors, scroll down → Our Products, carousel prev/next.
Navbar: Shopping → `#products`, About → `#feature`, Stories → `#wellness`, logo → `#top`. Search (form, Enter) dan
panel search mobile menggulir ke Our Products. "Add to cart" menambah keranjang klien (`src/lib/cart.ts`) → badge lime
di ikon keranjang + label "Added ✓". Keranjang → toast (`components/ui/Toaster.tsx`).
**Tidak boleh ada `href="#"` dan tidak boleh pop-up modal** (standar SB G1). Tujuan yang belum ada (tautan footer,
Privacy, Terms, tombol Account) → email bisnis dengan subjek "HOTTO — <tombol>" lewat `enquiry()` di `src/lib/enquiry.ts`.
Menu mobile: tombol hamburger (< md) → panel tautan meluncur turun; mengunci scroll, tutup dengan Esc / klik di luar /
klik tautan, fokus kembali ke tombol. Panel search mobile juga tutup dengan Esc. Focus ring keyboard: hijau tua di latar
terang, lime di header/hero/footer.
**Blok kredit SB (wajib, G1)** di footer: baris bawah tengah `©HOTTO x SANS BROTHERS` (menggantikan "All right reserved ©
Hotto 2026"), "A concept project by **Sans Brothers**." (link sansbrothers.com), "HOTTO is a concept project and is not for
sale. Product images are AI-generated or edited.", kolom 5 "Business enquiry" → hello@sansbrothers.com, label "Follow
Sans Brothers" + ikon Dribbble, Behance, Instagram, LinkedIn, Contra (urutan wajib, tab baru). Nomor telepon dilarang.
Semua tombol/tautan berbentuk tombol memakai kelas `.press` (transisi warna + mengecil 0,95 saat ditekan; mati saat
reduce-motion) plus animasi hover ikonnya sendiri. Tombol baru: beri `press`.

## Motion
**Tinggi hero** = tinggi layar (`lg:h-svh`, min 640px, maks 1000px). Kanvas kemasan (posisi dalam %) menempel di
bawah dan tingginya 69,7% hero (xl) / 56% (lg); rumput `top: calc(100% - min(23.9vw, 40%))`.

**Hero (sekali saat load)**
| Waktu | Yang terjadi |
|---|---|
| 0,15–1,4 s | headline per baris **"rise reveal"**: balok lime naik dari garis dasar, teks muncul di baliknya, balok terangkat & teks naik 0.18em; baris 2 +140 ms |
| 0,7–1,4 s | deskripsi & tombol fade |
| 1,05–3,05 s | kemasan turun lembut **setelah teks selesai** (agar tidak berebut fokus): pouch (mantap) → kaleng (1 pantulan pelan) → foil (melayang lebih lama) |
| setelah mendarat | kemasan melayang halus (`.float-*`) & ikut gerak mouse sesuai kedalaman (`.follow`, desktop) |
| interaksi | kemasan bisa **ditarik & digulingkan** dengan kursor (`useRollDrag`): rotasi = jarak / radius, dilepas → terlempar lalu kembali dengan pegas. Mouse/pen saja, sentuhan tetap untuk scroll |

Urutan lapisan hero: langit < teks < kemasan < rumput < tombol Scroll Down/header. Kemasan yang ditarik lewat di depan
teks tapi tetap di belakang rumput. Wadah kemasan `pointer-events: none`; hanya gambar (`.roll-target`) yang bisa diraih.

Background (langit & rumput) **diam** — tidak ada loop. Satu-satunya gerak latar adalah parallax saat scroll.

**Parallax saat scroll** (CSS scroll-driven, `.px-*` + `view-timeline: --hero`): langit paling lambat, teks naik & memudar,
kemasan naik, rumput paling cepat. Browser tanpa dukungan `animation-timeline` tampil statis.

**Our Products (saat di-scroll)**: judul dengan "rise reveal" balok hijau tua (`forest`), garis tumbuh dari kiri; card Premium → Ceremonial → Culinary
muncul berurutan (jeda 100 ms, naik 20 px; mobile 10 px tanpa jeda, per card). Hover desktop: gambar naik 6 px.

**Deretan produk (carousel tanpa ujung)**: produk dirender 3× (mulai di salinan tengah, `scrollLeft` dilompatkan ±1 set
saat keluar dari salinan tengah — tidak dilakukan saat ada card terbuka). Desktop bergulir sendiri 40 px/s, berhenti
saat kursor di atas deretan, 2 detik setelah wheel/panah, saat di luar layar, dan saat reduce-motion; layar sentuh
digeser manual dengan snap. Card **terbuka** saat hover (desktop) / fokus keyboard / tap (`data-open`): latar `page`,
gambar naik & membesar, panel aksi (Add to cart, View details, info ongkir) melebar 190 px. Di < md card tidak
melebar — panel aksi menggantikan deskripsi. CSS: `.product-track`, `.product-card`, `.card-*` di globals.css.
Harga, link detail & aksi keranjang masih placeholder (belum ada data).

**Feature (16:55)**: desktop memakai posisi bebas seperti Figma, dihitung dari tengah layar (kartu kiri
`50% − 653px`, kanan `50% − 661px` dari kanan). Di 1024–1279 kartu diturunkan agar tidak menabrak paragraf.
Mobile: judul → stiker → kartu digeser horizontal (snap) di atas foto. Gerak: label/judul (rise reveal balok hijau tua)
→ deskripsi → stiker "pop" memantul lalu **melayang berkeliling** (jalur organik ±14/22px + rotasi ±4.5°, 9 s & 11.5 s
berlawanan arah; hover: membesar) → kartu naik. **Kartu bisa ditarik** ke mana saja di dalam section dan tetap di
posisi baru (`DraggableCard`, desktop mouse/pen ≥ 1024px): mulai setelah geser > 4px (klik tombol tetap jalan, klik
setelah tarikan dibatalkan), miring mengikuti arah, dilepas → meluncur dengan inersia, tertahan lembut di tepi section;
kartu terakhir disentuh di depan. Kembali ke posisi awal bila layar mengecil ke layout mobile. Scroll: foto latar
bergeser ±3% & scale 1.07 (lebih lambat dari halaman). Foto latar HD dari Figma (2732×4096, dipertajam ringan): `feature-bg-wide.jpg` (potongan tengah 2732² untuk ≥ 1024px) dan `feature-bg-tall.jpg` (potret 1600 px untuk layar kecil) lewat `<picture>` + `getImageProps`. Ganti nama file bila isinya diganti — cache optimizer gambar memakai URL, kartu kiri ±40px & kanan ±110px (kedalaman, lg+). Hover kartu: terangkat
8px + bayangan, foto zoom 1.05, tombol terisi hitam dari bawah dan panah muncul. Font Helvetica Neue & Cascadia Code
di Figma diganti Inter Tight & Fira Code (konsisten dengan section lain). Harga per-kg kartu kiri ditulis
`€1.833,33/Kg` (di Figma `€1,833,33/Kg`, kemungkinan salah ketik); ukuran teks per-kg disamakan 16px.

**Wellness (20:101)**: judul rise reveal (balok hijau tua) → foto besar **melebar dari tengah** saat di-scroll
(clip-path inset 7% → 0) sambil zoom-out 1.18 → 1 (scroll-driven; kotak foto `overflow-clip`, bukan hidden, supaya
`view()` mengukur scroll halaman) → stiker "Yummy!" meletup, berputar pelan 24 s & mengambang (hover: berputar cepat)
→ kartu bento naik berurutan (0/120/240 ms) → 3 pil manfaat meluncur dari kanan → kutipan testimoni **menghitam
kata demi kata saat kutipan terlihat** (`QuoteFill`, IntersectionObserver ≥ 60%; transisi warna 500 ms, jeda 55 ms/kata),
hasil akhir **hitam penuh**; keluar layar → kembali abu & diputar lagi; reduce-motion langsung hitam. Hover kartu: foto zoom 1.05. **Testimoni = slider** (`TestimonialSlider`): geser jari / tarik mouse
(ambang 18% atau lemparan cepat; vertikal tetap scroll halaman via `touch-action: pan-y`), klik garis indikator,
panah keyboard; ganti otomatis 7 s dengan garis aktif terisi, berhenti saat hover/geser/di luar layar/reduce-motion.
Setiap slide punya QuoteFill sendiri: slide yang masuk ikut diputar abu → hitam (viewport `overflow-clip` memotong IO). Grid bento wajib `grid-cols-1` di mobile (kolom `minmax(0,1fr)`),
kalau tidak track slider melebarkan halaman. Untuk sementara ke-4 slide memakai testimoni Sarah Chen yang sama
(permintaan user); ganti/tambah di `data/wellness.ts` bila ada testimoni asli (tanpa foto → avatar inisial). Foto lapis bawah kartu
latte di Figma (kaleng minuman merek lain, tertutup penuh) sengaja tidak dipakai.

**Latar judul Our Products** (`TitleBackdrop`): default tanpa latar. Eksplorasi lewat URL `?bg=marquee`
(teks raksasa bergaris) atau `?bg=powder` (butiran matcha melayang).

Efek teks = `components/ui/RiseReveal.tsx` (konsep balok seperti video referensi, tapi gerak vertikal & satu balok); gradasi headline mengalir kiri → kanan (white ↔ `#ECF69B`, 18 s per putaran; gradasi 2× lebar digeser lewat `background-position` dari JS ±7×/detik di `HeroMotionGate` — **jangan** dijadikan animasi CSS per frame: dulu memakan ±37% CPU mobile saat hero diam, sekarang ±8%; berhenti saat hero di luar layar & reduce-motion). Balok rise reveal memakai translate+scale (tanpa `transform-origin` di keyframe) agar tetap di compositor. Kemasan tanpa drop-shadow.

**Kursor kustom** (`components/ui/CustomCursor.tsx`, dipasang di `app/layout.tsx`; kursor sistem tetap tampil):
titik hijau tua yang mengikuti dengan jeda & memanjang ke arah gerak → cincin (`mix-blend-mode: difference`) di atas
link/tombol → lingkaran lime di atas elemen ber-`data-cursor`. Isi atribut = label (`"Roll"` kemasan hero, `"Drag"`
kartu Feature & testimoni), kosong = lingkaran lime kecil tanpa label (foto produk & Wellness). Hilang di input teks,
mati di layar sentuh & reduce-motion. Gambar baru yang interaktif: cukup beri `data-cursor`.

**Footer** (animasi teks saja): saat footer terlihat, tiap baris teks naik dari balik masker (`.ft-mask`/`.ft-text`,
jeda per kolom 70 ms + per baris 55 ms); wordmark HOTTO (PNG dari Figma) dipotong per huruf dengan `clip-path`
(batas di `data/footer.ts`) dan naik bergantian; tautan "berguling" saat hover (salinan lime masuk dari bawah).
Tautan footer tanpa halaman membuka email bisnis (subjek berisi nama tombol); email `hello@sansbrothers.com`.

Loop (float kemasan, latar judul) dijeda saat tidak terlihat. Semua animasi mati saat
`prefers-reduced-motion: reduce`.

Catatan teknis: kelas animasi di `globals.css` berada di luar `@layer`, jadi utility Tailwind seperti
`[animation-delay:…]` kalah. Atur delay lewat `style` inline atau kelas CSS tersendiri. Utility `translate-*`
Tailwind v4 memakai properti `translate`, jadi aman digabung dengan animasi `transform`.

## Performa (jaga angka ini)
- Gambar dilayani AVIF → WebP (`next.config.ts`). Langit `fetchPriority="high"` (elemen LCP), rumput `fetchPriority="low"`.
- Baris headline & pil "Special Order" `whitespace-nowrap`: font fallback lebih lebar dari Inter Tight dan
  bikin teks terbungkus → layout shift. Jangan dihapus.
- Ukuran terakhir (lokal, mobile 1,6 Mbps + CPU 4×): LCP ±1,7 dtk, CLS ±0,014, halaman ±440 KB.
- Lighthouse lokal 21 Des 2026: mobile 92–96 (LCP 2,8–3,3 dtk simulasi, TBT ≤ 80 ms, CLS 0), desktop 100; A11y/BP/SEO 100.
  Scroll seluruh halaman 60 fps (CPU 4×). Lighthouse lokal di container ini berisik — ulangi 3× dan pakai median.

Catatan teknis: kelas animasi di `globals.css` berada di luar `@layer`, jadi utility Tailwind seperti
`[animation-delay:…]` kalah. Atur delay lewat `style` inline atau kelas CSS tersendiri.
