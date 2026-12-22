# [DESIGN.md](http://DESIGN.md)   Professional Speaking & Leadership Landing Page

## 1. Design Direction

**Visual Identity:** Contemporary Professional Editorial

**Design Keywords:**

- Professional
- Confident
- Modern
- Authoritative
- Approachable
- Minimalist

**Design Goal:**

Membangun kesan profesional dan kredibel melalui visual yang kuat, tipografi tegas, serta struktur konten yang mudah dipahami.

Website harus membuat pengunjung memahami:

1. Siapa profesional yang menawarkan layanan.
2. Masalah komunikasi apa yang dapat dibantu.
3. Bagaimana pendekatan coaching dilakukan.
4. Bagaimana memulai konsultasi.

**Visual Reference:** Screenshot Mandjie Coaching yang diberikan pengguna.

Ambil inspirasi dari:

- Full-width photographic hero.
- Dominasi warna biru.
- Typography yang condensed dan bold.
- Komposisi teks dan foto yang asimetris.
- Navigasi minimalis.
- Kontras teks yang kuat.

Jangan menyalin identitas, layout, atau branding referensi secara identik.

---

## 2. Color System

Gunakan warna biru sebagai identitas visual utama.


| Token          | Color     | Usage                          |
| -------------- | --------- | ------------------------------ |
| Primary        | `#425E82` | Brand blue, primary accent     |
| Primary Dark   | `#263E59` | Dark background, footer        |
| Primary Light  | `#EAF1F8` | Section background             |
| Accent         | `#7399BE` | Highlight, decorative elements |
| Background     | `#FFFFFF` | Main background                |
| Surface        | `#F5F7FA` | Alternate sections             |
| Text Primary   | `#172536` | Headlines                      |
| Text Secondary | `#64748B` | Body text                      |
| Border         | `#DCE3EA` | Dividers, input borders        |


**Color Ratio:**

- 60% White / Light Background
- 30% Blue / Dark Blue
- 10% Accent Blue

Blue should communicate trust, authority, clarity, and professionalism.

Hindari penggunaan terlalu banyak warna. Jangan menambahkan gradient berlebihan.

---

## 3. Typography

Gunakan kombinasi dua font.

**Display / Heading:**

- Font: Oswald
- Weight: 500–700
- Usage: Hero headline, section headings, important statements.
- Character: Condensed, bold, confident.

**Body / Interface:**

- Font: Inter
- Weight: 400–600
- Usage: Paragraphs, navigation, buttons, forms.

Typography hierarchy:


| Element         | Style              |
| --------------- | ------------------ |
| Hero Heading    | 56–76px / Bold     |
| Section Heading | 36–48px / Semibold |
| Subheading      | 20–24px            |
| Body            | 16–18px            |
| Caption         | 13–14px            |
| Button          | 14–16px / Semibold |


Gunakan ukuran responsif dengan `clamp()`.

Jaga panjang headline agar mudah dibaca dan tidak memenuhi seluruh layar.

---

## 4. Layout & Composition

**Overall Layout:**

- Single-page landing page.
- Clean editorial composition.
- Generous whitespace.
- Strong visual hierarchy.
- Alternating light and blue sections.
- Maximum content width: 1200px.
- Consistent spacing system.

**Spacing System:**  
Gunakan kelipatan 8px:

- 8px: Tight spacing.
- 16px: Element spacing.
- 24px: Component spacing.
- 32px: Group spacing.
- 64px: Section spacing.
- 96px: Large section spacing.

Gunakan border radius secara moderat (6–12px). Hindari desain yang terlalu rounded atau terlihat seperti template SaaS.

---

## 5. Page Structure

### Section 1   Navigation

Layout:

- Logo / Personal Brand di kiri.
- Navigasi di kanan.
- Primary CTA: Konsultasi.

Navigation:

- Tentang
- Layanan
- Pendekatan
- CTA: Konsultasi

Behavior:

- Sticky navigation (optional).
- Background transparan di hero jika kontras mencukupi.
- Background putih ketika halaman di-scroll.
- Mobile menggunakan compact navigation.

### Section 2   Hero

**Purpose:** Menyampaikan value proposition dalam beberapa detik pertama.

