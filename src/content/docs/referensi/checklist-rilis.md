---
title: Checklist sebelum rilis
description: Daftar periksa lengkap sebelum aplikasi dipakai pengguna sungguhan.
sidebar:
  order: 1
---

Cetak, salin ke proyekmu, atau berikan ke AI untuk diperiksa satu per satu. Tidak semua butir wajib untuk setiap aplikasi. Lihat [level kesiapan produk](/mulai/peta-perjalanan/#level-kesiapan-produk).

## Kode & repository
- [ ] Kode tersimpan di GitHub, branch `main` dilindungi
- [ ] `.env` dan file rahasia ada di `.gitignore`, tidak ada rahasia di riwayat Git
- [ ] Secret scanning, push protection, dan Dependabot aktif
- [ ] README menjelaskan cara menjalankan dan men-deploy
- [ ] Lint, type check, dan build lulus tanpa error

## Keamanan

Audit cepat 20 pengaman wajib ada di [ceklis keamanan vibe coding](/keamanan/ceklis-keamanan/).

- [ ] Tidak ada API key rahasia di kode frontend atau hasil build
- [ ] Semua halaman dan API yang butuh login dicek di server
- [ ] Setiap akses data mengecek kepemilikan (uji dengan dua akun)
- [ ] Peran/izin tidak bisa diubah oleh pengguna sendiri
- [ ] RLS/Security Rules aktif di semua tabel dan bucket (kalau memakai Supabase/Firebase)
- [ ] Semua input divalidasi di server
- [ ] Tidak ada query SQL yang disusun dari penggabungan teks input
- [ ] HTML dari pengguna disanitasi
- [ ] Unggahan file dibatasi jenis dan ukurannya
- [ ] Rate limit di login, daftar, lupa password, dan endpoint mahal
- [ ] CAPTCHA di formulir publik
- [ ] Webhook memverifikasi tanda tangan
- [ ] Pesan error tidak menampilkan detail teknis
- [ ] HTTPS aktif, cookie sesi `HttpOnly`/`Secure`/`SameSite`
- [ ] Header keamanan diatur (cek di securityheaders.com)
- [ ] `npm audit` tanpa kerentanan tinggi/kritis
- [ ] Fitur AI: tidak ada rahasia di prompt, akses data dibatasi kode, biaya dibatasi

## Data & privasi
- [ ] Hanya mengumpulkan data yang benar-benar dibutuhkan
- [ ] Kebijakan Privasi dan Syarat Layanan tersedia
- [ ] Pengguna bisa meminta data dihapus
- [ ] Log tidak berisi password, token, atau data pribadi lengkap
- [ ] Backup otomatis aktif **dan pemulihannya sudah diuji**
- [ ] Database development terpisah dari produksi

## Pembayaran (kalau ada)
- [ ] Total dihitung di server, bukan dari data browser
- [ ] Status lunas hanya dari webhook terverifikasi atau cek status ke API penyedia
- [ ] Webhook idempoten dan menangani semua status (pending, expire, refund, dll.)
- [ ] Semua skenario sudah diuji di mode sandbox
- [ ] Server key hanya di backend

## Fitur AI (kalau ada)
- [ ] Login wajib, rate limit dan kuota per pengguna
- [ ] Batas anggaran di dasbor penyedia AI
- [ ] Pemakaian token dicatat per pengguna

## Kualitas & pengalaman
- [ ] Tes untuk perhitungan uang, izin akses, dan alur utama
- [ ] Alur utama sudah dicoba manual di HP dan laptop
- [ ] Ada tampilan loading, kosong, dan error di setiap halaman data
- [ ] Lighthouse: performa dan aksesibilitas memadai
- [ ] Tidak ada data contoh (mock) atau teks "lorem ipsum" yang tertinggal
- [ ] Title, meta description, dan Open Graph terisi di halaman publik
- [ ] Alur utama bisa dipakai hanya dengan keyboard
- [ ] File LICENSE ada (kalau repo publik) dan lisensi dependensi sudah dicek

## Infrastruktur & operasional
- [ ] Environment variable produksi sudah diisi di hosting
- [ ] Domain dengan perpanjangan otomatis, akun registrar memakai 2FA
- [ ] SPF/DKIM/DMARC diatur (kalau mengirim email)
- [ ] Error tracking (misalnya Sentry) aktif
- [ ] Monitoring uptime dan notifikasi aktif
- [ ] Batas anggaran dan peringatan tagihan di setiap layanan berbayar
- [ ] Kamu tahu cara rollback, mencabut key, dan memulihkan backup (`docs/runbook.md`)
- [ ] Semua akun penting (GitHub, hosting, database, registrar, email) memakai 2FA
- [ ] Kode pemulihan 2FA tersimpan aman, dan runbook pemulihan bencana tersedia di luar sistem utama

```text
Periksa proyek ini terhadap checklist berikut satu per satu. Untuk setiap butir,
jawab: Sudah / Belum / Tidak relevan, beserta bukti (file dan baris) atau
alasannya. Jangan mengubah kode apa pun.
[tempel checklist]
```
