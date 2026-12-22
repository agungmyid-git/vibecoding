---
title: "Langkah 1: Persiapan"
description: Menyiapkan akun, alat, dan folder proyek beserta file aturan AI sebelum menulis kode pertama.
sidebar:
  order: 1
---

Di langkah ini kita belum membangun apa pun. Kita menyiapkan "dapur" supaya pekerjaan berikutnya lancar dan aman.

## 1. Buat akun

Buat akun gratis di tiga layanan berikut. Pakai email yang sama supaya mudah diingat, dan aktifkan **verifikasi dua langkah (2FA)** di ketiganya.

- **[GitHub](https://github.com)**: tempat menyimpan kode dan riwayat perubahannya. Baca [Git & GitHub](/fondasi/git-github/).
- **[Cloudflare](https://dash.cloudflare.com/sign-up)**: tempat situsmu nanti online.
- **[Supabase](https://supabase.com)**: database, login admin, dan penyimpanan foto. Baru dipakai di langkah 5, tapi tidak ada salahnya daftar sekarang.

## 2. Pasang alat di komputer

| Alat | Untuk apa | Cara cek sudah terpasang |
|---|---|---|
| [Node.js](https://nodejs.org) versi LTS | Menjalankan Astro dan alat pengembangan | `node -v` di terminal |
| [Git](https://git-scm.com) | Mencatat setiap perubahan | `git --version` |
| Asisten AI pilihanmu | Menulis kode bersamamu | Ikuti panduan pemasangan alatnya |

Belum pernah memakai terminal? Baca [Terminal & alat kerja](/fondasi/terminal-dan-alat/) dulu. Kalau ragu, kamu juga bisa meminta asisten AI-mu memeriksa apakah semuanya sudah terpasang.

## 3. Siapkan folder proyek

Cara termudah: pakai **template proyek** yang sudah berisi file aturan AI, contoh `.env.example`, `.gitignore`, prompt pembuka, dan dokumen rencana kosong.

1. Unduh **[template-proyek.zip](/template-proyek.zip)** lalu ekstrak.
2. Ganti nama folder `proyek-baru` menjadi `katalog-warung` dan pindahkan ke tempat yang mudah ditemukan, misalnya `Documents/proyek`.
3. Buka folder itu dengan asisten AI-mu, lalu minta AI menyambungkannya ke GitHub:

```text
Jadikan folder ini repository Git, buat commit pertama, lalu bantu saya
membuat repository private bernama katalog-warung di GitHub dan push ke sana.
Jelaskan setiap langkah sebelum dijalankan.
```

Isi template juga bisa dilihat satu per satu di [GitHub](https://github.com/agungmyid-git/vibecoding/tree/main/template).

## 4. Lengkapi file aturan

Buka `AGENTS.md` (atau `CLAUDE.md`) dan isi bagian **Tentang proyek ini**:

```markdown
## Tentang proyek ini

- Nama: Katalog Warung Bu Sari
- Untuk siapa: pelanggan warung (kebanyakan buka dari HP) dan pemilik warung
- Tujuan: pelanggan bisa melihat produk dan harga, lalu memesan lewat WhatsApp
- Stack: Astro, Supabase (database, login, penyimpanan foto), Cloudflare Workers
- Bahasa tampilan: Bahasa Indonesia
- Pemilik proyek bukan programmer: jelaskan setiap langkah dengan bahasa sederhana
```

File ini akan dibaca AI setiap kali bekerja. Baca juga sisa isinya agar kamu tahu aturan apa saja yang akan dipatuhi AI.

## 5. Sesi pertama dengan AI

Buka asisten AI di folder proyek, lalu kirim prompt pembuka:

```text
Baca AGENTS.md di folder ini. Kita akan membangun katalog warung sesuai
bagian "Tentang proyek ini". Jangan menulis kode dulu.
1. Periksa apakah Node.js dan Git sudah terpasang dan versinya cukup.
2. Jelaskan dengan bahasa sederhana apa saja isi folder ini sekarang.
3. Sebutkan apa yang akan kita kerjakan di langkah berikutnya.
```

:::note[Cek sebelum lanjut]
- [ ] Akun GitHub, Cloudflare, dan Supabase sudah ada, dengan 2FA aktif
- [ ] `node -v` dan `git --version` menampilkan nomor versi
- [ ] Folder proyek sudah ada di komputer dan terhubung ke repository GitHub
- [ ] Bagian "Tentang proyek ini" di file aturan sudah terisi
- [ ] AI sudah membaca file aturan dan menjawab prompt pembuka
:::

Berikutnya: [Langkah 2: Rencana](/praktik/rencana/).