Layout:

- Full-width photographic background atau split layout.
- Foto profesional sebagai elemen visual utama.
- Headline berada di area dengan ruang negatif yang cukup.
- Overlay gelap atau biru bila dibutuhkan untuk keterbacaan.

Content:

- Eyebrow: SPEAKING & LEADERSHIP COACHING
- Headline: Menjadi Pemimpin yang Didengar, Dipercaya, dan Menginspirasi.
- Supporting Text: Bantu tingkatkan kemampuan berbicara, membangun pengaruh, dan berkomunikasi secara efektif dalam dunia bisnis.
- Primary CTA: Jadwalkan Konsultasi.
- Secondary information: Placeholder kredibilitas jika tersedia.

Hero harus memiliki satu pesan utama dan satu jalur tindakan yang jelas.

### Section 3   Problem / Audience

**Purpose:** Membuat pengunjung merasa bahwa layanan ini relevan dengan kebutuhan mereka.

Headline:  
"Komunikasi yang Baik Bukan Sekadar Berbicara."

Tampilkan tiga kebutuhan utama:

1. Public Speaking  
Membangun kepercayaan diri dan kemampuan menyampaikan gagasan di depan audiens.
2. Leadership Influence  
Meningkatkan kemampuan memimpin, memengaruhi, dan membangun kepercayaan tim.
3. Business Communication  
Menyampaikan ide, melakukan negosiasi, dan membangun hubungan profesional.

Gunakan layout tiga kolom pada desktop dan stacked cards pada mobile.

### Section 4   Approach / Solution

**Purpose:** Menjelaskan pendekatan coaching dan membedakan layanan dari sekadar pelatihan berbicara.

Headline:  
"Setiap Pemimpin Memiliki Tantangan Komunikasi yang Berbeda."

Tampilkan tiga tahapan pendekatan:

1. Understand  
Memahami kebutuhan, tantangan, dan tujuan komunikasi individu.
2. Develop  
Mengembangkan kemampuan komunikasi berdasarkan kebutuhan nyata.
3. Apply  
Menerapkan kemampuan melalui praktik dan evaluasi.

Gunakan visual sederhana, nomor tahapan, dan typography yang kuat.

Catatan: Tahapan ini merupakan rancangan konten awal dan harus dikonfirmasi dengan pemilik layanan.

### Section 5   About / Personal Branding

**Purpose:** Membangun kepercayaan terhadap profesional yang menawarkan layanan.

Layout:

- Foto profesional.
- Deskripsi singkat.
- Filosofi atau pendekatan coaching.
- Pengalaman dan kredibilitas.

Jangan membuat pengalaman, gelar, sertifikasi, atau pencapaian fiktif.

Gunakan `[NAMA PROFESIONAL]`, `[BIOGRAFI]`, dan `[PENGALAMAN]` sebagai placeholder.

### Section 6   Social Proof

**Purpose:** Mengurangi keraguan sebelum pengunjung melakukan konsultasi.

Konten yang dapat ditampilkan:

- Testimonial klien.
- Logo perusahaan.
- Statistik pengalaman.
- Dokumentasi kegiatan atau speaking event.

Semua data yang belum terverifikasi wajib menggunakan placeholder yang jelas.

Contoh:  
`[PLACEHOLDER: TESTIMONIAL KLIEN]`

Jangan menampilkan angka, logo, atau testimonial fiktif seolah-olah nyata.

### Section 7   Consultation CTA / Form

**Purpose:** Mengubah pengunjung menjadi calon klien.

Gunakan background Primary Dark atau Primary Blue.

Headline:  
"Mulai Bangun Pengaruh Melalui Komunikasi yang Lebih Baik."

Supporting Text:  
"Ceritakan tantangan komunikasi yang sedang kamu hadapi. Mari diskusikan bagaimana coaching dapat membantu."

Form fields:

- Nama
- Email
- Nomor WhatsApp
- Kebutuhan konsultasi
- Pesan / Tantangan yang dihadapi

Button:  
"Ajukan Konsultasi"

Behavior:

