---
title: Memberi konteks ke AI
description: File instruksi proyek, dokumentasi, dan cara menjaga AI tetap konsisten sepanjang proyek.
sidebar:
  order: 3
---

AI tidak mengingat proyekmu dari satu sesi ke sesi berikutnya, dan di percakapan yang panjang ia mulai melupakan hal-hal di awal. Solusinya: **tuliskan konteks proyek ke dalam file**, dan biarkan AI membacanya setiap kali bekerja.

## File instruksi proyek

Sebagian besar alat AI coding membaca file instruksi khusus secara otomatis:

| Alat | Nama file |
|---|---|
| Claude Code | `CLAUDE.md` |
| Cursor | `.cursor/rules/*.mdc` |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Banyak alat lain | `AGENTS.md` |

:::tip[Siap pakai]
Unduh file aturan berdasarkan panduan ini di [Memakai panduan ini bersama AI](/mulai/pakai-bersama-ai/), lalu sesuaikan contoh di bawah dengan proyekmu.
:::

## Isi yang disarankan

```markdown
# Proyek: Aplikasi Absensi Sekolah

## Ringkasan
Aplikasi absensi harian untuk guru. Sekitar 50 guru, 800 siswa.

## Stack
- Next.js 15 App Router, TypeScript strict
- Supabase (Postgres + Auth), RLS wajib aktif di semua tabel
- Tailwind CSS + shadcn/ui
- Deploy: Vercel

## Perintah
- `npm run dev`: jalankan lokal
- `npm run test`: jalankan tes
- `npm run lint`: cek gaya kode

## Aturan
- Semua pengecekan izin dilakukan di server.
- Jangan pernah menaruh service_role key di kode client.
- Setiap tabel baru wajib punya policy RLS dan migration file.
- Jangan menambah dependensi baru tanpa bertanya.
- Pesan untuk pengguna dalam Bahasa Indonesia.
- Jangan menonaktifkan atau menghapus tes yang gagal; perbaiki penyebabnya.

## Struktur folder
- app/        → halaman dan route
- lib/        → fungsi bantu dan koneksi database
- supabase/migrations/ → perubahan skema database
```

## Dokumentasi keputusan

Selain file instruksi, simpan juga:
- **README.md**: cara menjalankan proyek dari nol.
- **docs/keputusan.md**: catatan keputusan penting beserta alasannya. Contoh: "Kami memakai Postgres, bukan MongoDB, karena data kami sangat relasional."

Kalau suatu hari kamu kembali ke proyek setelah tiga bulan, atau meminta bantuan orang lain, catatan ini sangat berharga.

## Kelola panjang percakapan

- Mulai sesi baru untuk setiap fitur atau tugas yang berbeda.
- Kalau AI mulai berputar-putar atau mengulang kesalahan yang sama, hentikan. Rangkum situasinya, mulai sesi baru, dan beri ringkasan itu sebagai konteks.
- Berikan hanya file yang relevan. Konteks berlebihan juga bisa membingungkan.
