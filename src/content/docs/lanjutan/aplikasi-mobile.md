---
title: Aplikasi mobile
description: Pilihan cara membuat aplikasi HP, perbedaannya dengan aplikasi web, dan hal-hal yang perlu diperhatikan sebelum rilis ke Play Store dan App Store.
sidebar:
  order: 2
---

Banyak ide aplikasi lahir dengan bayangan "nanti ada di Play Store". Sebelum memutuskan, pahami dulu pilihannya, karena aplikasi mobile punya tantangan tambahan dibanding aplikasi web.

## Empat pilihan

| Pilihan | Penjelasan | Cocok untuk |
|---|---|---|
| **Web responsif** | Situs web biasa yang tampil baik di HP | Sebagian besar kebutuhan. Mulailah dari sini |
| **PWA (Progressive Web App)** | Web yang bisa "dipasang" ke layar utama, bisa bekerja sebagian saat offline, dan mengirim notifikasi | Aplikasi sederhana yang ingin terasa seperti aplikasi tanpa lewat toko aplikasi |
| **Cross-platform** | Satu kode untuk Android dan iOS: **React Native (Expo)**, **Flutter**, atau **Capacitor** (membungkus aplikasi web) | Butuh fitur perangkat (kamera, GPS, notifikasi andal) atau kehadiran di toko aplikasi |
| **Native** | Kotlin (Android) dan Swift (iOS), dua kode terpisah | Aplikasi yang sangat bergantung pada performa atau fitur khusus sistem |

:::tip
Untuk vibecoder, urutan yang disarankan: **web responsif → PWA → Expo (React Native)**. Expo sangat populer, AI fasih menulisnya, dan proses build serta rilisnya banyak dibantu layanan EAS.
:::

## Yang berbeda dari aplikasi web

### Kode aplikasi ada di tangan pengguna
Aplikasi HP bisa dibongkar. **Rahasia apa pun yang ditanam di aplikasi bisa diambil.** Prinsipnya sama dengan frontend web: API key rahasia tetap harus di backend.

### Pembaruan tidak instan
Di web, deploy langsung dirasakan semua pengguna. Di HP, pengguna harus memperbarui aplikasinya, dan banyak yang menundanya berbulan-bulan. Akibatnya:
- **Backend harus tetap melayani versi aplikasi lama.** Jangan mengubah format API secara tiba-tiba. Gunakan versi API (`/v1/`, `/v2/`).
- Siapkan mekanisme **"wajib update"** untuk perbaikan keamanan penting.
- Expo menyediakan **update OTA (over-the-air)** untuk perubahan JavaScript tanpa melalui review toko, tapi tetap ada batasannya sesuai kebijakan toko aplikasi.

### Penyimpanan di perangkat
- Token login disimpan di **penyimpanan aman** (Keychain di iOS, Keystore di Android; di Expo: `expo-secure-store`), bukan di penyimpanan biasa.
- Jangan simpan data sensitif di cache atau log perangkat.

### Kondisi jaringan
Pengguna HP sering berpindah sinyal atau offline. Tangani loading, timeout, dan coba ulang dengan baik. Pertimbangkan mode offline untuk fitur inti.

### Izin perangkat
Minta izin (kamera, lokasi, kontak) **hanya saat dibutuhkan** dan jelaskan alasannya. Meminta semua izin di awal membuat pengguna curiga dan bisa ditolak saat review toko.

## Rilis ke toko aplikasi

| | Google Play | Apple App Store |
|---|---|---|
| Biaya akun developer | Sekali bayar | Tahunan |
| Review | Umumnya cepat, tapi akun baru punya syarat pengujian tertutup | Lebih ketat, bisa ditolak dengan alasan desain atau kebijakan |
| Wajib | Kebijakan privasi, formulir keamanan data | Kebijakan privasi, label privasi, fitur hapus akun di dalam aplikasi |

Periksa ketentuan terbaru di Google Play Console dan App Store Connect, karena kebijakannya sering berubah.

Persiapan umum:
- **Kebijakan privasi** yang bisa diakses publik (lihat [Data pribadi & UU PDP](/keamanan/data-pribadi/))
- **Fitur hapus akun** dari dalam aplikasi (diwajibkan Apple, dan Google juga mensyaratkan cara menghapus akun)
- Ikon, tangkapan layar, dan deskripsi
- Akun uji untuk reviewer kalau aplikasimu memakai login
- Pembayaran barang digital di dalam aplikasi umumnya **wajib memakai sistem pembayaran toko** (in-app purchase). Barang fisik dan jasa di dunia nyata boleh memakai payment gateway biasa

```text
Saya ingin aplikasi [deskripsi] tersedia di HP. Bandingkan pilihan web responsif,
PWA, dan Expo untuk kasus saya: fitur perangkat yang dibutuhkan, biaya, proses rilis,
dan cara pembaruan. Rekomendasikan satu dengan alasannya.
```
