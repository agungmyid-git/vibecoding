---
title: Bahasa pemrograman & framework
description: Mengenal bahasa dan framework yang paling sering dipakai AI, serta cara memilih tumpukan teknologi.
sidebar:
  order: 3
---

AI bisa menulis dalam hampir semua bahasa. Justru karena itu, kamu yang harus memilih. Pilihan yang buruk bukan berarti aplikasi tidak jalan, tapi berarti lebih sulit di-deploy, lebih sulit dicarikan bantuan, atau lebih mahal dijalankan.

## Bahasa yang paling sering kamu temui

| Bahasa | Dipakai untuk | Catatan |
|---|---|---|
| **HTML** | Struktur halaman | Bukan bahasa pemrograman, tapi bahasa markup |
| **CSS** | Tampilan dan tata letak | Sering dibantu Tailwind CSS |
| **JavaScript** | Interaksi di browser, juga backend (Node.js) | Bahasa paling universal di web |
| **TypeScript** | Sama dengan JavaScript, plus pengecekan tipe | **Sangat disarankan** untuk proyek dengan AI |
| **Python** | Backend, data, AI/ML, otomasi | Mudah dibaca, ekosistem AI terbesar |
| **PHP** | Backend web (Laravel, WordPress) | Hosting murah dan tersedia luas di Indonesia |
| **SQL** | Bahasa untuk bertanya ke database | Wajib dikenal, apa pun bahasa utamamu |
| **Go, Rust, Java, C#** | Sistem berskala besar | Umumnya belum perlu untuk proyek pertama |

## Kenapa TypeScript cocok untuk vibecoder

TypeScript menambahkan "tipe" ke JavaScript. Artinya kamu menyatakan bahwa sebuah variabel berisi angka, teks, atau objek dengan bentuk tertentu. Kalau AI salah menulis kode (misalnya mengirim teks ke tempat yang seharusnya angka), TypeScript langsung menandai kesalahannya **sebelum aplikasi dijalankan**.

Bagi vibecoder, ini ibarat korektor otomatis gratis untuk pekerjaan AI. AI juga bekerja lebih akurat saat kodenya bertipe, karena ia punya petunjuk yang lebih jelas.

## Framework: kerangka kerja siap pakai

Framework adalah kumpulan aturan dan alat yang mempercepat pembuatan aplikasi. Kamu tidak perlu membuat sistem routing, pengolahan formulir, atau koneksi database dari nol.

| Kebutuhan | Pilihan populer |
|---|---|
| Situs konten, blog, dokumentasi | Astro, Hugo, WordPress |
| Aplikasi web interaktif full-stack | Next.js, SvelteKit, Nuxt, Remix |
| Backend API | Hono, Express, FastAPI (Python), Laravel (PHP) |
| Aplikasi HP | React Native (Expo), Flutter |
| Tampilan/komponen | Tailwind CSS, shadcn/ui |

## Cara memilih tumpukan teknologi (stack)

Pertimbangkan hal-hal ini, kurang lebih sesuai urutan pentingnya:

1. **Popularitas.** Makin populer, makin banyak contoh di internet, makin akurat AI menulisnya, dan makin mudah mencari bantuan. Hindari teknologi yang terlalu baru atau langka.
2. **Kemudahan deploy.** Bisakah dijalankan di hosting yang kamu mampu bayar?
3. **Kesesuaian dengan kebutuhan.** Situs statis tidak butuh server. Aplikasi dengan login dan data butuh backend dan database.
4. **Satu bahasa sebisa mungkin.** Memakai TypeScript di frontend dan backend mengurangi beban belajar.
5. **Kestabilan.** Pilih versi stabil (LTS), bukan versi beta.

:::tip[Stack aman untuk pemula]
Untuk kebanyakan aplikasi web dengan login dan database: **Next.js atau SvelteKit + TypeScript + PostgreSQL (misalnya lewat Supabase atau Neon) + Tailwind CSS**, di-deploy ke Vercel atau Cloudflare. Kombinasi ini sangat populer sehingga AI sangat fasih menulisnya.
:::

## Mencatat keputusan

Begitu memilih, catat pilihannya di file README atau file instruksi AI (lihat [Memberi konteks ke AI](/ai/konteks-dan-aturan/)). Kalau tidak dicatat, AI bisa tiba-tiba menambahkan library atau bahasa lain di tengah jalan, dan proyekmu jadi campur aduk.

```text
Sebelum menulis kode, rekomendasikan tumpukan teknologi untuk aplikasi ini.
Bandingkan 2-3 pilihan berdasarkan: kemudahan dipelajari non-programmer,
biaya hosting, popularitas, dan kecocokan dengan kebutuhan saya.
Jangan mulai menulis kode sebelum saya memilih.
```
