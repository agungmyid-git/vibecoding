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
