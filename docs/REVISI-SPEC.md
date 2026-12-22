# Revisi Landing Page: Spesifikasi Arsitektur dan Section

Dokumen ini adalah kontrak kerja untuk revisi desain. Sumber aturan utama tetap `docs/DESIGN.md` dan `docs/PRD.md`.

## 1. Tujuan dan definition of done

Tujuan: landing page konsultan pembicara berbahasa Indonesia yang profesional, editorial, dominan biru, jujur soal placeholder, dan mengarahkan pengunjung ke satu jalur konsultasi (`#kontak`).

Selesai bila:

- Semua section di bawah ada, memakai sistem token yang sama, dan tersusun di `LandingPage`.
- Semua CTA utama (header, hero, section pendukung bila ada, footer) mengarah ke `#kontak` yang ada di DOM.
- Form menolak nama kosong dan email tidak valid, lalu pengiriman valid menampilkan pesan demo bahwa data belum dikirim.
- Tidak ada klaim, nama, foto, logo, testimoni, angka, atau kredensial yang dikarang. Placeholder memakai kurung siku.
- Tidak ada em dash di copy produk.
- `npm run test:run`, `npm run build`, dan `npm run lint` lulus.
- Screenshot 375px, 768px, 1280px tidak menunjukkan overflow horizontal, teks terpotong, atau kontras buruk.

## 2. Fondasi yang sudah disiapkan di main

Jangan mengubah file fondasi berikut dari worktree section:

- `src/styles/tokens.css`: seluruh token warna, font, spacing, radius, shadow, transisi.
- `src/styles/global.css`: reset, tipografi dasar, `.container`, `.eyebrow`, `.section-title`, `.section-lead`, `.on-dark`, `.visually-hidden`, `.skip-link`, aturan fokus, dan `prefers-reduced-motion`.
- `src/components/ui/Button.tsx`: `ButtonLink` dan `Button` dengan varian `primary`, `secondary`, `onDark`, `outlineOnDark`, `ghost`, prop `withArrow`, `fullWidth`.
- `src/LandingPage.tsx` dan `src/LandingPage.module.css`: komposisi dan urutan section.
- `index.html`, `public/favicon.svg`, `src/assets/images/*`: font, metadata, gambar ilustrasi.

### Token warna

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--color-primary` | `#425E82` | aksen utama, tombol, eyebrow di latar terang |
| `--color-primary-hover` | `#344D6C` | hover tombol biru |
| `--color-primary-dark` | `#263E59` | latar section gelap dan footer |
| `--color-primary-deep` | `#1B2E43` | latar paling gelap bila perlu |
| `--color-primary-light` | `#EAF1F8` | latar section biru muda |
| `--color-accent` | `#7399BE` | garis, dekorasi, aksen |
| `--color-bg` | `#FFFFFF` | latar utama |
| `--color-surface` | `#F5F7FA` | latar alternatif |
| `--color-text` | `#172536` | headline dan teks utama |
| `--color-text-muted` | `#64748B` | body sekunder |
| `--color-border` | `#DCE3EA` | garis dan border input |
| `--color-on-dark` | `#FFFFFF` | teks di latar gelap |
| `--color-on-dark-muted` | `#C9D6E4` | body di latar gelap |
| `--color-danger`, `--color-danger-bg` | `#B42318`, `#FEF3F2` | error form |
| `--color-success`, `--color-success-bg` | `#1F6B4A`, `#ECFDF3` | info demo sukses di form |

Di dalam section gelap, tambahkan `className="on-dark"` pada elemen section atau tetapkan `--color-focus: #ffffff` di module CSS section agar focus ring terlihat. Jangan memakai `--color-accent` sebagai warna teks kecil di atas `--color-primary-dark` karena kontrasnya di bawah AA.

### Tipografi

- Display: `var(--font-display)` (Oswald), weight 600 atau 700, uppercase hanya untuk label kecil, bukan headline panjang.
- Body: `var(--font-body)` (Inter).
- Hero h1: `clamp(2.5rem, 5.4vw, 4.75rem)`, line-height 0.98-1.02, weight 600, maksimal sekitar 12 kata per baris.
- Section title: gunakan `.section-title` (clamp 32-48px).
- Eyebrow: gunakan `.eyebrow` (12px, uppercase, tracking 0.16em, garis 32px).
- Body: 16-18px, line-height 1.65-1.75.
- Caption: 13-14px.
- Jangan memakai font lain. Jangan memakai italic palsu pada Oswald.

