---
title: Validasi input & injeksi
description: Mencegah SQL injection, XSS, unggahan berbahaya, dan kebocoran lewat pesan error.
sidebar:
  order: 4
---

Setiap data yang masuk dari luar (formulir, URL, header, file, webhook, bahkan jawaban AI) harus dianggap berpotensi berbahaya sampai terbukti aman.

## Validasi di server dengan skema

Cara paling rapi adalah mendefinisikan **skema**: bentuk data yang diizinkan. Di TypeScript, library populernya **Zod** atau **Valibot**.

```ts
import { z } from 'zod';

const DaftarSchema = z.object({
  nama: z.string().trim().min(2).max(100),
  email: z.string().email().max(254),
  umur: z.number().int().min(13).max(120),
});

// Di route server
const hasil = DaftarSchema.safeParse(await request.json());
if (!hasil.success) {
  return Response.json({ error: 'Data tidak valid' }, { status: 400 });
}
const data = hasil.data; // hanya field yang ada di skema
```

Prinsipnya: **daftar putih (allowlist), bukan daftar hitam.** Tentukan apa yang boleh, tolak sisanya.

## SQL injection

Terjadi saat input pengguna digabung langsung ke perintah SQL.

```js
// BERBAHAYA
db.query(`SELECT * FROM users WHERE email = '${email}'`);
// Input: ' OR '1'='1  → mengembalikan semua pengguna
```
```js
// AMAN: parameterized query
db.query('SELECT * FROM users WHERE email = $1', [email]);
```

ORM dan query builder (Prisma, Drizzle, Eloquent) aman secara default, **kecuali** kamu memakai fungsi "raw" dengan penggabungan teks.

## XSS (Cross-Site Scripting)

Terjadi saat input pengguna ditampilkan sebagai HTML, sehingga penyerang bisa menyisipkan JavaScript yang berjalan di browser pengguna lain (misalnya mencuri sesi login).

- React, Vue, Svelte, dan Astro secara default **meng-escape** teks, jadi aman.
- Bahaya muncul saat memakai `dangerouslySetInnerHTML`, `v-html`, `{@html}`, `innerHTML`, atau menampilkan Markdown/HTML dari pengguna.
- Kalau memang harus menampilkan HTML dari pengguna, bersihkan dulu dengan **DOMPurify**.
- Tambahkan header **Content-Security-Policy** sebagai lapisan pertahanan kedua.

## CSRF

Terjadi saat situs jahat membuat browser korban mengirim permintaan ke aplikasimu dengan cookie login korban. Pencegahan:
- Cookie sesi dengan `SameSite=Lax` atau `Strict`
- Token CSRF untuk formulir (banyak framework menyediakannya otomatis)
- Jangan memakai GET untuk aksi yang mengubah data

## Unggahan file

- Batasi **ukuran** (misalnya maksimal 5 MB)
- Batasi **jenis** berdasarkan isi file, bukan hanya ekstensi namanya
- **Ganti nama file** dengan nama acak buatan server
- Simpan di **object storage** (S3, R2, Supabase Storage), bukan di folder yang bisa menjalankan kode
- Gambar dari pengguna sebaiknya diproses ulang (resize) untuk membuang metadata dan konten tersembunyi
- File privat disajikan lewat **signed URL** yang kedaluwarsa

## SSRF dan path traversal

- **SSRF**: kalau aplikasimu mengambil URL yang diberikan pengguna (misalnya "impor dari link"), penyerang bisa menyuruh servermu mengakses alamat internal. Batasi domain yang diizinkan.
- **Path traversal**: kalau nama file dari pengguna dipakai untuk membaca file di server, input seperti `../../.env` bisa membaca file rahasia. Jangan pernah memakai input pengguna langsung sebagai path.

## Pesan error

Pengguna cukup melihat pesan umum. Detail teknis (stack trace, query SQL, nama tabel, versi server) hanya masuk log server.

```text
Periksa semua endpoint di proyek ini: pastikan setiap input divalidasi dengan
skema Zod di server, semua query database memakai parameter, tidak ada
HTML dari pengguna yang dirender tanpa disanitasi, dan pesan error ke
pengguna tidak membocorkan detail teknis.
```
