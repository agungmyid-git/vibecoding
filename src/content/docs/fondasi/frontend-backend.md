---
title: Frontend, backend, dan database
description: Tiga lapisan utama aplikasi dan tanggung jawab masing-masing.
sidebar:
  order: 2
---

Hampir semua aplikasi web terdiri dari tiga lapisan. Analogi yang mudah: sebuah restoran.

| Lapisan | Analogi restoran | Tugas | Contoh teknologi |
|---|---|---|---|
| **Frontend** | Ruang makan dan pelayan | Menampilkan antarmuka dan menerima masukan pengguna | HTML, CSS, JavaScript, React, Vue, Svelte |
| **Backend** | Dapur | Menjalankan aturan bisnis, memeriksa izin, mengolah data | Node.js, Python, PHP, Go, Java |
| **Database** | Gudang bahan | Menyimpan data secara permanen dan teratur | PostgreSQL, MySQL, SQLite, MongoDB |

Pelanggan tidak boleh masuk dapur atau gudang. Mereka memesan lewat pelayan, dan dapur yang memutuskan apakah pesanan bisa dipenuhi. Begitu juga aplikasi: **pengguna tidak boleh langsung mengakses database**, kecuali lewat aturan yang sangat ketat (lihat [Aturan akses data](/database/aturan-akses-data/)).

## Frontend

Frontend berjalan di perangkat pengguna. Tugasnya:
- Menampilkan data dengan rapi
- Menerima masukan (klik, ketikan, unggahan file)
- Mengirim permintaan ke backend
- Memberi umpan balik (loading, pesan sukses, pesan error)

Frontend **tidak boleh dipercaya**. Apa pun yang dikirim dari frontend harus dianggap bisa dipalsukan.

## Backend

Backend berjalan di server yang kamu kendalikan. Tugasnya:
- Memeriksa siapa yang meminta (**autentikasi**)
- Memeriksa apakah dia boleh melakukannya (**otorisasi**)
- Memeriksa apakah datanya valid (**validasi**)
- Menjalankan logika bisnis (menghitung harga, mengirim email, memotong stok)
- Berbicara dengan database dan layanan lain
- Menyimpan rahasia (API key, kredensial database)

## Database

Database menyimpan data secara permanen. Kalau server dimatikan, data di database tetap ada. Detailnya dibahas di bagian [Data & Database](/database/dasar-database/).

## Bagaimana dengan "Backend-as-a-Service"?

Banyak alat vibecoding memakai layanan seperti **Supabase** atau **Firebase**, yang membuat frontend seolah bisa bicara langsung dengan database. Ini praktis, tapi berbahaya kalau tidak dipahami.

Layanan ini aman **hanya jika** kamu mengatur aturan aksesnya dengan benar: *Row Level Security* (RLS) di Supabase, atau *Security Rules* di Firebase. Tanpa aturan itu, siapa pun yang membuka DevTools bisa membaca, mengubah, bahkan menghapus seluruh isi database-mu. Ini salah satu penyebab kebocoran data paling umum pada aplikasi buatan vibecoder.

:::danger
Kalau aplikasimu memakai Supabase atau Firebase, berhenti sejenak dan baca [Aturan akses data](/database/aturan-akses-data/) sekarang juga.
:::

## Full-stack framework

Framework seperti **Next.js**, **Nuxt**, **SvelteKit**, **Remix**, atau **Laravel** menggabungkan frontend dan backend dalam satu proyek. Ini nyaman, tapi membuat batasnya kabur. Kamu harus tahu **kode mana yang berjalan di server dan mana yang berjalan di browser**. Contoh di Next.js:

- File dengan `"use client"` di bagian atas berjalan di browser.
- Server Components, Server Actions, dan Route Handlers (`app/api/...`) berjalan di server.
- Variabel environment berawalan `NEXT_PUBLIC_` akan **ikut terkirim ke browser** dan bisa dibaca siapa pun.

Tanyakan ke AI setiap kali ragu:

```text
Untuk setiap file yang kamu ubah, sebutkan apakah kodenya berjalan di server
atau di browser pengguna. Pastikan tidak ada rahasia atau pengecekan izin
yang hanya dilakukan di browser.
```