### Layout dan ritme

- Konten memakai `.container` (maksimum 1200px + gutter).
- Section memakai `padding-block: var(--section-space)`.
- Spacing utama kelipatan 8px: 8, 16, 24, 32, 48, 64, 96.
- Radius hanya `--radius-sm` (6px), `--radius-md` (8px), `--radius-lg` (12px). Tidak ada kartu bulat besar atau pil dekoratif.
- Shadow memakai `--shadow-sm` atau `--shadow-md` secara hemat.
- Breakpoint: mobile `max-width: 767px`, tablet `768-1023px`, desktop `min-width: 1024px`. Selalu uji juga 320px dan 375px.
- Tidak boleh ada overflow horizontal. Gunakan `min-width: 0` pada grid/flex child, `overflow-wrap: anywhere` hanya bila perlu.
- Transisi 200-500ms, hormati `prefers-reduced-motion` (global sudah menangani, jangan bikin animasi looping).
- Tombol dan tautan minimal 44px hit area.

### Gaya visual

Contemporary Professional Editorial: headline Oswald tegas, grid asimetris, garis tipis, nomor section besar, banyak ruang putih, biru sebagai identitas. Hindari kesan template SaaS: jangan pakai badge pil berlebihan, gradient ungu, blob dekoratif, atau kartu bertumpuk tanpa alasan. Gunakan Lucide icons dari `lucide-react` secara hemat (ukuran 20-24px, `aria-hidden="true"` untuk ikon dekoratif).

### Aturan copy

- Bahasa Indonesia natural, profesional, mudah didekati. Sapa dengan "Anda".
- Tanpa em dash (` `). Gunakan titik, koma, titik dua, atau tanda hubung biasa.
- Jangan mengarang nama, foto, testimoni, logo, statistik, sertifikasi, penghasilan, atau pencapaian.
- Placeholder wajib memakai kurung siku, misalnya `[NAMA PROFESIONAL]`, `[BIOGRAFI]`, `[PENGALAMAN]`, `[PLACEHOLDER: TESTIMONIAL KLIEN]`.
- Foto stok harus disebut sebagai foto ilustrasi, bukan foto atau dokumentasi milik profesional.
- Tidak ada janji hasil berlebihan ("dijamin", "pasti", "terbaik"). Fokus pada manfaat yang masuk akal dari proses coaching.

## 3. Peta section dan kepemilikan file

| Section | Komponen | ID | Latar | File yang boleh diubah agen |
| --- | --- | --- | --- | --- |
| 1 Navigasi | `SiteHeader` | - | transparan di atas hero, putih saat scroll | `src/components/SiteHeader/*` |
| 2 Hero | `Hero` | - | `--color-surface` | `src/components/Hero/*` |
| 3 Problem/Audience | `Audience` | `layanan` | `--color-bg` | `src/components/Audience/*` |
| 4 Approach | `Approach` | `pendekatan` | `--color-primary-light` | `src/components/Approach/*` |
| 5 About | `About` | `tentang` | `--color-bg` | `src/components/About/*` |
| 6 Social Proof | `SocialProof` | `bukti` | `--color-surface` | `src/components/SocialProof/*` |
| 7 Consultation CTA/Form | `FinalCTA` | `kontak` | `--color-primary-dark` | `src/components/FinalCTA/*` |
| 8 Footer | `SiteFooter` | - | `--color-primary-dark` | `src/components/SiteFooter/*` |

Setiap agen hanya boleh mengubah file di folder komponennya sendiri (termasuk menambah `index.ts` dan test). Jangan mengubah `LandingPage.tsx`, `LandingPage.module.css`, `LandingPage.test.tsx`, token, global CSS, UI Button, package.json, atau worktree section lain.

`LandingPage.tsx` merender:

```tsx
<a className="skip-link" href="#konten">Lewati ke konten utama</a>
<SiteHeader />
<main id="konten" tabIndex={-1}>
  <Hero />
  <Audience />
  <Approach />
  <About />
  <SocialProof />
  <FinalCTA />
</main>
<SiteFooter />
```

Agen wajib mempertahankan named export komponen (`export function Hero()` dan seterusnya) dan file `index.ts` yang mengekspor ulang komponen.

## 4. Kontrak per section

### Section 1: SiteHeader

- Sticky di atas, tinggi 80px desktop, 72px mobile. Awal: latar `rgba(245, 247, 250, 0.92)` atau transparan yang menyatu dengan hero; setelah `window.scrollY > 12`: latar putih, border bawah, shadow halus. Pakai `useEffect` + listener scroll pasif, bersihkan listener.
- Brand di kiri: tautan ke `#awal` (elemen root halaman) berisi monogram kotak biru 40px (huruf/ikon Lucide `MessageSquareQuote` atau inisial `NP`) dan teks `[NAMA PROFESIONAL]` dengan sublabel kecil `SPEAKER & LEADERSHIP COACH`. Bungkus teks panjang agar tidak overflow di mobile.
- Navigasi kanan desktop (`>= 1024px`): `Tentang` -> `#tentang`, `Layanan` -> `#layanan`, `Pendekatan` -> `#pendekatan`, lalu `ButtonLink` "Konsultasi" -> `#kontak`.
- Mobile/tablet (`< 1024px`): tombol menu ikon Lucide (`Menu`/`X`) 44x44px, `aria-expanded`, `aria-controls`, label aksesibel "Buka menu navigasi" / "Tutup menu navigasi". Panel menu turun di bawah header dengan tautan 48px dan tombol CTA lebar penuh. Tutup saat tautan diklik dan saat tombol `Escape` ditekan. Kembalikan fokus ke tombol menu saat Escape.
- Tautan aktif/hover: warna biru, garis bawah tipis. Fokus terlihat.
- Test: brand dan 3 tautan nav ada; klik tombol menu menampilkan tautan mobile; `aria-expanded` berubah; CTA mengarah ke `#kontak`.

### Section 2: Hero

- Latar `--color-surface` dengan dekorasi lingkaran konsentris biru muda (CSS radial/repeating rings atau SVG) di belakang area foto dan sedikit di kiri atas. Dekorasi tidak boleh mengganggu keterbacaan.
- Grid 2 kolom desktop: kiri copy (sekitar 1.05fr), kanan foto (sekitar 0.85fr). Di tablet/mobile menjadi 1 kolom; copy dulu, foto setelahnya. Padding atas memperhitungkan header sticky (sekitar 56-72px desktop, 40px mobile), padding bawah `var(--section-space)`.
- Kiri:
  - Eyebrow: `SPEAKING & LEADERSHIP COACHING`.
  - H1 problem ke solusi: `Sudah kompeten.` lalu baris kedua `Saatnya dipercaya saat berbicara.` dengan frasa `dipercaya saat berbicara` diberi warna `--color-primary` (bukan italic palsu). Boleh memecah baris dengan `<span>` blok. Jangan ubah makna.
  - Paragraf: "Pendampingan komunikasi untuk pemimpin, profesional, dan calon pembicara yang ingin menyampaikan gagasan dengan jelas, membangun kepercayaan, dan meninggalkan kesan."
  - Dua aksi: `ButtonLink` utama "Jadwalkan Konsultasi" ke `#kontak` dengan `withArrow`; tautan sekunder bergaya teks/outline "Lihat pendekatan" ke `#pendekatan`.
  - Baris info kecil di bawah aksi: `Konsultasi 1:1` / `Public speaking` / `Leadership` / `Business communication` dipisah garis vertikal atau titik tengah, boleh wrap.
