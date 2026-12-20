---
title: API dan integrasi
description: Cara program saling berbicara, dan apa yang perlu diperhatikan saat aplikasimu memakai layanan pihak ketiga.
sidebar:
  order: 4
---

**API** (Application Programming Interface) adalah "menu" yang disediakan sebuah program agar program lain bisa memesan layanan darinya. Saat aplikasimu mengirim email lewat Resend, menerima pembayaran lewat Midtrans atau Xendit, atau memanggil model AI, kamu sedang memakai API.

## Anatomi panggilan API

```http
POST https://api.contoh.com/v1/orders
Authorization: Bearer sk_live_abc123...
Content-Type: application/json

{ "produk_id": 42, "jumlah": 2 }
```

- **Endpoint**: alamat yang dituju (`/v1/orders`)
- **Method**: jenis aksi (GET ambil, POST buat, PUT/PATCH ubah, DELETE hapus)
- **Header**: informasi tambahan, termasuk kunci akses (`Authorization`)
- **Body**: data yang dikirim, biasanya dalam format **JSON**

Jawaban dari API juga biasanya JSON:

```json
{ "id": "ord_789", "status": "pending", "total": 150000 }
```

## API key adalah uang dan identitasmu

API key adalah kata sandi yang membuktikan bahwa permintaan berasal dari akunmu. Siapa pun yang memegang key itu bisa:
- Memakai kuota berbayarmu (tagihan OpenAI atau Google Maps bisa mencapai jutaan rupiah dalam semalam)
- Mengakses data pelangganmu
- Mengirim email atas nama domainmu

Karena itu, API key rahasia **hanya boleh dipakai di backend**. Baca [Mengelola rahasia](/keamanan/rahasia-dan-api-key/).

:::note
Beberapa layanan memang menyediakan *publishable key* atau *anon key* yang memang dirancang untuk ditaruh di frontend (misalnya kunci publik Stripe atau anon key Supabase). Kunci seperti ini aman **hanya jika** pembatasan di sisi layanan sudah diatur. Baca dokumentasinya untuk membedakan mana kunci publik dan mana kunci rahasia.
:::

## Webhook: API yang terbalik

Kalau API adalah kamu yang bertanya ke layanan lain, **webhook** adalah layanan lain yang memberi tahu kamu. Contoh: payment gateway memanggil endpoint di servermu saat pembayaran berhasil.

Hal penting soal webhook:
- **Verifikasi tanda tangan.** Siapa pun bisa memanggil endpoint webhook-mu dan mengaku "pembayaran berhasil". Layanan resmi menyertakan tanda tangan (signature) yang wajib kamu periksa.
- **Idempoten.** Webhook bisa terkirim lebih dari sekali. Pastikan pesanan yang sama tidak diproses dua kali.
- **Jawab cepat.** Simpan dulu datanya, lalu proses di belakang layar.

## Rate limit dan kegagalan

Setiap API punya batas. Panggilan bisa gagal karena jaringan, server mereka sedang gangguan, atau kamu terlalu sering memanggil. Aplikasi yang baik:
- Menangani error dengan pesan yang jelas ke pengguna
- Mencoba ulang dengan jeda yang makin panjang (*exponential backoff*) untuk error sementara
- Memasang *timeout* agar aplikasi tidak menggantung selamanya

```text
Tambahkan penanganan error untuk semua panggilan ke API eksternal:
timeout 10 detik, retry maksimal 3 kali dengan exponential backoff untuk
error 429 dan 5xx, dan pesan error yang ramah untuk pengguna.
Jangan retry untuk error 4xx selain 429.
```
