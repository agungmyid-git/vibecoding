---
title: Prinsip dasar keamanan
description: Cara berpikir keamanan yang dipakai para profesional, dan sepuluh kesalahan paling umum aplikasi buatan vibecoder.
sidebar:
  order: 1
---

Keamanan adalah area yang paling penting untuk diperhatikan sejak awal. Kabar baiknya, kebanyakan celah berasal dari segelintir kesalahan yang sama dan **mudah dicegah** kalau kamu tahu apa yang dicari.

## Berpikir seperti penyerang

Engineer keamanan selalu bertanya: **"Kalau saya ingin menyalahgunakan aplikasi ini, apa yang akan saya coba?"** Penyerang tidak memakai aplikasimu lewat tombol-tombol yang kamu sediakan. Mereka:
- Membaca seluruh kode JavaScript di browser
- Mengirim request langsung ke API-mu dengan data apa pun
- Mengganti ID di URL (`/pesanan/101` menjadi `/pesanan/102`)
- Mengisi formulir dengan kode, bukan teks
- Memanggil endpoint ribuan kali per menit
- Mencari file yang tidak sengaja terbuka (`/.env`, `/.git/`, `/backup.sql`)

## Prinsip-prinsip inti

1. **Jangan pernah percaya input dari client.** Semua yang datang dari browser bisa dipalsukan.
2. **Hak akses seminimal mungkin (least privilege).** Setiap pengguna, kunci API, dan komponen hanya diberi akses yang benar-benar dibutuhkan.
3. **Pertahanan berlapis (defense in depth).** Jangan mengandalkan satu lapis perlindungan saja.
4. **Aman secara default.** Halaman baru otomatis terkunci, kecuali sengaja dibuka.
5. **Jangan buat sendiri yang sudah ada standarnya.** Gunakan library dan layanan login, enkripsi, dan pembayaran yang sudah teruji.
6. **Rahasia tetap rahasia.** Tidak di kode, tidak di Git, tidak di browser, tidak di log.

## 10 kesalahan paling umum vibecoder

| # | Kesalahan | Dibahas di |
|---|---|---|
| 1 | API key rahasia di kode frontend atau ter-push ke GitHub | [Rahasia & API key](/keamanan/rahasia-dan-api-key/) |
| 2 | Database Supabase/Firebase tanpa RLS/Security Rules | [Aturan akses data](/database/aturan-akses-data/) |
| 3 | Pengecekan login hanya di frontend | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 4 | Pengguna bisa melihat data orang lain dengan mengganti ID | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 5 | Tidak ada validasi input di server | [Validasi input](/keamanan/validasi-input/) |
| 6 | Tidak ada rate limit, sehingga endpoint mahal (AI, SMS, email) disalahgunakan | [Rate limit & penyalahgunaan](/keamanan/rate-limit/) |
| 7 | Pesan error menampilkan detail sistem | [Validasi input](/keamanan/validasi-input/) |
| 8 | Unggahan file tanpa pembatasan | [Validasi input](/keamanan/validasi-input/) |
| 9 | Dependensi usang atau palsu | [Keamanan dependensi](/keamanan/dependensi/) |
| 10 | Prompt injection pada fitur AI | [Aplikasi berbasis AI](/keamanan/aplikasi-ai/) |

## Prompt review keamanan

Jalankan ini sebelum setiap rilis besar, di sesi AI yang baru:

```text
Lakukan security review menyeluruh pada proyek ini seolah kamu adalah
penetration tester. Periksa:
1. Rahasia yang tertanam di kode atau terekspos ke browser
2. Endpoint/route yang bisa diakses tanpa login atau tanpa cek kepemilikan data
3. Validasi input di server untuk setiap endpoint
4. Potensi SQL injection, XSS, CSRF, SSRF, dan path traversal
5. Konfigurasi CORS, cookie, dan header keamanan
6. Aturan akses database (RLS/Security Rules)
7. Endpoint yang perlu rate limit
8. Dependensi dengan kerentanan yang diketahui
Untuk setiap temuan, beri tingkat keparahan, lokasi file, cara eksploitasi,
dan cara perbaikannya. Jangan memperbaiki apa pun sebelum saya setujui.
```

:::caution
Review oleh AI bukan jaminan. Untuk aplikasi yang menyimpan data sensitif atau memproses uang, pertimbangkan review oleh profesional keamanan sebelum rilis publik.
:::

:::tip[Ceklis praktis]
Mau langsung memeriksa aplikasimu? Pakai [ceklis keamanan vibe coding](/keamanan/ceklis-keamanan/): 20 pengaman wajib, lengkap dengan cara memeriksa dan prompt siap salin.
:::