- Validasi input.
- Tampilkan feedback setelah submit.
- Jangan mengklaim formulir terkirim jika backend belum tersedia.
- Integrasi pengiriman formulir harus dikonfigurasi secara nyata.

### Section 8   Footer

Content:

- Personal brand / logo.
- Short description.
- Navigation links.
- Social media links.
- Contact information.
- Copyright.

Gunakan background Primary Dark dengan teks putih.

---

## 6. Components & UI Rules

**Buttons**

- Primary: Blue background, white text.
- Secondary: Transparent background, blue border.
- Hover: Slightly darker blue.
- Transition: 200ms ease.

**Cards**

- White background.
- Subtle border.
- Minimal shadow.
- Consistent padding.
- Avoid excessive decoration.

**Forms**

- Clear labels.
- Comfortable input height (48–52px).
- Visible focus state.
- Error and success states.
- Accessible contrast.

**Icons**

- Use Lucide icons.
- Keep icon usage minimal.
- Icons should support meaning, not decoration.

---

## 7. Photography & Visual Assets

Photography is a major part of the visual identity.

Prioritize:

- Professional portrait photography.
- Public speaking moments.
- Leadership discussions.
- Business meetings.
- Coaching sessions.

Image direction:

- Natural lighting.
- Blue or neutral environmental tones.
- Authentic expressions.
- Editorial photography.
- High-quality, realistic imagery.

Avoid:

- Generic corporate stock photos.
- Artificial-looking AI portraits.
- Excessive decorative illustrations.
- Images unrelated to communication and leadership.

Gunakan placeholder yang jelas jika foto asli belum tersedia.

---

## 8. Responsive Design

Mobile-first implementation.

**Desktop (≥1024px)**

- Full navigation.
- Large editorial hero.
- Multi-column sections.
- Generous whitespace.

**Tablet (768–1023px)**

- Adjust typography and spacing.
- Reduce column count when necessary.
- Maintain visual hierarchy.

**Mobile (≤767px)**

- Compact navigation.
- Single-column layout.
- Hero image with readable text.
- Headline approximately 36–44px.
- Full-width CTA where appropriate.
- Form fields stacked vertically.
- No horizontal overflow.

Test at:

- 375px
- 768px
- 1280px

---

## 9. Motion & Interaction

Use subtle, purposeful motion.

Allowed:

- Fade-in on scroll.
- Small vertical reveal.
- Button hover transitions.
- Navigation transitions.
- Subtle image movement.

Rules:

- Animation duration: 200–500ms.
- Avoid excessive parallax.
- Avoid distracting looping animations.
- Respect `prefers-reduced-motion`.

The experience should feel polished, not animated for decoration.

---

## 10. Accessibility & Performance

- Semantic HTML.
- Proper heading hierarchy.
- Accessible form labels.
- Keyboard navigation.
- Visible focus indicators.
- Sufficient color contrast.
- Descriptive image alt text.
- Optimized image sizes.
- Lazy-load images below the fold.
- Avoid unnecessary JavaScript.
- Avoid layout shifts.

---

## 11. Content & Trust Rules

These rules are mandatory:

1. All website copy must use natural Indonesian.
2. Use professional but approachable language.
3. Avoid exaggerated marketing claims.
4. Do not invent testimonials, clients, statistics, credentials, or achievements.
5. Mark unavailable information using explicit `[PLACEHOLDER]` labels.
6. Keep the main conversion goal focused on consultation.
7. Every section must contribute to trust, understanding, or conversion.

---

## 12. Design Acceptance Criteria

The implementation is considered successful when:

- Blue is the primary visual accent.
- The overall design follows Contemporary Professional Editorial.
- Hero communicates the main value proposition clearly.
- Typography has a consistent hierarchy.
- All sections follow the defined visual system.
- There is one clear conversion path: Consultation.
- All placeholder content is clearly identified.
- No fabricated credibility claims exist.
- Mobile, tablet, and desktop layouts work properly.
- Forms have appropriate validation and feedback.
- Visual contrast and accessibility are acceptable.
- The design does not look like a generic SaaS template.

**Final Design Principle:**

"Design should communicate authority without feeling intimidating, and professionalism without feeling distant."

Prioritize clarity, trust, and conversion over visual decoration.