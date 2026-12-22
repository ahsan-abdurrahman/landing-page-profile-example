# PRD: Landing Page Portofolio Konsultan Pembicara

## 1. Executive Summary

**Problem Statement**  
Profesional yang ingin menjadi pembicara belum memiliki halaman portofolio yang menjelaskan nilai, pendekatan, dan jalur konsultasi dengan jelas. Akibatnya, pengunjung tidak memiliki alasan kuat untuk melanjutkan ke percakapan. Target Audiensnya adalah Pengusaha yang ingin jago bicara, Leadership influence, dan Komunitasi yang baik.

**Proposed Solution**
Bangun satu landing page berbahasa Indonesia dengan alur konversi tunggal: pesan tawaran di hero, jelaskan kebutuhan dan pendekatan, lalu arahkan pengunjung ke formulir konsultasi. Konten, testimonial, logo, dan statistik yang belum memiliki sumber harus tetap ditampilkan sebagai placeholder yang jelas, bukan sebagai klaim nyata.

**Success Criteria**
- 100% CTA utama mengarah ke bagian formulir `#kontak`.
- Pengguna dapat menyelesaikan alur dari hero ke formulir dalam 1 klik.
- Form menolak nama kosong dan email tidak valid, lalu menampilkan pesan yang dapat dipahami.
- Landing page tidak mengalami horizontal overflow pada viewport 320px dan desktop.
- Build produksi berhasil dan tidak ada error console.
- Tidak ada CTA, tautan, testimoni, statistik, atau klaim yang dibuat tanpa data nyata.
- Rata-rata waktu muat First Contentful Paint tercatat di bawah 2,5 detik pada koneksi standar.

## 2. User Experience & Functionality

**User Personas**
- **Profesional teknis atau konsultan** yang ingin mengubah keahlian menjadi tawaran pembicara yang jelas.
- **Penyelenggara acara** yang mencari profil pembicara, topik, dan cara menghubungi.
- **Pemilik portofolio** yang perlu memperbarui tawaran dan mengelola permintaan konsultasi.

**User Stories**
- Sebagai pengunjung, saya ingin memahami tawaran pembicara dalam 5 detik agar dapat memutuskan apakah relevan.
- Sebagai pengunjung, saya ingin melihat pendekatan konsultasi agar tahu apa yang akan dibahas.
- Sebagai calon klien, saya ingin mengisi nama, email, dan topik agar dapat memulai percakapan.
- Sebagai pemilik halaman, saya ingin CTA berulang tetap mengarah ke satu tujuan agar pengguna tidak kehilangan konteks.
- Sebagai pemilik halaman, saya ingin konten demo terlihat jelas sebagai placeholder agar tidak mengirim klaim palsu.

**Acceptance Criteria**
- Hero menampilkan headline, subheadline, satu CTA utama, dan satu tautan sekunder yang nyata.
- CTA hero dan CTA akhir mengarah ke bagian `#kontak`.
- Navigasi hanya memiliki tujuan yang benar-benar ada di halaman.
- Bagian pendekatan menjelaskan 3 fokus kerja sebagai konten demo yang dapat diganti.
- Bagian formulir berisi label Nama, Email, dan Topik dengan keterhubungan label yang benar.
- Nama wajib diisi.
- Email wajib diisi dan harus lolos validasi format email HTML.
- Pengiriman kosong menampilkan pesan: "Isi nama dan email dengan format yang benar."
- Pengiriman valid menampilkan pesan yang menyatakan bahwa data belum dikirim dan integrasi backend belum aktif.
- Form tidak mengirim atau menyimpan data pada MVP frontend.
- Tidak ada em dash di copy yang ditulis untuk produk.
- Semua tautan memiliki target yang ada.
- Kontrol memiliki hit area minimum 44px.
- Semua warna teks memenuhi WCAG AA.
- Desain tidak memiliki horizontal overflow pada 320px dan desktop.
- Build, lint, dan tes berjalan tanpa kegagalan.

