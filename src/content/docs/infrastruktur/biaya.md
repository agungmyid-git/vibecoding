---
title: Biaya & menghindari tagihan kejutan
description: Memahami model harga layanan cloud dan cara mencegah tagihan membengkak.
sidebar:
  order: 5
---

Cerita tagihan cloud puluhan juta rupiah dalam semalam bukan mitos. Biasanya penyebabnya: key bocor, bot, loop tak berujung di kode, atau fitur yang ternyata mahal saat dipakai banyak orang.

## Model harga yang umum

| Model | Contoh | Risiko |
|---|---|---|
| **Gratis dengan batas** | Paket free Supabase, Cloudflare, Vercel | Aplikasi berhenti atau dibatasi saat batas tercapai |
| **Per pemakaian** | API AI (per token), serverless (per permintaan/durasi), storage (per GB), bandwidth | Tagihan bisa naik tanpa batas |
| **Langganan tetap** | VPS, paket Pro | Bisa diprediksi |

## Pencegahan

1. **Pasang peringatan dan batas anggaran** di setiap layanan berbayar: OpenAI, Anthropic, Google Cloud, AWS, Vercel, dan lainnya. Banyak yang menyediakan *hard limit* atau *spend cap*.
2. **Lindungi endpoint mahal** dengan login dan [rate limit](/keamanan/rate-limit/).
3. **Waspadai loop.** Contoh klasik: kode React yang memanggil API di setiap render, atau fungsi yang memicu dirinya sendiri lewat webhook.
4. **Kompres dan cache** gambar serta aset agar bandwidth hemat.
5. **Pantau pemakaian** mingguan di dasbor setiap layanan, terutama minggu-minggu awal setelah rilis.
6. **Hapus sumber daya yang tidak dipakai**: database percobaan, bucket lama, server tes.

Untuk fitur AI di dalam aplikasi, baca juga [Mengendalikan biaya AI](/lanjutan/biaya-ai/).

## Hitung kasar sebelum rilis

```text
Perkirakan biaya bulanan aplikasi ini untuk 100, 1.000, dan 10.000 pengguna aktif.
Asumsikan setiap pengguna [jelaskan pola pemakaian]. Rinci per layanan
(hosting, database, storage, email, API AI) dan tandai komponen yang
biayanya paling cepat naik.
```

:::tip
Banyak aplikasi kecil bisa berjalan gratis atau sangat murah selama bertahun-tahun di paket gratis Cloudflare, Supabase, atau Vercel. Kuncinya adalah memahami batasnya dan apa yang terjadi saat batas itu terlampaui.
:::
