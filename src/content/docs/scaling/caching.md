---
title: Caching & CDN
description: Menyimpan hasil kerja agar tidak perlu dikerjakan ulang, cara termurah untuk mempercepat aplikasi.
sidebar:
  order: 2
---

**Cache** adalah tempat menyimpan salinan hasil yang sering diminta, supaya tidak perlu dihitung atau diambil ulang setiap kali.

## Lapisan cache

| Lapisan | Contoh | Cocok untuk |
|---|---|---|
| **Browser** | Header `Cache-Control` | Gambar, CSS, JS yang jarang berubah |
| **CDN** | Cloudflare, Vercel Edge | Halaman dan aset publik |
| **Aplikasi** | Redis, Upstash, Cloudflare KV, memori | Hasil query atau API yang mahal |
| **Database** | Materialized view | Laporan dan agregasi berat |

## Aturan penting

1. **Jangan cache data pribadi di cache bersama.** Kalau halaman "Profil Saya" milik pengguna A ter-cache di CDN, pengguna B bisa melihatnya. Halaman yang berisi data pengguna harus memakai `Cache-Control: private` atau `no-store`.
2. **Tentukan kapan cache kedaluwarsa** (TTL), dan cara membersihkannya saat data berubah (*invalidation*).
3. **Aset dengan nama berisi hash** (misalnya `app.3f9a2c.js`) aman di-cache sangat lama, karena nama file berubah setiap kali isinya berubah.

:::caution
"Ada dua hal tersulit dalam ilmu komputer: invalidasi cache dan memberi nama." Lelucon lama ini ada benarnya. Cache yang salah menampilkan data basi atau, lebih buruk, data milik orang lain. Mulailah dari cache untuk aset statis dan data publik saja.
:::
