---
title: Migrasi & backup
description: Mengubah struktur database dengan aman, dan memastikan data bisa dipulihkan saat terjadi bencana.
sidebar:
  order: 4
---

## Migrasi: version control untuk database

Kode punya Git. Database punya **migrasi**: file berurutan yang mencatat setiap perubahan struktur.

```text
migrations/
  20260115_buat_tabel_siswa.sql
  20260120_tambah_kolom_nisn.sql
  20260202_buat_tabel_absensi.sql
```

Kenapa penting:
- Struktur database di laptop, staging, dan produksi dijamin sama
- Perubahan tercatat dan bisa ditinjau
- Database bisa dibangun ulang dari nol

Alat umum: Supabase CLI (`supabase migration new`), Prisma Migrate, Drizzle Kit, Laravel Migrations, Alembic (Python).

:::caution
Jangan mengubah struktur database produksi dengan mengklik-klik di dasbor. Perubahan seperti itu tidak tercatat dan sulit diulang. Selalu lewat file migrasi.
:::

## Migrasi yang aman di produksi

Beberapa perubahan berisiko merusak atau menghapus data:

| Perubahan | Risiko | Cara aman |
|---|---|---|
| Menghapus kolom/tabel | Data hilang permanen | Backup dulu, pastikan kode sudah tidak memakainya |
| Mengganti nama kolom | Kode lama langsung error | Tambah kolom baru → salin data → ubah kode → hapus kolom lama |
| Menambah kolom `NOT NULL` | Gagal kalau sudah ada data | Beri nilai default |
| Mengubah tipe data | Data bisa terpotong atau gagal dikonversi | Uji di salinan data dulu |

```text
Sebelum menjalankan migrasi ini, jelaskan: apakah ada data yang bisa hilang
atau rusak? Apakah aplikasi versi lama akan error selama proses deploy?
Bagaimana cara membatalkannya (rollback)?
```

## Backup

Prinsip yang dipegang para profesional: **backup yang belum pernah diuji pemulihannya belum bisa disebut backup.**

### Aturan 3-2-1
- **3** salinan data
- di **2** jenis media/layanan berbeda
- **1** salinan di lokasi terpisah (layanan atau akun lain)

### Praktik
- Cek apakah penyedia database-mu melakukan backup otomatis, seberapa sering, dan berapa lama disimpan. Paket gratis sering punya backup terbatas atau tidak ada sama sekali.
- **Point-in-time recovery (PITR)** memungkinkan pemulihan ke detik tertentu. Sangat berguna saat ada data terhapus tidak sengaja.
- Buat juga backup mandiri secara berkala, misalnya dengan `pg_dump` terjadwal ke object storage terpisah.
- **Latih pemulihan** minimal sekali: pulihkan backup ke database baru dan pastikan aplikasinya jalan.
- File unggahan pengguna (gambar, dokumen) juga perlu dibackup, bukan hanya database.

Rencana yang lebih menyeluruh (RPO, RTO, runbook, latihan pemulihan) ada di [Backup & pemulihan bencana](/lanjutan/pemulihan-bencana/).

## Pisahkan lingkungan

Jangan pernah mengembangkan atau menguji langsung di database produksi. Minimal punya dua database: **pengembangan** dan **produksi**. Lihat [Lingkungan](/infrastruktur/lingkungan/).
