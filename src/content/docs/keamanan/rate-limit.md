---
title: Rate limit & penyalahgunaan
description: Melindungi aplikasi dan dompetmu dari bot, spam, dan pemakaian berlebihan.
sidebar:
  order: 6
---

Begitu aplikasimu online, bot akan datang. Mereka mencoba login berulang kali, mendaftar akun palsu, mengirim spam lewat formulir kontak, dan memanggil endpoint mahal. Tanpa pembatasan, ini bisa membuat aplikasi lumpuh atau tagihan melonjak.

## Endpoint yang wajib dibatasi

| Endpoint | Risiko tanpa batas |
|---|---|
| Login | Tebak password (brute force) |
| Daftar akun | Akun palsu massal |
| Lupa password / kirim OTP | Spam email/SMS ke orang lain, tagihan SMS membengkak |
| Formulir kontak | Spam |
| Fitur AI (chat, ringkas, generate) | Biaya API AI melonjak |
| Pencarian dan ekspor data | Server kelebihan beban, data dikeruk (scraping) |
| Unggah file | Storage penuh |

## Cara membatasi

1. **Rate limit per pengguna atau IP.** Contoh: maksimal 5 percobaan login per 15 menit, 20 permintaan AI per jam per pengguna.
   - Di Cloudflare: fitur **Rate Limiting Rules** atau **WAF**
   - Di kode: library seperti `@upstash/ratelimit`, `express-rate-limit`, atau binding Rate Limiting di Cloudflare Workers
2. **CAPTCHA** untuk formulir publik: Cloudflare Turnstile (gratis, tanpa teka-teki gambar), hCaptcha, atau reCAPTCHA.
3. **Kuota per akun**: batas harian atau bulanan sesuai paket pengguna.
4. **Verifikasi email** sebelum fitur mahal bisa dipakai.
5. **Batas anggaran di penyedia layanan** (OpenAI, Anthropic, Twilio, Google Cloud) sebagai lapis terakhir.

:::caution
Rate limit yang hanya dilakukan di frontend (misalnya tombol dinonaktifkan selama 5 detik) tidak melindungi apa pun. Bot memanggil API langsung.
:::

```text
Tambahkan rate limiting di server untuk endpoint login, daftar, lupa password,
dan semua endpoint yang memanggil API AI. Gunakan batas per IP dan per user ID.
Kembalikan status 429 dengan pesan yang ramah. Jelaskan di mana data
penghitungnya disimpan agar tetap berfungsi kalau server lebih dari satu.
```
