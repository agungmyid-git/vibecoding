---
title: Aturan akses data (RLS)
description: Row Level Security di Supabase dan Security Rules di Firebase, penyebab kebocoran data nomor satu pada aplikasi vibecoder.
sidebar:
  order: 3
---

Supabase dan Firebase memungkinkan frontend mengakses database secara langsung. Ini praktis, tapi artinya **kunci yang ada di browser (anon key/config) dimiliki oleh semua orang**. Satu-satunya yang melindungi datamu adalah **aturan akses** di sisi database.

:::danger[Yang terjadi kalau aturan tidak diatur]
Siapa pun bisa membuka DevTools, mengambil URL dan anon key dari kode situsmu, lalu menjalankan query ke databasemu: membaca seluruh data pengguna, mengubah harga, bahkan menghapus semua tabel. Sudah banyak aplikasi buatan AI yang bocor dengan cara persis seperti ini.
:::

## Supabase: Row Level Security (RLS)

RLS adalah fitur PostgreSQL yang menentukan **baris mana yang boleh dibaca atau diubah** oleh setiap pengguna.

### Langkah 1: Aktifkan RLS di setiap tabel

```sql
ALTER TABLE catatan ENABLE ROW LEVEL SECURITY;
```

Setelah RLS aktif dan belum ada policy, **semua akses lewat anon key ditolak**. Itu kondisi aman. Lalu buka akses seperlunya.

### Langkah 2: Tulis policy

```sql
-- Pengguna hanya bisa melihat catatan miliknya sendiri
CREATE POLICY "lihat catatan sendiri" ON catatan
  FOR SELECT TO authenticated
  USING ( (select auth.uid()) = user_id );

-- Pengguna hanya bisa membuat catatan atas namanya sendiri
CREATE POLICY "buat catatan sendiri" ON catatan
  FOR INSERT TO authenticated
  WITH CHECK ( (select auth.uid()) = user_id );

-- Mengubah dan menghapus: hanya milik sendiri
CREATE POLICY "ubah catatan sendiri" ON catatan
  FOR UPDATE TO authenticated
  USING ( (select auth.uid()) = user_id )
  WITH CHECK ( (select auth.uid()) = user_id );

CREATE POLICY "hapus catatan sendiri" ON catatan
  FOR DELETE TO authenticated
  USING ( (select auth.uid()) = user_id );
```

### Hal yang perlu diwaspadai

- **`service_role` key melewati semua RLS.** Key ini hanya boleh ada di server, tidak pernah di frontend.
- **Policy `USING (true)`** berarti terbuka untuk semua. Pastikan itu memang disengaja, misalnya untuk data katalog publik yang hanya bisa dibaca.
- **Kolom `role` di tabel profil** yang bisa diubah pengguna sendiri lewat policy UPDATE, sehingga siapa pun bisa menjadikan dirinya admin.
- **Storage bucket** juga punya policy sendiri. Bucket "public" bisa dibaca siapa pun yang tahu URL-nya.
- **View dan function** bisa melewati RLS kalau tidak diatur dengan benar (misalnya `SECURITY DEFINER`).
- Gunakan **Security Advisor** di dasbor Supabase. Ia menandai tabel tanpa RLS dan masalah umum lainnya.

## Firebase: Security Rules

Mode "test" Firebase membuka database untuk semua orang selama 30 hari. Banyak aplikasi lupa menggantinya.

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /catatan/{catatanId} {
      allow read, update, delete: if request.auth != null
        && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null
        && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

Gunakan **Rules Playground** di konsol Firebase untuk menguji aturan sebelum dipublikasikan.

## Uji aturan aksesmu

1. Buat dua akun, A dan B.
2. Sebagai A, buat data.
3. Sebagai B, coba baca, ubah, dan hapus data A lewat aplikasi **dan** lewat query langsung (misalnya dengan menjalankan kode di Console DevTools memakai client Supabase).
4. Tanpa login, coba hal yang sama.

```text
Audit semua tabel dan storage bucket di proyek Supabase ini. Untuk setiap tabel,
tunjukkan apakah RLS aktif dan apa saja policy-nya. Jelaskan dalam bahasa
sederhana siapa yang bisa membaca, membuat, mengubah, dan menghapus data.
Tandai policy yang terlalu longgar dan tabel yang tidak punya RLS.
```
