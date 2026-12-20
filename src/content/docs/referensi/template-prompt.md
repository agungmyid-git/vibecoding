---
title: Kumpulan template prompt
description: Prompt siap pakai untuk setiap tahap pengembangan, dari perencanaan sampai troubleshooting.
sidebar:
  order: 2
---

Salin, sesuaikan bagian dalam kurung siku, lalu gunakan.

## Memulai proyek

```text
Saya ingin membuat [deskripsi aplikasi] untuk [pengguna].
Saya bukan programmer. Sebelum menulis kode:
1. Ajukan pertanyaan untuk memperjelas kebutuhan saya
2. Usulkan fitur MVP dan apa yang sebaiknya ditunda
3. Rekomendasikan tumpukan teknologi dengan alasannya
4. Sebutkan risiko keamanan dan hukum yang perlu saya perhatikan
```

## Membuat file instruksi proyek

```text
Buat file CLAUDE.md (atau AGENTS.md) untuk proyek ini berisi: ringkasan proyek,
stack, perintah penting, struktur folder, dan aturan wajib (keamanan,
pengujian, gaya kode, larangan). Ambil informasinya dari kode yang ada.
```

## Mengerjakan fitur

```text
Fitur: [nama]
Tujuan: [untuk apa, siapa penggunanya]
Perilaku yang diharapkan: [...]
Kasus tepi: [...]
Siapa yang boleh mengakses: [...]
Batasan: jangan tambah dependensi baru; jangan ubah file di luar [...].
Kriteria selesai: [...], tes ditulis dan lulus, lint dan build lulus.
Jelaskan rencanamu dulu sebelum menulis kode.
```

## Memahami kode

```text
Jelaskan [file/fungsi] ini untuk orang non-IT: apa fungsinya, bagaimana data
mengalir, apa yang terjadi kalau inputnya aneh, dan risiko apa yang ada.
```

## Review keamanan

```text
Lakukan security review pada [fitur/seluruh proyek] seolah kamu penetration
tester. Periksa otorisasi, validasi input, injeksi, rahasia, aturan akses data,
rate limit, dan konfigurasi. Beri tingkat keparahan, lokasi, cara eksploitasi,
dan cara memperbaiki. Jangan ubah kode sebelum saya setujui.
```

## Review kode

```text
Tinjau perubahan di branch ini sebagai senior engineer yang kritis. Fokus pada
bug, keamanan, kasus tepi, kode yang tidak perlu, dan perubahan di luar lingkup.
```

## Troubleshooting

```text
Bantu saya menemukan AKAR masalah, bukan perbaikan cepat.
Diharapkan: [...] / Terjadi: [...] / Sejak: [...]
Langkah reproduksi: [...]
Error lengkap: [...]
Sudah dicoba: [...]
Beri 3 kemungkinan penyebab dan cara memastikan masing-masing.
Jangan ubah kode sebelum penyebabnya jelas.
```

## Database

```text
Rancang skema PostgreSQL untuk kebutuhan berikut [...]. Sertakan tabel, kolom,
tipe, constraint, relasi (diagram Mermaid), index, dan policy RLS.
Jelaskan setiap keputusan dalam bahasa sederhana.
```

## Sebelum deploy

```text
Saya akan deploy ke produksi. Periksa: environment variable yang dibutuhkan,
migrasi database dan risikonya, perubahan yang bisa merusak pengguna yang
sedang aktif, dan langkah rollback kalau gagal.
```

## Belajar dari kesalahan

```text
Kita baru saja memperbaiki bug [...]. Jelaskan: apa akar masalahnya, kenapa
tidak tertangkap lebih awal, tes apa yang harus ditambahkan, dan aturan apa
yang perlu saya tambahkan ke file instruksi proyek agar tidak terulang.
```
