---
title: Dasar-dasar database
description: Tabel, relasi, SQL vs NoSQL, dan kenapa pilihan database itu penting.
sidebar:
  order: 1
---

Database adalah jantung sebagian besar aplikasi. Kode bisa ditulis ulang, tapi data yang rusak atau hilang sering tidak bisa dikembalikan.

## Database relasional (SQL)

Data disimpan dalam **tabel** berisi **baris** dan **kolom**, mirip spreadsheet, tapi dengan aturan yang ketat.

**Tabel `siswa`**

| id | nama | kelas_id |
|---|---|---|
| 1 | Ani | 10 |
| 2 | Budi | 10 |

**Tabel `kelas`**

| id | nama | wali_guru_id |
|---|---|---|
| 10 | 7A | 3 |

- **Primary key** (`id`): penanda unik setiap baris.
- **Foreign key** (`kelas_id`): penghubung ke tabel lain. Database menjamin `kelas_id` selalu merujuk ke kelas yang benar-benar ada.
- **Relasi**: satu kelas punya banyak siswa (*one-to-many*). Satu siswa bisa ikut banyak ekstrakurikuler, dan satu ekskul punya banyak siswa (*many-to-many*, butuh tabel penghubung).

Contoh database relasional: **PostgreSQL**, **MySQL/MariaDB**, **SQLite**.

## SQL: bahasa untuk bertanya ke database

```sql
-- Ambil semua siswa kelas 7A
SELECT siswa.nama
FROM siswa
JOIN kelas ON kelas.id = siswa.kelas_id
WHERE kelas.nama = '7A'
ORDER BY siswa.nama;
```

Kamu tidak harus menulis SQL sendiri, tapi sebaiknya bisa **membacanya**. AI sangat pandai menjelaskan query SQL baris demi baris.

## Database dokumen (NoSQL)

Seperti **MongoDB** dan **Firestore**, data disimpan sebagai dokumen mirip JSON yang strukturnya lebih bebas. Cocok untuk data yang bentuknya sangat bervariasi, tapi lebih sulit menjaga konsistensi dan membuat laporan yang menghubungkan banyak jenis data.

:::tip[Rekomendasi]
Untuk sebagian besar aplikasi bisnis (pengguna, pesanan, produk, transaksi, absensi), **PostgreSQL** adalah pilihan default yang sangat baik. Hampir semua data bisnis bersifat relasional.
:::

## Jaminan yang diberikan database relasional

- **Constraint**: aturan seperti `NOT NULL` (wajib diisi), `UNIQUE` (tidak boleh sama, misalnya email), `CHECK` (misalnya harga ≥ 0).
- **Transaksi**: beberapa perubahan dijalankan sebagai satu kesatuan. Contoh: kurangi stok **dan** buat pesanan. Kalau salah satu gagal, keduanya dibatalkan. Tanpa transaksi, kamu bisa punya pesanan tanpa pengurangan stok.

```text
Untuk proses checkout, pastikan pengurangan stok dan pembuatan pesanan
berjalan dalam satu transaksi database, dan tangani kasus dua orang
membeli stok terakhir bersamaan.
```

## Database di cloud

Kamu tidak perlu mengelola server database sendiri. Layanan terkelola: **Supabase**, **Neon** (PostgreSQL), **PlanetScale** (MySQL/Postgres), **Cloudflare D1** dan **Turso** (SQLite). Mereka mengurus server, update keamanan, dan sering juga backup.
