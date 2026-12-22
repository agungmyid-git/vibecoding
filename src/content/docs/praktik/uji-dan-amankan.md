---
title: "Langkah 6: Uji dan amankan"
description: Menambah tes end-to-end, meminta review keamanan, memasang header keamanan, menyiapkan backup, dan menjalankan checklist sebelum katalog diumumkan.
sidebar:
  order: 6
---

Katalog sudah berfungsi. Sebelum diumumkan ke pelanggan, kita pastikan ia tetap berfungsi besok, minggu depan, dan setelah perubahan berikutnya.

## 1. Tes alur terpenting

```text
Tambahkan tes end-to-end dengan Playwright untuk alur:
1. Pelanggan membuka katalog, mencari produk, memfilter kategori
2. Tombol WhatsApp berisi tautan dan pesan yang benar
3. Produk stok habis tidak bisa dipesan
4. Halaman /admin menolak login dengan kata sandi salah
Jalankan tesnya di ukuran layar HP dan laptop. Tambahkan perintah test
di package.json dan jelaskan cara menjalankannya.
```

Mulai sekarang, setiap fitur baru harus disertai tes. Aturan ini sebaiknya sudah ada di file aturan proyek. Lihat [Pengujian](/kualitas/pengujian/).

## 2. Review keamanan

Gunakan sesi baru supaya AI melihat dengan "mata segar":

```text
Baca AGENTS.md dan docs/rencana.md. Lakukan review keamanan menyeluruh
pada proyek ini seolah kamu penguji keamanan. Periksa:
- RLS dan policy di semua tabel serta storage
- Apakah ada rahasia di kode, di .env yang ter-commit, atau di riwayat Git
- Validasi input di form admin dan di database
- Unggah file: tipe, ukuran, nama file
- Header keamanan situs
- Dependensi yang punya kerentanan (npm audit)
Untuk setiap temuan beri tingkat keparahan, lokasi, dan cara memperbaiki.
Jangan ubah kode sebelum saya setujui.
```

Perbaiki temuan satu per satu, mulai dari yang paling parah. Latar belakang: [Prinsip dasar keamanan](/keamanan/prinsip-dasar/) dan [HTTPS, cookie & header keamanan](/keamanan/https-dan-header/).

## 3. Header keamanan

```text
Tambahkan file public/_headers untuk Cloudflare dengan header keamanan:
X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy,
dan Content-Security-Policy yang mengizinkan Supabase dan gambar dari
storage Supabase. Uji bahwa katalog dan admin masih berfungsi setelahnya.
```

## 4. Backup

Paket gratis Supabase punya batasan backup. Untuk warung kecil, cara sederhana yang cukup:

```text
Buat skrip yang mengekspor seluruh isi tabel produk ke file CSV bertanggal
di folder backup/ (folder ini jangan di-commit). Jelaskan cara menjalankannya
seminggu sekali, dan cara mengembalikan data dari file itu kalau perlu.
```

Coba proses pengembaliannya sekali di proyek Supabase uji. Backup yang belum pernah dicoba belum bisa dipercaya. Lihat [Backup & pemulihan bencana](/lanjutan/pemulihan-bencana/).

## 5. Checklist sebelum diumumkan

- [ ] Semua tes lulus
- [ ] Skrip uji keamanan dari langkah 5 masih menunjukkan semua AMAN
- [ ] Review keamanan tidak menyisakan temuan tingkat tinggi
- [ ] Tidak ada rahasia di repository (cek juga riwayat Git)
- [ ] Akun admin memakai kata sandi kuat; akun Supabase, GitHub, dan Cloudflare memakai 2FA
- [ ] Backup sudah dibuat dan pernah dicoba dikembalikan
- [ ] Katalog dicoba di beberapa HP, termasuk HP lama dan koneksi lambat
- [ ] Ada halaman atau teks singkat berisi kontak warung

Checklist lengkap untuk aplikasi yang lebih besar ada di [Checklist rilis](/referensi/checklist-rilis/).

:::note[Cek sebelum lanjut]
- [ ] Semua poin checklist di atas terpenuhi
- [ ] Semua perubahan sudah di-commit, di-push, dan terpasang otomatis
:::

Berikutnya: [Langkah 7: Setelah online](/praktik/setelah-online/).
