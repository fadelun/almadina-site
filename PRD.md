# 📄 PRD FINAL - Landing Page Ponpes Al-Madina Prabumulih

_Gabungan Ringkas - Siap Eksekusi_

---

## 🎯 INFORMASI PROYEK

| Item            | Detail                                                                         |
| --------------- | ------------------------------------------------------------------------------ |
| **Nama Proyek** | Landing Page Ponpes Al-Madina Prabumulih                                       |
| **Lokasi**      | Jl. Laa Tahzan, Gn. Ibul, Prabumulih Timur, Sumsel 31146                       |
| **Kontak**      | 📱 +62 821-7446-4100 (WhatsApp)                                                |
| **Instagram**   | @ponpesalmadinaprabumulih (6K+ followers)                                      |
| **Google Maps** | [maps.app.goo.gl/4DsJkMnxUPi7x7ct9](https://maps.app.goo.gl/4DsJkMnxUPi7x7ct9) |
| **Program**     | TK/RA • SD/SU • SMP/SW • SMA/SA • Ma'had Aly (S1) • Tahfidz                    |
| **Status**      | Website baru (dari nol)                                                        |

---

## 🎯 TUJUAN & TARGET

```
✅ Media informasi profil & program ponpes
✅ Landing page konversi pendaftaran santri baru
✅ Meningkatkan kredibilitas & visibilitas digital
✅ Target: Wali santri, calon santri, donatur, masyarakat umum
```

---

## 🗂️ STRUKTUR HALAMAN (Single Page)

```
[Navbar] → [Hero] → [Tentang] → [Program] → [Fasilitas] → [Testimoni] → [Kontak] → [Footer]
```

| Section       | Konten Wajib                                                  | Prioritas |
| ------------- | ------------------------------------------------------------- | --------- |
| **Navbar**    | Logo, Menu (5 item), CTA "Daftar", Sticky + Mobile Hamburger  | 🔴 High   |
| **Hero**      | Headline, Subheadline, Background Image, 2 CTA Buttons, Stats | 🔴 High   |
| **Tentang**   | Visi, Misi, Sejarah Singkat, Foto Pengasuh                    | 🔴 High   |
| **Program**   | 4 Cards: Tahfidz, Formal, Ma'had Aly, Ekstrakurikuler         | 🔴 High   |
| **Fasilitas** | Gallery Grid 6-8 foto + Lightbox                              | 🟡 Medium |
| **Testimoni** | 3-5 Cards: Santri/Wali/Alumni + Foto                          | 🟡 Medium |
| **Kontak**    | Alamat, Maps Embed, WA Button, Form Pendaftaran               | 🔴 High   |
| **Footer**    | Copyright, Sosmed Links, Quick Links                          | 🟢 Low    |

---

## 🎨 DESIGN SYSTEM

### Color Scheme _(Ekstrak dari Instagram @ponpesalmadinaprabumulih)_

```css
:root {
  /* ⚠️ Ganti dengan warna actual dari Instagram */
  --primary: #16a34a; /* Hijau utama - dari logo */
  --primary-dark: #059669; /* Hover state */
  --secondary: #0f766e; /* Aksen pendukung */
  --accent: #fbbf24; /* Highlight/CTA */
  --dark: #1f2937; /* Text dark */
  --light: #f9fafb; /* Background */
  --white: #ffffff;
}
```

### Typography & Style

| Element       | Spesifikasi                                          |
| ------------- | ---------------------------------------------------- |
| **Font**      | Poppins (Heading) + Open Sans (Body) - Google Fonts  |
| **Style**     | Clean, Modern, Islamic vibe, Trustworthy             |
| **Layout**    | Single page, smooth scroll, section-based            |
| **Animation** | Fade-in on scroll, hover effects, smooth transitions |

### Responsive & Performance

```
✅ Mobile-First Design (wajib)
✅ Breakpoints: 320px, 768px, 1024px, 1440px
✅ Load Time: < 3 detik
✅ Lighthouse Score: > 90 (Performance, SEO, Accessibility)
```

---

## ⚙️ SPESIFIKASI TEKNIS

| Aspek          | Requirement                                     |
| -------------- | ----------------------------------------------- |
| **Tech Stack** | _(/Next.js)_                                    |
| **Icons**      | Lucide React / FontAwesome / Heroicons          |
| **Images**     | WebP format, lazy loading, optimized < 200KB    |
| **Domain**     | ponpesalmadina.sch.id _(prioritas)_ atau .com   |
| **Hosting**    | Minimal 1GB, SSL/HTTPS wajib                    |
| **SEO**        | Meta tags, Open Graph, Schema.org LocalBusiness |
| **Analytics**  | Google Analytics 4 _(optional)_                 |

---

## 🔧 FITUR FUNGSIONAL

| Fitur                     | Implementasi                                                   | Status      |
| ------------------------- | -------------------------------------------------------------- | ----------- |
| 📱 **Floating WA Button** | Fixed bottom-right, link `wa.me/6282174464100`                 | ✅ Wajib    |
| 🗺️ **Google Maps Embed**  | Responsive iframe dari link maps yang diberikan                | ✅ Wajib    |
| 📝 **Form Pendaftaran**   | Nama, Asal Sekolah, No WA, Email, Program → Submit ke WA/Email | ✅ Wajib    |
| 🖼️ **Gallery Lightbox**   | Click image → modal fullscreen, swipe support mobile           | 🔄 Optional |
| ⚡ **Smooth Scroll**      | Anchor links + active navbar state                             | ✅ Wajib    |
| 🍔 **Mobile Menu**        | Hamburger toggle, slide/fade animation                         | ✅ Wajib    |
| 🎭 **Scroll Animations**  | Intersection Observer untuk fade-in sections                   | 🔄 Optional |
| 🔍 **SEO Meta**           | Title, description, keywords, OG tags, Twitter Card            | ✅ Wajib    |

---

## 📊 KPI & SUCCESS METRICS

```
□ Page Load: < 3 detik (3G/4G)
□ Mobile Responsive: 100% layout intact di semua breakpoint
□ Conversion: > 5% visitor klik WA / submit form
□ SEO: Ranking top 3 untuk "Ponpes Prabumulih" dalam 3 bulan
□ Accessibility: WCAG 2.1 AA compliant (alt text, ARIA, contrast)
```