- Kanan: `<figure>` berisi `<img src={heroSpeaker} alt="Ilustrasi pembicara profesional sedang berbicara di depan mikrofon" width={1000} height={1250} fetchPriority="high" decoding="async" />` dalam bingkai rasio 4:5, radius `--radius-lg`, object-fit cover, object-position kira-kira `center 28%`. Tambahkan aksen bingkai tipis offset biru di belakang foto. Jangan menaruh nama atau kutipan palsu di atas foto.
- `figcaption` kecil di bawah foto: "Foto ilustrasi stok (Pexels/Jitte Davidson), bukan foto [NAMA PROFESIONAL]." Jangan hapus pengungkapan ini.
- Animasi masuk halus (fade/rise 400-500ms) boleh, tanpa loop, dan hanya jika otomatis netral saat reduced motion.
- Test: h1 memuat "Sudah kompeten" dan "dipercaya"; CTA utama href `#kontak`; tautan pendekatan href `#pendekatan`; caption foto ilustrasi ada; img memiliki alt.

### Section 3: Audience (`id="layanan"`)

- Eyebrow: `Kebutuhan Anda`.
- H2: `Komunikasi yang Baik Bukan Sekadar Berbicara.` (gunakan `.section-title`, boleh beri aksen biru pada "Bukan Sekadar Berbicara").
- Lead: "Tiga kebutuhan ini sering muncul saat keahlian sudah kuat, tetapi pesan belum tersampaikan dengan utuh."
- Tiga kartu sejajar di desktop, 1 kolom di mobile, masing-masing: nomor `01/02/03`, ikon Lucide, judul, deskripsi, dan satu baris "Yang ingin Anda capai:" atau "Fokus:".
  1. Ikon `Mic2`, judul `Public Speaking`, deskripsi "Membangun kepercayaan diri dan kemampuan menyampaikan gagasan di depan audiens." Fokus: "Tampil tenang, terstruktur, dan mudah diingat."
  2. Ikon `UsersRound`, judul `Leadership Influence`, deskripsi "Meningkatkan kemampuan memimpin, memengaruhi, dan membangun kepercayaan tim." Fokus: "Menyampaikan arah dan keputusan dengan jelas."
  3. Ikon `Handshake`, judul `Business Communication`, deskripsi "Menyampaikan ide, melakukan negosiasi, dan membangun hubungan profesional." Fokus: "Membuka percakapan sulit dan menjaga hubungan baik."
- Kartu putih, border 1px `--color-border`, radius `--radius-lg`, shadow hemat, padding 32px (24px mobile), garis aksen tipis di atas atau ikon dalam kotak `--color-primary-light`. Hover halus: border biru, translateY(-4px). Pastikan kartu tidak terlihat seperti template SaaS (tanpa pil, tanpa gradient).
- Layout editorial: heading di kiri atas, lead di kanan atas pada desktop (2 kolom), kartu di bawah. Mobile bertumpuk.
- Test: H2, tiga judul kartu, dan CTA teks (bila ada) benar.

### Section 4: Approach (`id="pendekatan"`)

- Latar `--color-primary-light`.
- Eyebrow: `Pendekatan`.
- H2: `Setiap Pemimpin Memiliki Tantangan Komunikasi yang Berbeda.`
- Lead: "Karena itu, coaching tidak dimulai dari modul yang sama untuk semua orang. Kita mulai dari kebutuhan Anda, lalu membangun latihan yang relevan."
- Layout 2 kolom desktop: kiri blok judul + paragraf + catatan + tautan/CTA "Diskusikan kebutuhan Anda" ke `#kontak` (ButtonLink variant primary); kanan daftar 3 tahap vertikal.
- Tiga tahap memakai nomor besar Oswald `01`, `02`, `03` (outline atau biru muda), judul Inggris + subjudul Indonesia, deskripsi:
  1. `Understand` / `Memahami`   "Memahami kebutuhan, tantangan, dan tujuan komunikasi individu." Detail: "Percakapan awal memetakan situasi nyata, audiens, dan hasil yang Anda inginkan."
  2. `Develop` / `Mengembangkan`   "Mengembangkan kemampuan komunikasi berdasarkan kebutuhan nyata." Detail: "Latihan dirancang sesuai peran, gaya bicara, dan tantangan yang sedang dihadapi."
  3. `Apply` / `Menerapkan`   "Menerapkan kemampuan melalui praktik dan evaluasi." Detail: "Anda mencoba, menerima umpan balik, lalu memperbaiki cara penyampaian sampai terasa alami."
