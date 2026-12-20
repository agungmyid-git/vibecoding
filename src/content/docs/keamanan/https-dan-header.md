---
title: HTTPS, cookie & header keamanan
description: Konfigurasi dasar yang membuat aplikasi lebih tahan serangan, sering cukup diatur sekali.
sidebar:
  order: 9
---

## HTTPS wajib

Semua aplikasi harus diakses lewat HTTPS. Hosting modern (Cloudflare, Vercel, Netlify) menyediakannya gratis dan otomatis. Pastikan:
- HTTP otomatis dialihkan ke HTTPS
- Tidak ada konten campuran (gambar atau script dari `http://`)
- Header **HSTS** aktif agar browser selalu memakai HTTPS

## Cookie sesi yang aman

| Atribut | Fungsi |
|---|---|
| `HttpOnly` | JavaScript tidak bisa membaca cookie, sehingga tidak bisa dicuri lewat XSS |
| `Secure` | Hanya dikirim lewat HTTPS |
| `SameSite=Lax` | Mengurangi risiko CSRF |
| Masa berlaku wajar | Sesi tidak berlaku selamanya |

:::caution
Hindari menyimpan token login di `localStorage`. Data di sana bisa dibaca oleh JavaScript apa pun yang berjalan di halaman, termasuk script hasil serangan XSS.
:::

## Header keamanan

| Header | Fungsi |
|---|---|
| `Content-Security-Policy` | Membatasi sumber script, gambar, dan lainnya. Pertahanan kuat terhadap XSS |
| `Strict-Transport-Security` | Memaksa HTTPS |
| `X-Content-Type-Options: nosniff` | Mencegah browser menebak jenis file |
| `X-Frame-Options: DENY` atau CSP `frame-ancestors` | Mencegah situsmu ditanam diam-diam di situs lain (clickjacking) |
| `Referrer-Policy: strict-origin-when-cross-origin` | Membatasi informasi URL yang bocor ke situs lain |
| `Permissions-Policy` | Mematikan akses kamera, mikrofon, lokasi kalau tidak dipakai |

Cek nilai situsmu di [securityheaders.com](https://securityheaders.com) dan [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory).

## CORS

CORS menentukan situs lain mana yang boleh memanggil API-mu dari browser. Jangan memakai `Access-Control-Allow-Origin: *` pada API yang memakai login. Sebutkan domain yang diizinkan secara eksplisit.

## Jangan ekspos yang tidak perlu

Pastikan hal-hal berikut **tidak bisa diakses publik**:
- `/.env`, `/.git/`, file backup (`.sql`, `.zip`)
- Halaman admin bawaan framework atau database tanpa proteksi
- Mode debug dan source map dengan informasi sensitif di produksi
- Dokumentasi API internal (Swagger) tanpa login
