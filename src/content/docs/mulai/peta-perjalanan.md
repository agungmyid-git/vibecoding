---
title: Peta perjalanan
description: Urutan belajar yang disarankan, dari nol sampai produk siap dipakai banyak orang.
sidebar:
  order: 2
---

Panduan ini disusun mengikuti siklus hidup sebuah produk software. Kamu boleh melompat ke bagian yang sedang dibutuhkan, tapi kalau baru mulai, ikuti urutan ini.

:::tip[Ingin jalur yang lebih pendek?]
Pilih [jalur belajar sesuai kebutuhanmu](/mulai/jalur-belajar/), atau langsung praktik lewat [proyek katalog warung](/praktik/) dari nol sampai online.
:::

## Tahap 1: Paham dulu, baru bangun

| Bagian | Yang kamu pelajari | Kenapa penting |
|---|---|---|
| [Fondasi](/fondasi/cara-kerja-web/) | Internet, frontend, backend, database, bahasa pemrograman, terminal, Git | Tanpa ini, kamu tidak bisa memahami apa yang ditulis AI |
| [Bekerja dengan AI](/ai/ai-sebagai-rekan-kerja/) | Cara memberi instruksi, membaca hasil, dan mengendalikan AI | Kualitas aplikasi sangat ditentukan kualitas arahanmu |

## Tahap 2: Rancang sebelum menulis kode

| Bagian | Yang kamu pelajari |
|---|---|
| [Merencanakan Produk](/perencanaan/kebutuhan-produk/) | Menulis kebutuhan, memilih arsitektur, merancang data |

## Tahap 3: Bangun dengan benar

| Bagian | Yang kamu pelajari |
|---|---|
| [Keamanan](/keamanan/prinsip-dasar/) | Rahasia, login, hak akses, validasi, kerentanan umum, data pribadi |
| [Data & Database](/database/dasar-database/) | Tabel, relasi, migrasi, backup, aturan akses data |
| [Kualitas & Pengujian](/kualitas/pengujian/) | Testing, code review, standar kode |

## Tahap 4: Rilis dan rawat

| Bagian | Yang kamu pelajari |
|---|---|
| [Infrastruktur & Deploy](/infrastruktur/hosting/) | Hosting, lingkungan dev/staging/produksi, domain, CI/CD, biaya |
| [Operasional](/operasional/logging-monitoring/) | Log, monitoring, troubleshooting, penanganan insiden |
| [Performa & Scaling](/scaling/performa/) | Membuat aplikasi cepat dan siap menampung banyak pengguna |
| [Pemeliharaan](/pemeliharaan/dependensi/) | Update dependensi, dokumentasi, utang teknis |

## Tahap 5: Topik lanjutan sesuai kebutuhan

| Bagian | Yang kamu pelajari |
|---|---|
| [Integrasi pembayaran](/lanjutan/pembayaran/) | Menerima pembayaran online di Indonesia dengan aman |
| [Aplikasi mobile](/lanjutan/aplikasi-mobile/) | PWA, Expo, dan rilis ke Play Store/App Store |
| [SEO & aksesibilitas](/lanjutan/seo-aksesibilitas/) | Mudah ditemukan dan bisa dipakai semua orang |
| [Mengendalikan biaya AI](/lanjutan/biaya-ai/) | Token, estimasi biaya, dan teknik berhemat |
| [Backup & pemulihan bencana](/lanjutan/pemulihan-bencana/) | RPO, RTO, runbook, dan latihan pemulihan |
| [Lisensi & hak cipta kode AI](/lanjutan/lisensi-hak-cipta/) | Kepemilikan kode AI, memilih lisensi, memakai karya orang lain |

## Level kesiapan produk

Tidak semua aplikasi butuh semua hal di panduan ini. Gunakan tabel berikut untuk menakar.

| Level | Contoh | Minimal yang wajib |
|---|---|---|
| **Eksperimen pribadi** | Alat bantu yang hanya kamu pakai | Git, tidak menaruh rahasia di kode |
| **Dipakai teman/tim kecil** | Aplikasi absensi kelas, kalkulator internal | + login yang benar, backup data, HTTPS |
| **Publik, gratis** | Situs komunitas, tools online | + validasi input, rate limit, monitoring error, kebijakan privasi |
| **Publik, menyimpan data pribadi atau uang** | Toko online, aplikasi pendaftaran, SaaS | Semua isi panduan ini, ditambah review oleh orang yang berpengalaman |

:::caution
Kalau aplikasimu menyimpan data pribadi (nama, NIK, nomor HP, alamat, data kesehatan, data anak) atau memproses uang, kamu terikat aturan hukum seperti **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi**. Baca [Data pribadi & UU PDP](/keamanan/data-pribadi/) sebelum rilis.
:::
