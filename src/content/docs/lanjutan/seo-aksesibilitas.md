---
title: SEO & aksesibilitas
description: Membuat aplikasi mudah ditemukan di mesin pencari dan bisa dipakai semua orang, termasuk penyandang disabilitas.
sidebar:
  order: 3
---

Dua hal ini sering dianggap "nanti saja", padahal keduanya jauh lebih mudah diterapkan sejak awal. Keduanya juga saling mendukung: HTML yang rapi dan bermakna disukai mesin pencari sekaligus pembaca layar (screen reader).

## SEO: agar mudah ditemukan

SEO (Search Engine Optimization) adalah upaya agar halamanmu muncul di hasil pencarian Google dan mesin pencari lain.

### Dasar teknis

| Elemen | Fungsi | Contoh |
|---|---|---|
| `<title>` | Judul di tab dan hasil pencarian, unik per halaman | `Cara Membuat Laporan Keuangan UMKM — NamaSitus` |
| `<meta name="description">` | Ringkasan di bawah judul hasil pencarian | 1–2 kalimat, sekitar 150 karakter |
| Satu `<h1>` per halaman | Judul utama konten | |
| URL yang terbaca | `/panduan/laporan-keuangan` lebih baik dari `/p?id=8231` | |
| `sitemap.xml` | Daftar halaman untuk mesin pencari | Banyak framework membuatnya otomatis |
| `robots.txt` | Aturan halaman yang boleh dan tidak boleh dirayapi | |
| Tag Open Graph | Tampilan pratinjau saat link dibagikan di WhatsApp dan media sosial | `og:title`, `og:description`, `og:image` |
| Data terstruktur (JSON-LD) | Membantu Google memahami jenis konten (artikel, produk, FAQ, lokasi usaha) | |
| `lang="id"` | Memberi tahu bahasa halaman | `<html lang="id">` |

### Rendering: hal yang sering terlewat

Aplikasi yang seluruh isinya dibuat oleh JavaScript di browser (SPA murni, misalnya React + Vite tanpa server) bisa lebih sulit dibaca mesin pencari dan lambat tampil pertama kali. Untuk halaman yang ingin ditemukan publik (beranda, blog, halaman produk), gunakan **rendering di server (SSR)** atau **halaman statis (SSG)**. Framework seperti Next.js, Astro, Nuxt, dan SvelteKit mendukung keduanya.

### Konten tetap raja
- Tulis untuk manusia, jawab pertanyaan yang benar-benar dicari orang.
- Gunakan istilah yang dipakai calon penggunamu, bukan istilah internal.
- Perbarui konten yang usang.
- Kecepatan halaman juga memengaruhi peringkat. Lihat [Performa](/scaling/performa/).

### Alat
- **Google Search Console** (gratis): daftarkan situsmu, kirim sitemap, lihat kata kunci yang mendatangkan pengunjung, dan pantau error.
- **Lighthouse** (di Chrome DevTools): skor SEO, performa, dan aksesibilitas.

## Aksesibilitas: agar bisa dipakai semua orang

Ringkasan dasarnya ada di [Pengalaman pengguna & aksesibilitas](/perencanaan/desain-pengalaman/). Berikut pendalamannya.

### Standar acuan
**WCAG 2.2** (Web Content Accessibility Guidelines) level **AA** adalah standar yang umum dipakai. Prinsipnya dirangkum dalam empat kata: *Perceivable, Operable, Understandable, Robust* (bisa dirasakan, dioperasikan, dipahami, dan andal di berbagai alat bantu).

### HTML semantik dulu, baru ARIA
Gunakan elemen sesuai fungsinya:
- Tombol pakai `<button>`, bukan `<div onClick>`. Tombol asli otomatis bisa difokus dan ditekan dengan keyboard.
- Tautan pakai `<a href>`.
- Struktur halaman pakai `<header>`, `<nav>`, `<main>`, `<footer>`.
- Judul berurutan: `h1` → `h2` → `h3`, tidak melompat.

Atribut **ARIA** hanya dipakai kalau elemen HTML biasa tidak cukup. ARIA yang salah justru lebih merugikan daripada tidak ada.

### Daftar periksa praktis
- [ ] Bisa dipakai sepenuhnya dengan keyboard (Tab, Shift+Tab, Enter, Esc)
- [ ] Fokus terlihat jelas (jangan menghapus garis fokus tanpa pengganti)
- [ ] Kontras teks cukup (minimal 4.5:1)
- [ ] Semua gambar informatif punya `alt` yang bermakna; gambar dekoratif `alt=""`
- [ ] Setiap input punya `<label>`
- [ ] Pesan error formulir jelas, dekat dengan isiannya, dan diumumkan ke pembaca layar
- [ ] Teks bisa diperbesar hingga 200% tanpa tampilan rusak
- [ ] Video punya teks/caption
- [ ] Animasi menghormati pengaturan `prefers-reduced-motion`
- [ ] Modal/dialog mengunci fokus di dalamnya dan bisa ditutup dengan Esc

### Coba sendiri
1. Cabut mouse, lalu coba selesaikan alur utama aplikasimu hanya dengan keyboard.
2. Nyalakan pembaca layar: **TalkBack** (Android), **VoiceOver** (iPhone/Mac), atau **NVDA** (Windows, gratis). Dengarkan bagaimana halamanmu "dibacakan".

```text
Audit halaman ini untuk SEO dan aksesibilitas (WCAG 2.2 AA):
title dan meta description, struktur heading, tag Open Graph, HTML semantik,
navigasi keyboard, kontras, label formulir, dan teks alternatif.
Buat daftar temuan beserta perbaikannya, urut dari dampak terbesar.
```
