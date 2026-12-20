---
title: AI sebagai rekan kerja
description: Memahami kekuatan dan kelemahan AI coding agar kamu bisa mengarahkannya dengan tepat.
sidebar:
  order: 1
---

AI coding modern sangat kuat. Ia bisa menulis ratusan baris kode dalam hitungan detik, menjelaskan konsep rumit, dan menemukan bug. Tapi ia punya sifat yang harus dipahami agar tidak menjebakmu.

## Apa yang AI kuasai

- Menulis kode untuk pola yang umum (formulir, halaman daftar, CRUD, login)
- Menerjemahkan deskripsi menjadi kode
- Menjelaskan kode, error, dan konsep
- Menulis tes, dokumentasi, dan skrip
- Mencari bug kalau diberi informasi yang cukup

## Di mana AI sering keliru

| Kelemahan | Contoh | Penangkalnya |
|---|---|---|
| **Halusinasi** | Memakai fungsi atau library yang tidak ada, atau versi yang sudah usang | Jalankan kodenya, cek dokumentasi resmi |
| **Terlalu ingin menyenangkan** | Bilang "sudah diperbaiki" padahal belum, atau menyetujui ide buruk | Selalu verifikasi sendiri, minta AI mengkritik |
| **Fokus sempit** | Memperbaiki satu bug sambil merusak bagian lain | Tes, Git, perubahan kecil |
| **Mengabaikan keamanan** | Menulis kode yang berjalan tapi tidak aman, karena kamu tidak memintanya | Minta review keamanan secara eksplisit |
| **Lupa konteks** | Di percakapan panjang, melupakan keputusan awal | File instruksi proyek, mulai sesi baru |
| **Jalan pintas** | Menonaktifkan tes yang gagal, menambahkan `any`, menangkap error lalu mendiamkannya | Baca diff, larang secara eksplisit |

:::caution[Waspadai perbaikan yang "menghilangkan" error]
Kalau kamu bilang "error ini muncul, tolong perbaiki", AI kadang membungkus kodenya dengan `try/catch` kosong sehingga error tidak lagi tampak. Masalahnya tidak hilang, hanya disembunyikan. Selalu tanyakan: **"Apa akar penyebabnya, dan kenapa perbaikan ini menyelesaikan akar itu?"**
:::

## Peranmu: arsitek, mandor, dan penguji

1. **Arsitek**: memutuskan apa yang dibangun, untuk siapa, dengan batasan apa.
2. **Mandor**: memecah pekerjaan menjadi tugas kecil, memberi instruksi jelas, memeriksa hasil.
3. **Penguji**: mencoba aplikasinya seperti pengguna sungguhan, termasuk pengguna yang iseng atau jahat.

AI mengerjakan bagian tukang. Kalau kamu melepaskan ketiga peran di atas, tidak ada yang mengerjakannya.

## Memilih alat

| Jenis alat | Contoh | Cocok untuk |
|---|---|---|
| Pembuat aplikasi di browser | Lovable, Bolt, v0, Replit | Prototipe cepat, belajar |
| Editor dengan AI | Cursor, Windsurf, VS Code + Copilot | Kerja harian pada kode |
| Agen di terminal | Claude Code, Codex CLI, Gemini CLI | Tugas besar lintas banyak file |
| Chat umum | Claude, ChatGPT, Gemini | Bertanya, belajar, merancang |

Seiring proyek berkembang, kebanyakan orang pindah dari pembuat aplikasi di browser ke editor atau agen, karena butuh kendali lebih atas kode, Git, dan deploy. Pastikan alat yang kamu pakai memungkinkan **ekspor kode ke GitHub**, supaya kamu tidak terkunci.
