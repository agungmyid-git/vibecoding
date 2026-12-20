---
title: Terminal & alat kerja developer
description: Terminal, editor kode, package manager, dan environment variable, dijelaskan untuk pemula.
sidebar:
  order: 5
---

Alat vibecoding berbasis browser menyembunyikan banyak hal. Begitu proyekmu serius, kamu akan berhadapan dengan alat-alat berikut. Jangan takut, kamu cukup memahami konsepnya.

## Terminal

Terminal (Command Prompt, PowerShell, atau Terminal di Mac/Linux) adalah cara memberi perintah ke komputer lewat teks. Perintah dasar yang sering muncul:

| Perintah | Fungsi |
|---|---|
| `cd nama-folder` | Masuk ke folder |
| `ls` (Mac/Linux) atau `dir` (Windows) | Melihat isi folder |
| `npm install` | Mengunduh semua library yang dibutuhkan proyek |
| `npm run dev` | Menjalankan aplikasi di komputer sendiri untuk dicoba |
| `npm run build` | Menyiapkan aplikasi untuk dirilis |
| `git status` | Melihat file apa saja yang berubah |

:::danger
Jangan menjalankan perintah yang tidak kamu pahami, terutama yang mengandung `rm -rf`, `sudo`, `curl ... | bash`, atau `del /s`. Kalau AI menyarankannya, tanyakan dulu apa efeknya. Agen AI yang punya akses terminal sebaiknya diatur agar meminta izin sebelum menjalankan perintah yang menghapus atau mengubah sistem.
:::

## Editor kode

VS Code adalah editor gratis yang paling populer. Cursor, Windsurf, dan editor sejenis dibangun di atasnya dengan tambahan AI. Fitur yang perlu kamu kenali:
- **Explorer**: daftar file proyek
- **Pencarian global** (Ctrl+Shift+F): mencari teks di seluruh proyek
- **Terminal terintegrasi** (Ctrl+`)
- **Source Control**: tampilan Git untuk melihat perubahan

## Package manager dan dependensi

Hampir tidak ada aplikasi yang ditulis dari nol. Kita memakai **library** (paket kode buatan orang lain). Package manager seperti `npm`, `pnpm`, `pip` (Python), atau `composer` (PHP) mengunduh dan mengelola paket-paket ini.

- `package.json` berisi daftar paket yang dibutuhkan.
- `package-lock.json` mencatat versi persisnya. **File ini harus ikut disimpan di Git.**
- Folder `node_modules` berisi paket yang sudah diunduh. Ukurannya besar dan **tidak boleh** masuk Git.

Setiap paket adalah kode orang lain yang berjalan di aplikasimu. Baca [Keamanan dependensi](/keamanan/dependensi/).

## Environment variable

Environment variable adalah pengaturan yang disimpan **di luar kode**, misalnya alamat database atau API key. Saat dikembangkan di komputer sendiri, biasanya ditaruh di file `.env`:

```bash
DATABASE_URL=postgres://user:password@host:5432/db
RESEND_API_KEY=re_xxxxxxxx
```

Aturannya:
- File `.env` **wajib** masuk `.gitignore` agar tidak ikut ter-upload ke GitHub.
- Buat file `.env.example` berisi nama variabelnya saja (tanpa nilai) sebagai panduan.
- Di hosting, nilai yang sama diisi lewat dasbor pengaturan, bukan lewat file.

## Localhost

Saat menjalankan `npm run dev`, aplikasimu bisa dibuka di `http://localhost:3000`. **Localhost** berarti "komputer ini sendiri". Hanya kamu yang bisa membukanya. Untuk dipakai orang lain, aplikasi harus di-deploy ke server (lihat [Hosting](/infrastruktur/hosting/)).
