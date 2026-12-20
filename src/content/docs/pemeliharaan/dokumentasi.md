---
title: Dokumentasi
description: Dokumen minimal yang membuat proyek bisa dilanjutkan oleh kamu di masa depan, orang lain, atau AI.
sidebar:
  order: 2
---

Dokumentasi bukan formalitas. Bagi vibecoder, dokumentasi sekaligus berfungsi sebagai **memori untuk AI**.

## Set dokumen minimal

| File | Isi |
|---|---|
| `README.md` | Apa aplikasi ini, cara menjalankan dari nol, variabel environment yang dibutuhkan |
| `CLAUDE.md` / `AGENTS.md` | Aturan dan konteks untuk AI ([lihat panduan](/ai/konteks-dan-aturan/)) |
| `docs/kebutuhan.md` | Kebutuhan produk ([lihat panduan](/perencanaan/kebutuhan-produk/)) |
| `docs/keputusan.md` | Catatan keputusan arsitektur beserta alasannya |
| `docs/runbook.md` | Cara deploy, rollback, mencabut key, memulihkan backup |
| `.env.example` | Daftar variabel environment tanpa nilai rahasia |
| `CHANGELOG.md` | Riwayat perubahan per versi (opsional tapi berguna) |

## Uji dokumentasimu

Bayangkan laptopmu hilang hari ini. Dengan hanya repo GitHub dan dokumentasinya, bisakah kamu (atau orang lain) menjalankan dan men-deploy ulang aplikasinya dalam satu jam? Kalau belum, lengkapi dokumentasinya.

```text
Baca seluruh proyek ini, lalu perbarui README.md agar orang yang baru
pertama kali melihat proyek ini bisa menjalankannya dari nol. Sertakan
prasyarat, langkah instalasi, variabel environment, perintah penting,
struktur folder, dan cara deploy.
```
