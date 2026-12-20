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

## Contoh kerangka README

````markdown
# Nama Aplikasi

Satu paragraf: aplikasi ini untuk apa dan untuk siapa.

## Prasyarat
- Node.js 22+
- Akun Supabase (atau database PostgreSQL)

## Menjalankan di komputer sendiri
```bash
git clone https://github.com/kamu/nama-aplikasi
cd nama-aplikasi
cp .env.example .env   # isi nilainya
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

## Perintah penting
| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan lokal |
| `npm test` | Menjalankan tes |
| `npm run build` | Build produksi |

## Struktur folder
(ringkas)

## Deploy
Push ke `main` akan otomatis deploy ke ... Lihat docs/runbook.md untuk rollback.

## Kontak
Pengelola: ...
````

## Dokumentasi untuk pengguna

Selain dokumentasi teknis, pengguna juga butuh panduan:
- **Halaman bantuan/FAQ** untuk pertanyaan yang sering muncul
- **Catatan rilis** ("Yang baru") saat ada fitur baru atau perubahan cara pakai
- **Pesan di dalam aplikasi** (tooltip, teks kosong yang menjelaskan) sering lebih efektif daripada dokumen terpisah

## Jaga tetap segar

Dokumentasi yang salah lebih berbahaya daripada tidak ada dokumentasi. Biasakan memperbarui dokumentasi dalam commit yang sama dengan perubahan kodenya, dan tambahkan aturan ini ke file instruksi AI:

```markdown
- Setiap perubahan perilaku, perintah, atau environment variable wajib
  diikuti pembaruan README.md dan .env.example di commit yang sama.
```
