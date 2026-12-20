---
title: Pengalaman pengguna & aksesibilitas
description: Prinsip UX dan aksesibilitas yang sering diabaikan aplikasi buatan AI.
sidebar:
  order: 3
---

AI pandai membuat tampilan yang terlihat cantik di screenshot. Tapi aplikasi yang baik juga harus **mudah dipakai, jelas saat ada masalah, dan bisa diakses semua orang**.

## Semua keadaan layar

Setiap halaman yang mengambil data punya setidaknya empat keadaan. AI sering hanya membuat yang pertama.

| Keadaan | Yang harus ditampilkan |
|---|---|
| **Ada data** | Tampilan normal |
| **Memuat (loading)** | Indikator bahwa sesuatu sedang diproses |
| **Kosong** | Penjelasan dan ajakan bertindak ("Belum ada produk. Tambah produk pertama.") |
| **Error** | Pesan yang jelas dan cara mengatasinya, bukan layar putih |

## Pesan error yang manusiawi

- Buruk: `Error: 23505 duplicate key value violates unique constraint`
- Baik: `Email ini sudah terdaftar. Coba masuk, atau gunakan email lain.`

Jangan tampilkan detail teknis ke pengguna, karena bisa membocorkan informasi sistem ke penyerang. Catat detailnya di log server.

## Mobile first

Di Indonesia, mayoritas pengguna internet mengakses lewat HP. Selalu tes di layar kecil dan koneksi lambat. Di Chrome DevTools, gunakan mode perangkat (Ctrl+Shift+M) dan throttling jaringan "Slow 4G".

## Aksesibilitas dasar

Aksesibilitas berarti aplikasi bisa dipakai oleh orang dengan keterbatasan penglihatan, pendengaran, motorik, atau kognitif. Ini juga membantu semua orang, misalnya saat memakai HP di bawah terik matahari.

- **Kontras warna cukup** antara teks dan latar (minimal rasio 4.5:1 untuk teks biasa)
- **Semua gambar punya teks alternatif** (`alt`)
- **Formulir punya label**, bukan hanya placeholder
- **Bisa dioperasikan dengan keyboard** (tombol Tab dan Enter)
- **Ukuran tombol cukup besar** untuk disentuh jari (minimal sekitar 44×44 piksel)
- **Jangan hanya mengandalkan warna** untuk menyampaikan informasi (misalnya error ditandai merah *dan* ikon/teks)

Pendalaman aksesibilitas dan SEO ada di [SEO & aksesibilitas](/lanjutan/seo-aksesibilitas/).

Alat cek gratis: **Lighthouse** di Chrome DevTools (tab Lighthouse), atau ekstensi **axe DevTools**.

```text
Audit halaman ini untuk aksesibilitas berdasarkan WCAG 2.2 level AA.
Perbaiki masalah kontras, label formulir, teks alternatif, dan navigasi keyboard.
```
