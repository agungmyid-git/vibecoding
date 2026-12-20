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

## Jaga file aturan tetap hidup

File aturan bukan dokumen sekali tulis. Perbarui setiap kali kamu menemukan sesuatu yang perlu diingat AI:

- **Kamu mengulang instruksi yang sama** di beberapa sesi? Pindahkan ke file aturan.
- **AI melakukan kesalahan yang sama dua kali?** Tambahkan larangannya. Contoh: "Jangan pakai library moment.js, proyek ini memakai date-fns."
- **Selesai sesi yang banyak pelajarannya?** Minta AI sendiri yang merangkum:

```text
Sebelum kita tutup sesi ini, rangkum pelajaran penting dari pekerjaan
tadi (keputusan, jebakan yang kita temui, cara yang akhirnya berhasil).
Usulkan tambahan untuk CLAUDE.md, tapi tunjukkan dulu ke saya sebelum
mengubah file.
```

Tinjau usulannya. Simpan hanya yang berlaku umum untuk proyek, bukan detail sekali pakai, supaya file aturan tetap ringkas.

## Kelola panjang percakapan

### Jendela konteks: "meja kerja" AI

Semua yang dibaca AI dalam satu sesi (pesanmu, file yang dibuka, hasil perintah, jawabannya sendiri) masuk ke **jendela konteks**. Bayangkan seperti meja kerja: luasnya terbatas. Semakin penuh, semakin besar kemungkinan AI melupakan instruksi di awal, mencampur urusan lama dengan tugas baru, dan bekerja lebih lambat.

Selain itu, setiap pesan baru membuat AI membaca ulang isi meja tersebut. Pada alat yang menghitung pemakaian berdasarkan **token** (satuan potongan teks), percakapan yang sangat panjang berarti biaya atau kuota yang lebih cepat habis.

### Kapan membersihkan konteks

- **Mulai sesi baru untuk setiap fitur atau tugas yang berbeda.** Banyak alat punya perintah untuk mengosongkan percakapan (misalnya `/clear`) atau meringkasnya (misalnya `/compact`).
- **Kalau AI mulai berputar-putar** atau mengulang kesalahan yang sama, hentikan. Rangkum situasinya, mulai sesi baru, dan beri ringkasan itu sebagai konteks. Lihat juga [Saat AI terjebak dalam lingkaran](/ai/alur-kerja/#saat-ai-terjebak-dalam-lingkaran).
- **Berikan hanya file yang relevan.** Konteks berlebihan juga bisa membingungkan.
- **Sebaliknya, manfaatkan konteks panjang saat memang perlu**, misalnya saat AI harus memahami alur yang melibatkan banyak file sekaligus. Untuk penjelajahan besar seperti itu, [subagen](/ai/mcp-subagen-skill/) bisa membantu agar percakapan utama tetap ringan.

Karena aturan penting sudah tertulis di file aturan, memulai sesi baru tidak berarti mulai dari nol. AI akan membacanya lagi secara otomatis.
