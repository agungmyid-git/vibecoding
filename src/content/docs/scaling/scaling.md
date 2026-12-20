---
title: "Scaling: siap menampung banyak pengguna"
description: Kapan perlu memikirkan skala, apa saja yang biasanya menjadi hambatan, dan langkah-langkah bertahap.
sidebar:
  order: 3
---

**Scaling** adalah kemampuan aplikasi melayani lebih banyak pengguna tanpa melambat atau tumbang.

## Jangan terlalu dini

Kebanyakan aplikasi tidak pernah punya masalah skala. Yang mereka punya adalah masalah **performa** (kode atau query yang tidak efisien) dan masalah **mendapatkan pengguna**. Aplikasi monolit sederhana di hosting modern dengan database terkelola dan index yang benar bisa melayani **puluhan ribu pengguna aktif**.

Jangan membangun microservices, Kubernetes, atau arsitektur rumit "untuk berjaga-jaga". Kompleksitas itu ada harganya: lebih banyak yang bisa rusak dan lebih sulit di-troubleshoot.

## Hambatan yang biasa muncul, berurutan

1. **Query database lambat** → index, perbaiki N+1, ambil seperlunya
2. **Aset besar** → kompres gambar, CDN, cache
3. **Koneksi database habis** → di serverless, setiap fungsi bisa membuka koneksi sendiri. Gunakan *connection pooler* (Supavisor/PgBouncer, Neon pooler, Cloudflare Hyperdrive)
4. **Pekerjaan berat menahan permintaan** → antrean (queue) dan proses latar
5. **Database kewalahan membaca** → cache, *read replica*
6. **Batas paket hosting/database** → naik paket (*vertical scaling*)
7. **Satu server tidak cukup** → tambah instance (*horizontal scaling*). Aplikasi harus **stateless**: sesi dan file tidak disimpan di memori/disk server, tapi di database, cache bersama, atau object storage

## Vertical vs horizontal

- **Vertical**: server lebih besar (CPU/RAM lebih banyak). Mudah, tapi ada batasnya.
- **Horizontal**: lebih banyak server yang berbagi beban. Lebih tahan gangguan, tapi butuh aplikasi yang stateless dan *load balancer*. Platform serverless melakukan ini otomatis.

## Uji beban

Sebelum acara besar (peluncuran, promo, pendaftaran serentak), uji dengan alat seperti **k6** atau **Artillery** di lingkungan staging, bukan produksi.

```text
Tulis skrip k6 untuk menguji alur [login → lihat produk → checkout] dengan
naik bertahap sampai 200 pengguna bersamaan. Jelaskan cara membaca hasilnya
dan metrik apa yang menandakan bottleneck.
```

## Ketahanan (resilience)

Skala juga berarti tetap berjalan saat sebagian sistem bermasalah:
- **Timeout** di setiap panggilan ke layanan luar
- **Retry dengan backoff** untuk error sementara
- **Degradasi yang anggun**: kalau fitur rekomendasi mati, halaman produk tetap tampil
- **Antrean** agar lonjakan tidak langsung menghantam database
