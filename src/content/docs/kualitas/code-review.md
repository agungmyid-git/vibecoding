---
title: Code review & pull request
description: Proses peninjauan perubahan sebelum masuk ke versi utama, meski kamu bekerja sendirian.
sidebar:
  order: 3
---

Di tim profesional, tidak ada kode yang masuk ke produksi tanpa ditinjau minimal satu orang lain. Kamu mungkin bekerja sendiri, tapi prosesnya tetap bisa diterapkan.

## Alur pull request untuk vibecoder solo

1. Kerjakan fitur di branch terpisah.
2. Push dan buat Pull Request di GitHub.
3. **CI otomatis berjalan**: tes, lint, build.
4. **Tinjau diff-nya** di tampilan "Files changed".
5. **Minta review dari AI di sesi terpisah**, atau dari layanan review AI yang terhubung ke GitHub.
6. Coba hasilnya di **preview deployment** (Vercel, Netlify, dan Cloudflare membuat URL pratinjau otomatis untuk setiap PR).
7. Merge kalau semua beres.

## Deskripsi PR yang baik

```markdown
## Apa yang berubah
Menambahkan fitur ekspor rekap absensi ke Excel.

## Kenapa
Staf TU butuh rekap bulanan dalam format yang bisa diolah.

## Cara mengetes
1. Login sebagai staf TU
2. Buka Rekap → pilih kelas dan bulan → klik Unduh
3. Pastikan file berisi semua siswa dan tanggal

## Risiko
Query rekap bisa lambat untuk kelas besar; sudah ditambah index di kolom tanggal.
```

## Daftar periksa peninjau

- [ ] Perubahan sesuai dengan yang diminta, tidak lebih dan tidak kurang
- [ ] Tidak ada rahasia di kode
- [ ] Endpoint baru mengecek login dan izin di server
- [ ] Input divalidasi
- [ ] Ada tes untuk logika penting
- [ ] Migrasi database aman dan bisa dibatalkan
- [ ] Tidak ada dependensi baru yang mencurigakan
- [ ] Pesan error ramah pengguna
- [ ] Tampilan sudah dicek di HP

## Lindungi branch utama

Di GitHub: Settings → Branches → tambahkan aturan untuk `main`:
- Wajib lewat pull request
- Wajib lulus pengecekan CI
- Larang force push

Ini mencegah kamu (atau agen AI) tidak sengaja merusak versi utama.
