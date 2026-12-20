---
title: Lingkungan development, staging & produksi
description: Kenapa kamu butuh lebih dari satu "versi" aplikasi, dan cara mengaturnya.
sidebar:
  order: 2
---

Engineer profesional tidak pernah mencoba hal baru langsung di aplikasi yang sedang dipakai pengguna. Mereka memakai beberapa **lingkungan (environment)** terpisah.

| Lingkungan | Fungsi | Data |
|---|---|---|
| **Development (lokal)** | Tempat membangun dan bereksperimen | Data palsu |
| **Preview / Staging** | Tempat mencoba versi baru dalam kondisi mirip produksi | Data palsu atau salinan yang sudah disamarkan |
| **Production** | Versi yang dipakai pengguna sungguhan | Data asli |

## Setiap lingkungan punya sumber daya sendiri

- Database terpisah
- API key terpisah (banyak layanan menyediakan mode *test* dan *live*, misalnya Midtrans Sandbox)
- Environment variable terpisah

Dengan begitu, kesalahan di development tidak menyentuh data pengguna asli, dan kalau key development bocor, produksi tetap aman.

## Preview deployment

Banyak hosting otomatis membuat URL pratinjau untuk setiap branch atau pull request. Manfaatkan ini sebagai staging gratis: coba fitur di URL pratinjau sebelum merge ke `main`.

:::caution
Pastikan preview deployment **tidak** memakai database dan key produksi. Periksa pengaturan environment variable per lingkungan di dasbor hosting.
:::

## Konfigurasi sebagai kode

Simpan pengaturan infrastruktur dalam file di repo (misalnya `wrangler.jsonc`, `vercel.json`, `fly.toml`, `docker-compose.yml`) alih-alih hanya mengklik di dasbor. Pengaturan jadi tercatat di Git, bisa ditinjau, dan bisa dibangun ulang.

## Contoh pembagian environment variable

| Variabel | Development | Preview | Production |
|---|---|---|---|
| `DATABASE_URL` | Database lokal atau dev | Database staging | Database produksi |
| `MIDTRANS_SERVER_KEY` | Kunci sandbox | Kunci sandbox | Kunci produksi |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | URL pratinjau | `https://domainmu.id` |
| `SENTRY_DSN` | (kosong) | DSN staging | DSN produksi |

## Data untuk development: seed

Buat skrip **seed** yang mengisi database development dengan data contoh yang realistis (pengguna uji, produk, pesanan). Manfaatnya:
- Setiap orang (atau setiap sesi AI) bisa membangun ulang database dari nol dalam hitungan detik
- Tidak ada godaan menyalin data asli pengguna ke laptop
- Tes otomatis bisa berjalan di atas data yang konsisten

```text
Buat skrip seed untuk database development: 3 pengguna dengan peran berbeda
(admin, staf, anggota), 20 produk, dan 10 pesanan dengan berbagai status.
Gunakan data palsu yang realistis dalam konteks Indonesia. Pastikan skrip
menolak berjalan jika DATABASE_URL mengarah ke produksi.
```

## Tanda lingkunganmu bercampur

- Email uji terkirim ke pelanggan sungguhan
- Transaksi uji muncul di laporan keuangan
- Data yang kamu "coba-coba hapus" ternyata hilang dari aplikasi yang dipakai orang
- Satu API key yang sama dipakai di semua tempat

Kalau salah satu terjadi, segera pisahkan lingkungannya sebelum kejadian berikutnya lebih parah.