- Setiap tahap dipisah garis 1px `rgba(38, 62, 89, 0.14)` dan memiliki visual nomor yang kuat. Bisa memakai ikon Lucide kecil (`Compass`, `Layers`, `RefreshCw`) sebagai pendukung, tidak wajib.
- Catatan kecil (wajib ada): "Tahapan ini adalah rancangan konten awal dan perlu dikonfirmasi dengan pemilik layanan."
- Test: H2, ketiga judul tahap, catatan konfirmasi, CTA href `#kontak`.

### Section 5: About (`id="tentang"`)

- Latar `--color-bg`.
- Layout 2 kolom desktop: kiri panel visual placeholder profesional (rasio 4:5, latar `--color-primary-dark`, lingkaran konsentris, monogram/ikon `Quote`, teks besar `[FOTO PROFESIONAL]`, subteks `Ganti dengan foto asli [NAMA PROFESIONAL]`; bukan foto orang). Jangan memakai foto stok di section ini karena akan terlihat seperti identitas profesional yang sebenarnya.
- Kanan:
  - Eyebrow: `Tentang [NAMA PROFESIONAL]`.
  - H2: `Bukan sekadar belajar bicara. Belajar memimpin percakapan.` (boleh aksen biru pada bagian kedua).
  - Paragraf placeholder: `[BIOGRAFI: Tulis 2-3 kalimat tentang latar belakang, keahlian, dan alasan Anda mendampingi pemimpin serta profesional.]`
  - Blok filosofi dengan garis kiri biru: "Komunikasi yang dipercaya lahir dari gagasan yang jernih, latihan yang terarah, dan keberanian untuk tampil apa adanya."
  - Daftar info 3 item dalam grid/baris dengan label kecil uppercase: `Pengalaman` -> `[PENGALAMAN]`; `Kredensial` -> `[SERTIFIKASI / PENDIDIKAN]`; `Fokus` -> `Public speaking, leadership influence, business communication`.
  - Tautan teks `Diskusikan kebutuhan Anda` -> `#kontak` dengan ikon `ArrowUpRight` atau `ArrowRight`.
- Jangan menambah gelar, jumlah tahun, atau klien.
- Test: H2, `[BIOGRAFI`, `[PENGALAMAN]`, `[FOTO PROFESIONAL]`, tautan `#kontak`.

### Section 6: SocialProof (`id="bukti"`)

- Latar `--color-surface`.
- Eyebrow: `Bukti & Kepercayaan`.
- H2: `Kepercayaan Tumbuh dari Bukti, Bukan Sekadar Klaim.`
- Lead jujur: "Bagian ini disiapkan untuk menampilkan pengalaman nyata bersama klien. Selama data belum tersedia, semua bukti ditandai sebagai placeholder."
- Layout desktop: grid 2 kolom (foto kiri sekitar 0.9fr, kartu testimonial kanan 1.1fr). Kiri: `<figure>` berisi `<img src={workshop} alt="Ilustrasi suasana workshop dan diskusi profesional" width={1000} height={667} loading="lazy" decoding="async" />` dalam bingkai radius `--radius-lg`, object-fit cover, rasio 4:3 atau 5:4, plus `figcaption`: "Foto ilustrasi stok (Pexels/Pavel Danilyuk). Bukan dokumentasi klien atau kegiatan [NAMA PROFESIONAL]."
- Kanan: kartu testimonial putih border tipis dengan ikon `Quote` besar berwarna biru muda, teks placeholder `[PLACEHOLDER: TESTIMONIAL KLIEN]` dalam Oswald ukuran 24-32px, lalu `[NAMA KLIEN]` dan `[JABATAN, PERUSAHAAN]`. Di bawahnya, blok "Klien yang telah bekerja sama" dengan tiga kotak putus-putus berlabel `[LOGO KLIEN 1]`, `[LOGO KLIEN 2]`, `[LOGO KLIEN 3]`. Jangan menampilkan angka statistik.
- Semua placeholder harus terbaca jelas, bukan disembunyikan. Boleh memakai `aria-label` yang menjelaskan bahwa ini placeholder.
- Mobile: satu kolom, kartu tidak overflow (gunakan `min-width: 0`, teks panjang `overflow-wrap: anywhere` bila perlu).
- Test: H2, `[PLACEHOLDER: TESTIMONIAL KLIEN]`, ketiga label logo, caption ilustrasi, img lazy.

