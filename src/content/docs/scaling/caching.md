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

## Contoh pengaturan `Cache-Control`

| Jenis konten | Header yang disarankan |
|---|---|
| Aset dengan hash di nama file (`app.3f9a2c.js`) | `public, max-age=31536000, immutable` |
| Halaman HTML publik yang jarang berubah | `public, max-age=0, s-maxage=300` (CDN menyimpan 5 menit, browser selalu cek ulang) |
| Halaman berisi data pengguna (dasbor, profil) | `private, no-store` |
| Respons API publik (daftar produk) | `public, s-maxage=60, stale-while-revalidate=300` |
| Respons API dengan data pribadi | `private, no-store` |

`stale-while-revalidate` membuat CDN tetap menyajikan versi lama sambil mengambil versi baru di belakang layar, sehingga pengguna tidak pernah menunggu.

## Cache di tingkat aplikasi

Untuk hasil query atau panggilan API yang mahal, simpan hasilnya di cache key-value (Redis/Upstash, Cloudflare KV, atau memori untuk aplikasi kecil) dengan pola **cache-aside**:

```ts
async function ambilStatistik() {
  const kunci = 'statistik:beranda';
  const tersimpan = await cache.get(kunci);
  if (tersimpan) return JSON.parse(tersimpan);

  const hasil = await hitungStatistikDariDatabase(); // mahal
  await cache.set(kunci, JSON.stringify(hasil), { ttl: 300 }); // 5 menit
  return hasil;
}
```

Saat data berubah, hapus kuncinya (`cache.delete('statistik:beranda')`) agar hasil berikutnya dihitung ulang.

## Memeriksa apakah cache bekerja

Buka DevTools → Network, klik sebuah request, lalu lihat header respons:
- `cf-cache-status: HIT` (Cloudflare) atau `x-vercel-cache: HIT` berarti disajikan dari cache CDN
- `MISS` berarti diambil dari server
- `(disk cache)` atau `(memory cache)` di kolom Size berarti disajikan dari cache browser

```text
Tinjau strategi caching aplikasi ini. Untuk setiap route dan aset, tentukan
header Cache-Control yang tepat. Pastikan tidak ada halaman atau API berisi data
pengguna yang bisa ter-cache di CDN, dan jelaskan cara invalidasinya saat data berubah.
```
