---
title: Logging & monitoring
description: Mengetahui apa yang terjadi di aplikasimu, dan tahu ada masalah sebelum pengguna mengeluh.
sidebar:
  order: 1
---

Tanpa log dan monitoring, kamu buta. Kamu baru tahu aplikasi error saat pengguna mengirim pesan WhatsApp, dan kamu tidak punya petunjuk apa pun untuk mencari penyebabnya.

## Tiga pilar observability

| Pilar | Menjawab | Contoh alat |
|---|---|---|
| **Log** | Apa yang terjadi? | Log bawaan hosting, Axiom, Better Stack, Grafana Loki |
| **Metrik** | Seberapa banyak/cepat/sering? | Dasbor hosting, Grafana, Datadog |
| **Error tracking** | Error apa, di mana, berapa kali, pada siapa? | Sentry, Highlight, Rollbar |

Untuk memulai, cukup dua: **log bawaan hosting** dan **Sentry** (atau sejenisnya) untuk menangkap error di frontend dan backend.

## Log yang berguna

```js
// Kurang berguna
console.log('error');

// Berguna: terstruktur, ada konteks, tanpa data sensitif
console.error(JSON.stringify({
  level: 'error',
  pesan: 'Gagal membuat pesanan',
  userId: user.id,
  pesananId: draft.id,
  error: err.message,
  waktu: new Date().toISOString(),
}));
```

- Sertakan **konteks**: siapa, apa, kapan, ID terkait.
- **Jangan catat** password, token, isi kartu, NIK, atau data pribadi lengkap.
- Gunakan **level**: `debug`, `info`, `warn`, `error`.
- Catat juga **peristiwa keamanan**: login gagal berulang, akses ditolak, perubahan peran pengguna.

## Monitoring ketersediaan (uptime)

Gunakan layanan pemantau gratis (UptimeRobot, Better Stack, Cloudflare Health Checks) yang mengakses aplikasimu setiap beberapa menit dan mengirim notifikasi ke email atau Telegram saat aplikasi mati.

Buat endpoint khusus, misalnya `/api/health`, yang memeriksa apakah aplikasi dan database bisa dihubungi.

## Peringatan (alert)

Atur notifikasi untuk:
- Aplikasi tidak bisa diakses
- Lonjakan error 5xx
- Lonjakan pemakaian/tagihan
- Peristiwa keamanan yang mencurigakan

Jangan berlebihan. Terlalu banyak notifikasi membuatmu terbiasa mengabaikannya.

```text
Tambahkan Sentry ke proyek ini untuk frontend dan backend. Pastikan data
sensitif (password, token, header Authorization, cookie) disaring sebelum
dikirim. Tambahkan juga endpoint /api/health yang mengecek koneksi database.
```
