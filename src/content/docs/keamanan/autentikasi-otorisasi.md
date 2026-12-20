---
title: Autentikasi & otorisasi
description: Memastikan setiap orang adalah siapa yang ia klaim, dan hanya bisa melakukan apa yang boleh ia lakukan.
sidebar:
  order: 3
---

Dua konsep yang sering tertukar:

- **Autentikasi (authentication)**: *Siapa kamu?* Dibuktikan dengan login.
- **Otorisasi (authorization)**: *Apa yang boleh kamu lakukan?* Dicek setiap kali ada aksi.

Banyak aplikasi sudah punya login yang benar, tapi otorisasinya bolong. Akibatnya pengguna yang sudah login bisa melihat atau mengubah data milik orang lain.

## Autentikasi: jangan buat sendiri

Gunakan layanan atau library login yang sudah teruji: Supabase Auth, Clerk, Auth.js, Better Auth, Firebase Auth, atau fitur bawaan framework seperti Laravel Breeze. Jangan minta AI "membuat sistem login dari nol" untuk aplikasi produksi.

Hal-hal yang ditangani dengan benar oleh layanan login yang baik:
- Password disimpan sebagai **hash** dengan algoritma khusus (bcrypt, argon2), bukan teks asli
- Sesi disimpan di cookie yang aman (`HttpOnly`, `Secure`, `SameSite`)
- Reset password dengan token sekali pakai yang kedaluwarsa
- Perlindungan dari percobaan login berulang (brute force)
- Opsi login sosial (Google) dan autentikasi dua faktor (2FA)

:::danger
Jangan pernah menyimpan password dalam bentuk teks asli atau dengan enkripsi yang bisa dibalik. Kalau database bocor, seluruh password pengguna ikut bocor, dan banyak orang memakai password yang sama di tempat lain.
:::

## Otorisasi: cek di server, di setiap aksi

### Kesalahan 1: Hanya menyembunyikan tombol
```jsx
{user.role === 'admin' && <button onClick={hapusSemua}>Hapus Semua</button>}
```
Menyembunyikan tombol bukan pengamanan. Penyerang bisa memanggil API `hapusSemua` langsung. **Server** harus mengecek peran pengguna sebelum menjalankan aksi.

### Kesalahan 2: Tidak mengecek kepemilikan (IDOR)
```js
// BERBAHAYA: siapa pun yang login bisa melihat pesanan siapa pun
app.get('/api/pesanan/:id', requireLogin, async (req, res) => {
  const pesanan = await db.pesanan.findById(req.params.id);
  res.json(pesanan);
});
```
```js
// AMAN: hanya pemilik pesanan
app.get('/api/pesanan/:id', requireLogin, async (req, res) => {
  const pesanan = await db.pesanan.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });
  if (!pesanan) return res.status(404).json({ error: 'Tidak ditemukan' });
  res.json(pesanan);
});
```
Celah ini disebut **IDOR** (Insecure Direct Object Reference) atau *Broken Access Control*, dan menempati peringkat pertama OWASP Top 10.

### Kesalahan 3: Mempercayai data peran dari client
```js
// BERBAHAYA: client mengirim { role: "admin" } saat daftar
await db.users.create({ ...req.body });
```
Hanya ambil field yang memang boleh diisi pengguna. Peran, saldo, status verifikasi, dan sejenisnya hanya boleh diubah oleh server.

## Model peran sederhana

Untuk kebanyakan aplikasi, cukup:
- Tabel `users` dengan kolom `role` (misalnya `admin`, `staf`, `anggota`)
- Satu fungsi pengecekan di server yang dipakai ulang di semua route
- Default: tolak, kecuali diizinkan secara eksplisit

## Uji sendiri

1. Buat dua akun: A dan B.
2. Login sebagai A, buat data, catat ID atau URL-nya.
3. Login sebagai B, buka URL data milik A. **Harus ditolak.**
4. Logout, lalu coba panggil API yang sama. **Harus ditolak (401).**
5. Login sebagai pengguna biasa, coba buka halaman dan API admin. **Harus ditolak (403).**

```text
Daftar semua route API dan server action di proyek ini dalam tabel:
nama route, method, apakah butuh login, peran yang diizinkan, dan apakah
kepemilikan data dicek. Tandai yang belum aman.
```
