---
title: Mengelola rahasia & API key
description: Di mana menyimpan kunci rahasia, cara mendeteksi kebocoran, dan apa yang harus dilakukan kalau sudah bocor.
sidebar:
  order: 2
---

**Rahasia** (secret) adalah segala sesuatu yang memberi akses: API key, password database, token, private key, kunci enkripsi. Kebocoran rahasia adalah penyebab paling umum aplikasi vibecoder diretas atau tagihannya membengkak.

## Tiga tempat rahasia sering bocor

### 1. Di kode frontend
Apa pun yang dikirim ke browser bisa dibaca siapa saja. Ini termasuk:
- Variabel dengan awalan `NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`, `REACT_APP_`, `EXPO_PUBLIC_`
- Key yang ditulis langsung di komponen React/Vue
- Key yang dimasukkan ke aplikasi HP (aplikasi bisa dibongkar)

### 2. Di repository Git
File `.env` yang lupa dimasukkan ke `.gitignore`, atau key yang ditulis langsung di kode lalu di-commit.

### 3. Di log dan pesan error
`console.log(process.env)` atau pesan error yang menampilkan string koneksi database.

## Pola yang benar

```text
Browser  ──(request tanpa rahasia)──▶  Backend kamu  ──(pakai API key)──▶  Layanan pihak ketiga
```

Frontend memanggil backend-mu sendiri. Backend yang memegang key dan memanggil layanan pihak ketiga. Backend juga yang memastikan pemanggilnya sah (sudah login, belum melebihi batas).

**Contoh salah** (key di frontend):
```js
// Komponen React - JANGAN
const res = await fetch('https://api.openai.com/v1/chat/completions', {
  headers: { Authorization: `Bearer ${import.meta.env.VITE_OPENAI_KEY}` },
  ...
});
```

**Contoh benar** (key di backend):
```js
// Frontend
const res = await fetch('/api/ringkas', { method: 'POST', body: JSON.stringify({ teks }) });

// Backend (route server) - key hanya ada di sini
const user = await getUserFromSession(request);
if (!user) return new Response('Unauthorized', { status: 401 });
const res = await fetch('https://api.openai.com/v1/...', {
  headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
});
```

## Penyimpanan rahasia

| Lingkungan | Tempat menyimpan |
|---|---|
| Komputer sendiri | File `.env` (masuk `.gitignore`) |
| Hosting (Vercel, Netlify, Cloudflare, dll.) | Menu Environment Variables / Secrets di dasbor |
| GitHub Actions | Settings → Secrets and variables → Actions |
| Tim | Password manager (Bitwarden, 1Password) atau secret manager |

## Batasi dampak kalau bocor

- **Batasi izin key.** Banyak layanan memungkinkan key dengan izin terbatas (hanya baca, hanya satu fitur).
- **Batasi domain/IP.** Key Google Maps dan sejenisnya bisa dibatasi hanya untuk domainmu.
- **Pasang batas pemakaian dan peringatan tagihan** di setiap layanan berbayar (OpenAI, Anthropic, Google Cloud, AWS).
- **Gunakan key berbeda** untuk pengembangan dan produksi.

## Deteksi kebocoran

- Aktifkan **Secret scanning** dan **Push protection** di GitHub (Settings → Code security). GitHub akan menolak push yang mengandung key yang dikenali.
- Pindai repo dengan alat seperti `gitleaks`:
  ```bash
  npx gitleaks detect --source . -v
  ```
- Cari di kode hasil build: buka situsmu, tekan F12 → Sources, lalu cari teks `key`, `secret`, `sk_`, `token`.

## Kalau sudah bocor

:::danger[Lakukan segera, dengan urutan ini]
1. **Cabut (revoke/rotate) key** di dasbor layanan terkait. Ini langkah terpenting.
2. Buat key baru dan simpan di tempat yang benar.
3. Periksa log pemakaian layanan untuk aktivitas mencurigakan.
4. Hapus key dari kode. Menghapus dari riwayat Git (misalnya dengan `git filter-repo`) bagus, tapi **tidak menggantikan langkah 1**, karena key mungkin sudah disalin orang.
5. Kalau ada data pengguna yang mungkin terakses, baca kewajibanmu di [Data pribadi & UU PDP](/keamanan/data-pribadi/).
:::