### Section 7: FinalCTA (`id="kontak"`)

- Latar `--color-primary-dark` dengan dekorasi lingkaran konsentris tipis `rgba(255,255,255,0.06)` di kanan atas/bawah. Teks putih; tambahkan kelas `on-dark`.
- Layout desktop 2 kolom: kiri copy (0.9fr), kanan kartu form putih (1.1fr), gap 64px. Kiri:
  - Eyebrow `Mulai Percakapan` dengan warna `--color-primary-light`.
  - H2: `Mulai Bangun Pengaruh Melalui Komunikasi yang Lebih Baik.` (putih, `.section-title`).
  - Deskripsi: "Ceritakan tantangan komunikasi yang sedang Anda hadapi. Mari diskusikan bagaimana coaching dapat membantu."
  - Tiga poin proses dengan nomor kecil: `01` "Ceritakan situasi dan tujuan Anda." `02` "Kita petakan kebutuhan lewat percakapan awal." `03` "Anda mendapat gambaran langkah pendampingan yang relevan." Frasa "Anda mendapat gambaran" bukan janji hasil.
  - Kontak alternatif placeholder (bukan link): `[EMAIL KONTAK]` dan `[NOMOR WHATSAPP]` dengan ikon `Mail` dan `Phone`; jelaskan bahwa kontak ini perlu diisi sebelum tayang.
- Kanan: `<form aria-label="Form konsultasi" noValidate onSubmit={...}>` di dalam kartu putih (`--color-bg`), radius `--radius-lg`, padding 32-40px desktop / 24px mobile, teks gelap.
  - Urutan field: `Nama` (wajib, `name="name"`, autoComplete `name`), `Email` (wajib, `type="email"`, `name="email"`, autoComplete `email`), `Nomor WhatsApp` (opsional, `type="tel"`, `name="whatsapp"`, inputMode `tel`, placeholder `08xx xxxx xxxx`), `Kebutuhan konsultasi` (opsional, `<select name="need">` dengan opsi awal `Pilih topik (opsional)` dan opsi `Public Speaking`, `Leadership Influence`, `Business Communication`, `Lainnya`), `Pesan / Tantangan yang dihadapi` (opsional, `<textarea name="message" rows={4}>`). Label selalu terlihat, bukan hanya placeholder. Tandai `(wajib)` / `(opsional)` dengan teks.
  - Input tinggi 48-52px, border 1px `--color-border`, radius `--radius-md`, background putih, padding horizontal 16px; textarea min-height 120px; focus ring jelas; error state border `--color-danger` + teks error kecil di bawah field.
  - Tombol submit `Button` type `submit` fullWidth: `Ajukan Konsultasi` (dengan `withArrow`). Saat submit, jangan nonaktifkan permanen.
  - Catatan demo selalu terlihat di bawah tombol: "Form demo ini belum mengirim atau menyimpan data." Jangan pakai kata "terkirim" untuk data pengguna.
  - Status: `<p role="status" aria-live="polite">` selalu ada di DOM (boleh kosong). Saat error kosong: "Isi nama dan email dengan format yang benar." Bila hanya email salah: "Masukkan alamat email yang valid." Bila hanya nama kosong: "Nama wajib diisi." Bila WhatsApp diisi tapi format tidak valid (bukan 9-15 digit setelah spasi/tanda hubung/plus dibersihkan): "Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890." Saat valid: "Data belum dikirim. Form ini masih demo dan belum terhubung ke email atau CRM." Tampilkan juga panel info yang menjelaskan bahwa data tidak disimpan dan integrasi backend belum aktif.
  - Validasi memakai React state + `event.currentTarget`/FormData; jangan melakukan fetch, localStorage, atau mengklaim pengiriman. Setiap field error punya `id` dan dihubungkan lewat `aria-describedby`; set `aria-invalid` pada input yang salah. Hapus error field saat nilainya diperbaiki (opsional tetapi disarankan).
  - Setelah submit valid, nilai form boleh tetap ada; fokus tidak wajib dipindah, tetapi status harus terbaca pembaca layar.
