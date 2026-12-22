# Landing Page Konsultan Pembicara

Landing page berbahasa Indonesia untuk konsultan pembicara dan leadership coach. Halaman memakai arah **Contemporary Professional Editorial** dari `docs/DESIGN.md`: dominasi biru, headline Oswald, body Inter, grid asimetris, dan satu jalur konversi menuju konsultasi (`#kontak`).

Nama, kontak, dan metode sudah diisi. Foto masih ilustrasi stok, sedangkan pengalaman, kredensial, testimoni, dan logo klien masih berupa placeholder bertanda kurung siku. Ganti sisa placeholder dengan data nyata sebelum halaman dipublikasikan.

## Struktur halaman

1. **SiteHeader**: navigasi sticky, brand placeholder, menu mobile yang bisa ditutup dengan Escape.
2. **Hero**: pesan dari masalah ke solusi, CTA "Jadwalkan Konsultasi", tautan pendekatan, dan foto ilustrasi di kanan.
3. **Audience** (`#layanan`): tiga kebutuhan komunikasi utama.
4. **Approach** (`#pendekatan`): tahapan Understand, Develop, Apply.
5. **About** (`#tentang`): panel placeholder foto profesional, biografi, filosofi, dan informasi kredensial.
6. **SocialProof** (`#bukti`): foto ilustrasi workshop dan placeholder testimonial serta logo klien.
7. **FinalCTA** (`#kontak`): formulir konsultasi dengan validasi dan status demo yang jujur.
8. **SiteFooter**: brand, navigasi, placeholder kontak dan sosial, serta tautan kembali ke atas.

Spesifikasi kerja per section ada di `docs/REVISI-SPEC.md`. Aturan desain utama ada di `docs/DESIGN.md` dan kebutuhan produk ada di `docs/PRD.md`.

## Token desain

- Warna utama: `#425E82`, `#263E59`, `#EAF1F8`, dan aksen `#7399BE`.
- Latar: `#FFFFFF` dan `#F5F7FA`. Teks: `#172536` dan `#64748B`.
- Font: Oswald untuk headline, Inter untuk body dan antarmuka. Dimuat dari Google Fonts di `index.html`.
- Radius 6, 8, dan 12px. Lebar konten maksimum 1200px. Spacing utama mengikuti skala 8px.
- Semua token ada di `src/styles/tokens.css`; utilitas dasar dan aturan aksesibilitas ada di `src/styles/global.css`.

## Aset gambar

- `src/assets/images/hero-speaker.jpg`: foto ilustrasi Pexels (Jitte Davidson), bukan foto pemilik halaman.
- `src/assets/images/workshop.jpg`: foto ilustrasi Pexels (Pavel Danilyuk), bukan dokumentasi klien.
- Detail sumber dan lisensi ada di `src/assets/images/README.md`. Ganti dengan foto asli berlisensi sebelum tayang.

## Menjalankan

```sh
npm run dev
npm run test:run
npm run build
npm run lint
```

## Formulir konsultasi

Form memvalidasi nama, email, dan format nomor WhatsApp (bila diisi) di sisi klien. Form ini **belum mengirim atau menyimpan data**. Pengiriman yang valid hanya menampilkan pesan bahwa data belum dikirim dan integrasi backend belum aktif.

Sebelum menerima calon klien, hubungkan handler submit di `src/components/FinalCTA/FinalCTA.tsx` ke endpoint berotorisasi (email, CRM, atau layanan formulir), lalu ganti placeholder kontak dan tautan sosial di footer. Gunakan HTTPS, validasi server, perlindungan spam, dan kebijakan retensi data.

## Bukti sosial

Halaman tidak menampilkan testimoni, logo klien, atau statistik karena belum ada data nyata. Semua bagian bukti sosial ditandai sebagai placeholder.