**Non-Goals**
- Integrasi email, CRM, database, atau penyimpanan lead.
- CMS dan dashboard untuk mengubah konten.
- Testimoni, logo klien, nomor klien, atau statistik palsu.
- Pemrosesan pembayaran atau penjadwalan kalender otomatis.
- Alternatif bahasa selain Bahasa Indonesia pada MVP.
- Tema gelap atau toggle mode.
- Optimasi iklan, retargeting, analitik lanjutan, atau eksperimen A/B.

## 3. AI System Requirements

Tidak ada sistem AI yang menjadi bagian dari MVP. Implementasi hanya menggunakan validasi form sisi klien dan interaksi React.

**Tool Requirements**
- React dan TypeScript untuk komponen.
- Vite untuk build dan pengembangan lokal.
- Vitest dan Testing Library untuk unit serta integration test.
- CSS Modules dan design tokens proyek untuk styling.

**Evaluation Strategy**
- Tes perilaku menguji tautan CTA, pemunculan target formulir, validasi nama/email, dan pesan status demo.
- Browser check menguji seluruh tautan navigasi, pengiriman form kosong, pengiriman form valid, dan responsive width.
- Build dan lint dijalankan sebelum pengiriman.

## 4. Technical Specifications

**Architecture Overview**
- `main.tsx` memuat global styles dan `App.tsx`.
- `App.tsx` merender `LandingPage`.
- `LandingPage` menyusun hero, masalah dan pendekatan, ruang konsultasi, serta form akhir.
- Setiap komponen memiliki CSS Module sendiri.
- Form dikelola oleh React state dan validasi browser melalui `checkValidity`.

**Integration Points**
- MVP belum memiliki API, database, authentication, atau third-party CRM.
- Anchor navigation menggunakan fragment yang ada pada DOM.
- Integrasi form pada tahap berikutnya harus mengganti handler submit lokal dengan endpoint berotorisasi.

**Security & Privacy**
- Tidak ada pengumpulan atau penyimpanan data pada MVP.
- Catatan demo harus tetap terlihat saat formulir dikirim agar pengguna mengetahui datanya tidak dikirim.
- Pada integrasi berikutnya, hindari menyimpan data sensitif di URL, log browser, atau state global.
- Data form berikutnya harus menggunakan HTTPS, pembatasan ukuran input, validasi server, perlindungan spam, dan kebijakan retensi yang disetujui pemilik.

**Technical Constraints**
- Frontend: React 19, TypeScript, Vite.
- Hosting: TBD.
- Backend: belum ada.
- Analytics: belum ada; KPI awal perlu ditetapkan sebelum peluncuran.
- Data konten nyata: TBD oleh pemilik halaman.
- Deadline produksi: TBD.

## 5. Risks & Roadmap

**Phased Rollout**

**MVP**
- Landing page responsif berbahasa Indonesia.
- CTA tunggal ke formulir konsultasi.
- Hero, masalah/pendekatan, layanan, dan form demo.
- Placeholder nyata untuk nama, foto, topik, dan profil layanan.
- Validasi form frontend dan pesan status yang transparan.
- Tidak ada klaim data palsu.

**v1.1**
- Ganti semua placeholder dengan konten nyata.
- Tambahkan bukti sosial hanya jika tersedia dan dapat diverifikasi.
- Hubungkan form ke email atau CRM.
- Tambahkan analytics untuk CTA, formulir selesai, dan sesi konsultasi.
- Tambahkan `Privacy Policy` dan kebijakan retensi.

**v2.0**
- Optimasi landing page berdasarkan data konversi.
- Tambahkan variasi topik atau layanan berdasarkan audience segment.
- Tambahkan integrasi jadwal dan CRM.
- Jalankan pengujian A/B pada headline atau CTA.

**Technical Risks**
- Konten placeholder dapat dikirim sebelum diganti, sehingga menurunkan kepercayaan.
- Tidak ada backend pada MVP, sehingga permintaan konsultasi tidak tersimpan.
- Tanpa analytics dan baseline, KPI konversi awal tidak dapat ditentukan.
- Klaim hasil atau testimoni dapat terbentuk tanpa bukti jika konten tambahan tidak dipastikan sumbernya.
- Foto atau aset lain dapat melanggar hak penggunaan jika ditambahkan tanpa lisensi.
- Perubahan copy atau tata letak dapat menurunkan keterbacaan dan konversi jika tidak diuji.