- Test wajib:
  - Form memiliki label Nama, Email, Nomor WhatsApp, Kebutuhan konsultasi, Pesan / Tantangan yang dihadapi; nama dan email `required`; email `type="email"`.
  - Submit kosong menampilkan "Isi nama dan email dengan format yang benar." dan `aria-invalid="true"`.
  - Email salah dengan nama benar menampilkan pesan email tidak valid.
  - Submit valid (nama, email, WhatsApp valid, pilih kebutuhan, pesan) menampilkan pesan bahwa data belum dikirim dan form belum terhubung ke backend, tanpa kata "berhasil terkirim".
  - Catatan demo selalu ada.
  - WhatsApp tidak valid ditolak.

### Section 8: SiteFooter

- Latar `--color-primary-dark`, teks putih, kelas `on-dark`. Border atas tipis `rgba(255,255,255,0.12)`.
- Grid desktop 3 kolom: brand + deskripsi singkat (kolom lebih lebar), navigasi, kontak & sosial. Mobile 1 kolom.
- Brand: tautan ke `#awal`, monogram kotak biru/putih dan `[NAMA PROFESIONAL]` + sublabel `Speaker & Leadership Coach`. Deskripsi singkat: "Pendampingan komunikasi untuk pemimpin, profesional, dan calon pembicara yang ingin tampil jelas dan dipercaya."
- Navigasi: `Tentang` (`#tentang`), `Layanan` (`#layanan`), `Pendekatan` (`#pendekatan`), `Konsultasi` (`#kontak`).
- Kontak: label `Email` dengan `[EMAIL KONTAK]`, label `WhatsApp` dengan `[NOMOR WHATSAPP]` sebagai teks biasa (bukan tautan mati).
- Sosial: `[INSTAGRAM]`, `[LINKEDIN]`, `[YOUTUBE]` sebagai teks/elemen non-tautan berlabel "Placeholder tautan sosial" sampai URL asli tersedia. Jangan membuat href palsu.
- Bar bawah: `© 2026 [NAMA PROFESIONAL]. Hak cipta dilindungi.` dan tautan `Kembali ke atas` -> `#awal` dengan ikon `ArrowUp` (44px hit area). Boleh tambah satu baris catatan demo yang sangat singkat: "Halaman demo. Ganti semua placeholder sebelum tayang."
- Test: brand, seluruh tautan nav punya href benar, placeholder kontak dan sosial ada, tautan kembali ke atas `#awal`.

## 5. Aturan kerja agen

1. Baca `docs/REVISI-SPEC.md`, `docs/DESIGN.md`, `docs/PRD.md`, dan file komponen sendiri sebelum mengedit.
2. Hanya ubah folder section sendiri. Jangan menyentuh file di luar itu.
3. `node_modules` sudah tersedia lewat junction di worktree. Jangan menjalankan `npm install` yang mengubah lockfile.
4. Ganti stub secara utuh dengan implementasi final dan CSS Module sendiri. Pertahankan named export.
5. Tulis/perbarui test komponen di folder sendiri.
6. Jalankan verifikasi di worktree:
   - `npx vitest run src/components/<Folder>` (harus lulus)
   - `npm run build` (harus lulus)
   - `npm run lint` (harus lulus)
7. Commit hanya perubahan folder section sendiri di branch worktree dengan pesan `feat(<section>): ...`. Pastikan `git status --short` bersih setelah commit.
8. Laporkan: file yang diubah, ringkasan desain, perintah verifikasi + hasil, hash commit, dan hal yang perlu diperhatikan main saat merge.

## 6. Verifikasi integrasi di main

- Merge commit tiap agen ke main tanpa fast-forward agar jejaknya terlihat, lalu jalankan test/build/lint penuh.
- Jalankan dev server dan screenshot 375px, 768px, 1280px (full page), periksa overflow horizontal, heading hierarchy, CTA, form error dan form valid, menu mobile, fokus.
- Audit copy untuk em dash, klaim palsu, dan placeholder yang hilang.
- Perbarui `README.md` dengan arah desain baru, aset ilustrasi, dan catatan integrasi form.
