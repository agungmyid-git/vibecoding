---
title: "Langkah 7: Setelah online"
description: Memantau pengunjung dan error, menerima masukan pelanggan, merawat aplikasi, dan memilih fitur berikutnya dengan bijak.
sidebar:
  order: 7
---

Selamat, katalogmu sudah online dan aman dipakai. Aplikasi yang baik tidak berhenti di hari peluncuran. Ia dirawat sedikit demi sedikit, mengikuti kebutuhan penggunanya.

## Umumkan

- Bagikan tautan ke grup WhatsApp pelanggan dan pasang di status.
- Cetak kode QR berisi alamat katalog dan tempel di warung. Kamu bisa minta AI membuatkan halaman cetak berisi kode QR.
- Pasang tautannya di profil Google Maps warung.

## Pantau

| Yang dipantau | Caranya |
|---|---|
| Jumlah pengunjung dan halaman yang dibuka | Aktifkan **Web Analytics** di dashboard Cloudflare. Gratis dan tidak memakai cookie pelacak |
| Situs masih bisa dibuka | Layanan pemantau gratis yang mengecek alamatmu tiap beberapa menit dan mengirim pemberitahuan kalau mati |
| Error di build atau deploy | Log build di dashboard Cloudflare |
| Pemakaian dan batas paket gratis | Dashboard Supabase dan Cloudflare, cek sebulan sekali |

Lebih lengkap di [Logging & monitoring](/operasional/logging-monitoring/).

## Dengarkan pengguna

Tanyakan langsung ke Bu Sari dan beberapa pelanggan setelah seminggu:
- Apa yang membingungkan?
- Produk apa yang sering dicari tapi tidak ketemu?
- Apa yang paling sering ditanyakan lewat WhatsApp?

Jawaban seperti ini jauh lebih berharga daripada menebak-nebak fitur.

## Rawat secara rutin

| Kapan | Yang dilakukan |
|---|---|
| Setiap minggu | Jalankan backup |
| Setiap bulan | Perbarui dependensi dan jalankan semua tes ([Merawat dependensi](/pemeliharaan/dependensi/)) |
| Setiap beberapa fitur | Sesi bersih-bersih kode ([Utang teknis](/pemeliharaan/utang-teknis/#jadwalkan-sesi-bersih-bersih)) |
| Setelah ada masalah | Catat pelajarannya di file aturan proyek |

## Fitur berikutnya

Beberapa ide yang umum untuk katalog warung, dari yang paling sederhana:

1. **Produk unggulan atau promo** di bagian atas
2. **Jam buka otomatis**: tampilkan "Sedang tutup" di luar jam buka
3. **Halaman cetak daftar harga** untuk ditempel di warung
4. **Keranjang sederhana** yang mengirim beberapa produk sekaligus lewat satu pesan WhatsApp
5. **Pembayaran online**. Ini lompatan besar dari sisi keamanan dan hukum. Baca [Integrasi pembayaran](/lanjutan/pembayaran/) dulu, dan pertimbangkan apakah benar dibutuhkan

Untuk setiap fitur, ulangi siklus yang sama: rencanakan, kerjakan langkah kecil, tes, review, commit, deploy. Prompt siap salin untuk setiap tahap ada di [Pustaka prompt](/referensi/template-prompt/).

## Apa yang sudah kamu pelajari

Tanpa terasa, kamu sudah mempraktikkan hampir semua bagian panduan ini: perencanaan, file aturan AI, Git, frontend, database, aturan akses data, autentikasi, unggah file, pengujian, review keamanan, deploy otomatis, domain, backup, dan pemantauan. Proyek berikutnya akan terasa jauh lebih mudah.
