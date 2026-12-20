---
title: Merumuskan kebutuhan produk
description: Menulis dokumen kebutuhan sederhana sebelum membangun, agar AI dan kamu punya arah yang sama.
sidebar:
  order: 1
---

Kesalahan paling mahal dalam software bukan bug, melainkan **membangun hal yang salah**. Engineer berpengalaman menghabiskan waktu cukup lama untuk memahami masalah sebelum menulis kode.

## Mulai dari masalah, bukan fitur

Sebelum memikirkan fitur, jawab pertanyaan ini secara tertulis:

1. **Masalah apa yang diselesaikan?** Tulis dalam satu atau dua kalimat.
2. **Siapa penggunanya?** Seberapa paham teknologi? Pakai HP atau laptop? Berapa banyak?
3. **Bagaimana mereka mengatasinya sekarang?** Excel? Grup WhatsApp? Kertas?
4. **Seperti apa keberhasilan?** Contoh: "Guru bisa mengisi absensi kurang dari 1 menit per kelas."

## Dokumen kebutuhan satu halaman (mini-PRD)

Simpan sebagai `docs/kebutuhan.md` di proyekmu:

```markdown
# Aplikasi Absensi Sekolah

## Masalah
Rekap absensi bulanan dikerjakan manual dari kertas, memakan 2 hari kerja TU.

## Pengguna
- Guru (50 orang): mengisi absensi harian lewat HP
- Staf TU (3 orang): melihat dan mengunduh rekap
- Kepala sekolah (1 orang): melihat ringkasan

## Fitur wajib (versi 1)
1. Login guru dan staf (akun dibuat oleh admin, tidak ada daftar mandiri)
2. Guru memilih kelas → menandai hadir/izin/sakit/alpa → simpan
3. TU melihat rekap per kelas per bulan dan mengunduhnya sebagai Excel

## Bukan bagian versi 1
- Notifikasi ke orang tua
- Aplikasi HP native

## Data yang disimpan
Nama siswa, kelas, status kehadiran per tanggal. Tidak menyimpan NIK atau alamat.

## Persyaratan non-fungsional
- Bisa dipakai lancar di HP Android kelas menengah dengan sinyal 3G
- Data dicadangkan setiap hari
- Hanya guru wali/mapel yang bisa mengisi kelasnya sendiri

## Ukuran keberhasilan
Rekap bulanan selesai dalam 10 menit.
```

## Persyaratan non-fungsional

Ini bagian yang paling sering dilupakan vibecoder, padahal sering jadi sumber masalah:

| Aspek | Pertanyaan |
|---|---|
| **Keamanan** | Data apa yang sensitif? Siapa boleh melihat apa? |
| **Performa** | Seberapa cepat harus merespons? Dari perangkat apa? |
| **Skala** | Berapa pengguna sekarang? Setahun lagi? |
| **Ketersediaan** | Boleh mati berapa lama? Ada jam sibuk tertentu? |
| **Kepatuhan** | Ada aturan hukum yang berlaku (UU PDP, aturan sekolah, aturan industri)? |
| **Aksesibilitas** | Apakah bisa dipakai penyandang disabilitas, atau orang tua dengan penglihatan terbatas? |
| **Biaya** | Berapa anggaran bulanan untuk hosting dan layanan? |

## MVP: versi paling kecil yang berguna

**MVP** (Minimum Viable Product) adalah versi terkecil yang sudah bisa memberi manfaat nyata. Godaan terbesar vibecoder adalah menambah fitur terus karena terasa mudah. Setiap fitur tambahan berarti lebih banyak kode yang harus diamankan, dites, dan dirawat.

```text
Ini dokumen kebutuhan saya. Bantu saya memangkasnya menjadi MVP:
fitur mana yang benar-benar wajib untuk versi pertama, dan mana yang bisa
ditunda? Beri alasan untuk setiap keputusan.
```
