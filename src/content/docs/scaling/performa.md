---
title: Performa
description: Membuat aplikasi terasa cepat, dari ukuran halaman sampai query database.
sidebar:
  order: 1
---

Aplikasi lambat kehilangan pengguna. Kabar baiknya, sebagian besar masalah performa berasal dari beberapa penyebab umum.

## Ukur dulu, baru optimasi

Jangan menebak. Alat ukur:
- **Lighthouse** dan **PageSpeed Insights** untuk performa halaman
- **Tab Network** untuk melihat request yang lambat atau terlalu besar
- **Log query lambat** di database (Supabase: Query Performance)
- **Metrik hosting**: waktu respons dan durasi fungsi

Metrik penting halaman web (**Core Web Vitals**):
- **LCP**: seberapa cepat konten utama muncul (target < 2,5 detik)
- **INP**: seberapa cepat halaman merespons interaksi (target < 200 ms)
- **CLS**: seberapa banyak tata letak bergeser saat memuat (target < 0,1)

## Frontend

- **Gambar** adalah penyebab paling umum halaman lambat. Kompres, gunakan format modern (WebP/AVIF), sesuaikan ukuran, dan aktifkan *lazy loading*.
- **Kurangi JavaScript.** Setiap library menambah ukuran. Cek dengan *bundle analyzer*.
- **Jangan memuat semua data sekaligus.** Gunakan pagination atau *infinite scroll*.
- **Font**: batasi jumlah varian, gunakan `font-display: swap`.

## Backend dan database

### Index
Tanpa index, database harus membaca seluruh tabel untuk mencari satu baris, seperti mencari nama di buku tanpa daftar isi. Tambahkan index pada kolom yang sering dipakai di `WHERE`, `JOIN`, dan `ORDER BY`.

```sql
CREATE INDEX idx_absensi_kelas_tanggal ON absensi (kelas_id, tanggal);
```

### Masalah N+1
Pola yang sangat sering dihasilkan AI: mengambil 100 pesanan, lalu untuk setiap pesanan menjalankan query terpisah untuk mengambil nama pelanggannya. Totalnya 101 query. Seharusnya cukup 1 atau 2 query dengan `JOIN` atau `include`.

```text
Periksa kode ini untuk masalah query N+1, query tanpa index, dan pengambilan
data berlebihan (SELECT * padahal hanya butuh beberapa kolom).
Usulkan perbaikan dan index yang dibutuhkan.
```

### Ambil seperlunya
Pilih kolom yang dibutuhkan saja, dan selalu batasi jumlah baris (`LIMIT`).

### Kerjakan di belakang layar
Proses berat (kirim email massal, olah video, buat laporan besar, panggil AI untuk banyak dokumen) jangan dikerjakan saat pengguna menunggu. Masukkan ke **antrean (queue)** dan beri tahu pengguna saat selesai.
