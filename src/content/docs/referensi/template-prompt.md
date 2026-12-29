---
title: Pustaka prompt siap salin
description: Kumpulan prompt untuk setiap tahap, dikelompokkan menurut kebutuhan, dari memulai proyek, membangun fitur, memperbaiki bug, cek keamanan, sampai rilis dan perawatan.
sidebar:
  order: 2
---

Tekan ikon salin di pojok kanan atas setiap kotak, ganti bagian dalam `[kurung siku]`, lalu kirim ke AI. Prompt-prompt ini paling efektif kalau proyekmu sudah punya [file aturan](/mulai/pakai-bersama-ai/), karena AI akan membaca aturan proyekmu lebih dulu.

**Lompat ke:** [Memulai](#memulai-dan-merencanakan) · [Membangun](#membangun-fitur) · [Memahami](#memahami-kode) · [Memperbaiki bug](#memperbaiki-bug) · [Tes](#tes) · [Keamanan](#cek-keamanan) · [Database](#database) · [Git](#git-dan-github) · [Merapikan](#merapikan-kode) · [Rilis](#rilis) · [Setelah online](#setelah-online) · [Belajar](#belajar-dan-mencatat)

## Memulai dan merencanakan

### Menajamkan ide

```text
Saya ingin membuat [deskripsi aplikasi] untuk [pengguna].
Saya bukan programmer. Sebelum menulis kode:
1. Ajukan pertanyaan untuk memperjelas kebutuhan saya
2. Usulkan fitur MVP dan apa yang sebaiknya ditunda
3. Rekomendasikan tumpukan teknologi yang populer dan matang, dengan alasannya
4. Sebutkan risiko keamanan dan hukum yang perlu saya perhatikan
```

### Menulis dokumen rencana

```text
Berdasarkan diskusi kita, tulis docs/rencana.md berisi: tujuan dan pengguna,
fitur MVP, fitur yang ditunda, alur pengguna langkah demi langkah, data yang
disimpan, risiko keamanan, dan tahapan kerja. Bahasa sederhana. Tunjukkan
dulu sebelum disimpan.
```

### Membuat file aturan proyek

```text
Buat file AGENTS.md (atau CLAUDE.md) untuk proyek ini berisi: ringkasan
proyek, stack, perintah penting, struktur folder, dan aturan wajib (keamanan,
pengujian, gaya kode, larangan). Ambil informasinya dari kode yang ada.
```

### Melanjutkan proyek setelah lama ditinggal

```text
Saya kembali ke proyek ini setelah [lama waktu]. Baca file aturan, README,
dan riwayat commit terakhir. Ringkas: apa yang sudah jadi, apa yang setengah
jadi, dan apa langkah paling masuk akal berikutnya. Jangan ubah apa pun.
```

## Membangun fitur

### Fitur baru

```text
Fitur: [nama]
Tujuan: [untuk apa, siapa penggunanya]
Perilaku yang diharapkan: [...]
Kasus tepi: [...]
Siapa yang boleh mengakses: [...]
Batasan: jangan tambah dependensi baru; jangan ubah file di luar [...].
Kriteria selesai: [...], tes ditulis dan lulus, lint dan build lulus.
Jelaskan rencanamu dulu sebelum menulis kode.
```

### Dari sketsa atau screenshot

```text
Ini [sketsa/screenshot] halaman [nama] yang saya mau (terlampir).
Ikuti susunannya, tapi pakai gaya komponen yang sudah ada di proyek.
Rancang untuk HP lebih dulu. Tanyakan dulu bagian yang kurang jelas.
```

### Memikirkan kasus tepi

```text
Sebelum mengerjakan, buat daftar edge case dan skenario penyalahgunaan
untuk fitur ini, lalu jelaskan bagaimana masing-masing akan ditangani.
```

### Membandingkan pilihan

```text
Jangan tulis kode dulu. Beri 2–3 cara untuk [masalah], bandingkan kelebihan,
kekurangan, biaya, dan risikonya, lalu rekomendasikan satu dengan alasannya.
```

## Memahami kode

### Menjelaskan kode

```text
Jelaskan [file/fungsi] ini untuk orang non-IT: apa fungsinya, bagaimana data
mengalir, apa yang terjadi kalau inputnya aneh, dan risiko apa yang ada.
```

### Menjelaskan perubahan

```text
Jelaskan semua perubahan yang baru kamu buat, file per file, dengan bahasa
sederhana. Tandai perubahan yang tidak saya minta, dan jelaskan alasannya.
```

### Peta proyek

```text
Buat peta singkat proyek ini: folder dan file penting, fungsi masing-masing,
dan bagaimana bagian-bagiannya terhubung. Sertakan diagram Mermaid sederhana.
```

## Memperbaiki bug

### Mencari akar masalah

```text
Bantu saya menemukan AKAR masalah, bukan perbaikan cepat.
Diharapkan: [...] / Terjadi: [...] / Sejak: [...]
Langkah reproduksi: [...]
Error lengkap: [...]
Sudah dicoba: [...]
Beri 3 kemungkinan penyebab dan cara memastikan masing-masing.
Jangan ubah kode sebelum penyebabnya jelas.
```

### Menambah log untuk melacak

```text
Tambahkan log sementara di jalur [fitur] supaya kita bisa melihat di mana
datanya berubah atau berhenti. Jangan mencatat kata sandi, token, atau data
pribadi. Tandai log ini agar mudah dihapus setelah bug ketemu.
```

### Tes dulu, baru perbaiki

```text
Ada bug: [jelaskan]. Langkah 1: tulis tes yang mereproduksi bug ini dan
pastikan tesnya gagal. Tunjukkan hasilnya. Langkah 2: setelah saya setuju,
perbaiki kodenya sampai tes itu lulus tanpa mengubah tesnya.
```

### Saat AI berputar-putar

```text
Kita sudah mencoba memperbaiki ini beberapa kali tanpa hasil. Berhenti dulu.
Rangkum: apa masalahnya, apa saja yang sudah dicoba, apa yang kita ketahui
pasti, dan apa yang masih dugaan. Ringkasan ini akan saya bawa ke sesi baru.
```

## Tes

### Menulis tes untuk fitur

```text
Tulis tes untuk fitur [X] menggunakan [Vitest/pytest/...]. Sertakan:
- Kasus normal
- Kasus tepi (data kosong, nilai batas, karakter khusus)
- Kasus gagal (input tidak valid, pengguna tanpa izin)
Jangan ubah kode aplikasi. Kalau ada tes yang gagal karena bug di kode,
laporkan bug-nya, jangan ubah tesnya agar lulus.
```

### Tes alur pengguna

```text
Tambahkan tes end-to-end dengan Playwright untuk alur terpenting: [daftar
alur]. Jalankan di ukuran layar HP dan laptop. Tunjukkan cara menjalankannya.
```

## Cek keamanan

### Review keamanan menyeluruh

```text
Lakukan security review pada [fitur/seluruh proyek] seolah kamu penetration
tester. Periksa otorisasi, validasi input, injeksi, rahasia, aturan akses data,
rate limit, dan konfigurasi. Beri tingkat keparahan, lokasi, cara eksploitasi,
dan cara memperbaiki. Jangan ubah kode sebelum saya setujui.
```

### Mencari rahasia yang bocor

```text
Periksa seluruh kode dan riwayat Git: apakah ada API key, kata sandi, token,
atau file .env yang ter-commit? Kalau ada, jelaskan langkah yang harus saya
lakukan (termasuk mengganti kunci tersebut), jangan hanya menghapus dari kode.
```

### Menguji hak akses

```text
Buat skrip uji yang mencoba mengakses dan mengubah data sebagai: pengunjung
tanpa login, pengguna biasa A, dan pengguna biasa B. Pastikan A tidak bisa
melihat atau mengubah data B, dan pengunjung tidak bisa mengubah apa pun.
Tampilkan hasilnya sebagai AMAN atau BAHAYA.
```

### Memeriksa dependensi

```text
Jalankan audit dependensi. Jelaskan kerentanan yang ditemukan dengan bahasa
sederhana: seberapa berbahaya untuk aplikasi saya, dan cara aman
memperbaruinya tanpa merusak fitur.
```

## Database

### Merancang skema

```text
Rancang skema PostgreSQL untuk kebutuhan berikut [...]. Sertakan tabel, kolom,
tipe, constraint, relasi (diagram Mermaid), index, dan policy RLS.
Jelaskan setiap keputusan dalam bahasa sederhana.
```

### Mengubah struktur dengan aman

```text
Saya perlu [perubahan struktur]. Tulis sebagai migrasi baru (jangan ubah
migrasi lama). Jelaskan risikonya untuk data yang sudah ada, dan cara
membatalkannya kalau ada masalah.
```

## Git dan GitHub

### Commit setelah tugas selesai

```text
Commit perubahan ini dengan pesan yang menjelaskan apa yang berubah dan
kenapa. Tunjukkan pesannya dulu sebelum commit.
```

### Kembali ke kondisi aman

```text
Perubahan terakhir merusak aplikasi. Tunjukkan daftar commit terakhir dan
bantu saya kembali ke kondisi sebelum [perubahan] dengan cara yang aman
(tanpa menghapus riwayat). Jelaskan perintahnya sebelum dijalankan.
```

### Membuat pull request

```text
Buat branch baru untuk [fitur], commit perubahannya, push, lalu buat pull
request dengan deskripsi: apa yang berubah, kenapa, dan cara mengujinya.
```

## Merapikan kode

### Sesi bersih-bersih

```text
Tinjau seluruh kode proyek ini. Jangan ubah apa pun dulu. Buat daftar:
- file atau fungsi yang terlalu panjang dan sebaiknya dipecah
- kode yang tidak lagi dipakai
- logika yang ditulis berulang di beberapa tempat
- bagian yang lambat atau boros
Urutkan dari yang paling berdampak, dan sebutkan risikonya masing-masing.
```

### Bersihkan AI slop

```text
Periksa proyek ini untuk tanda-tanda AI slop: logika berulang, kode dan paket
yang tidak dipakai, abstraksi berlebihan, data palsu atau TODO yang tertinggal,
catch kosong, tes yang tidak benar-benar menguji, dan gaya yang tidak konsisten.
Jangan ubah apa pun dulu. Buat daftar dengan lokasi file, urutkan dari yang
paling berisiko.
```

Penjelasan lengkap ada di [AI slop dan cara mencegahnya](/kualitas/ai-slop/).

### Refactor dengan aman

```text
Refactor [file/bagian] menjadi modul-modul yang lebih kecil tanpa mengubah
perilaku. Pastikan ada tes yang mencakup perilaku saat ini; kalau belum ada,
tulis dulu. Kerjakan bertahap dan jalankan tes di setiap langkah.
```

## Rilis

### Sebelum deploy

```text
Saya akan deploy ke produksi. Periksa: environment variable yang dibutuhkan,
migrasi database dan risikonya, perubahan yang bisa merusak pengguna yang
sedang aktif, dan langkah rollback kalau gagal.
```

### Checklist rilis

```text
Periksa proyek ini terhadap checklist rilis di
https://vc.agung.my.id/referensi/checklist-rilis/ . Untuk setiap poin, tandai
sudah, belum, atau tidak relevan, dan beri bukti singkat dari kode.
```

### Catatan rilis untuk pengguna

```text
Tulis catatan rilis singkat untuk pengguna (bukan programmer) dari perubahan
sejak [tanggal/versi]: apa yang baru, apa yang diperbaiki, dan apa yang perlu
mereka ketahui.
```

## Setelah online

### Membaca error dari produksi

```text
Pengguna melaporkan [masalah]. Ini log/error dari [sumber]: [tempel, tanpa
data pribadi]. Jelaskan apa yang terjadi, seberapa banyak pengguna yang
mungkin terdampak, dan langkah perbaikan yang paling aman.
```

### Membuat aplikasi lebih cepat

```text
Halaman [nama] terasa lambat. Ukur dulu penyebabnya (ukuran gambar, jumlah
permintaan, query database, kode yang berat), lalu usulkan perbaikan dari
yang paling berdampak. Jangan ubah apa pun sebelum ada hasil pengukuran.
```

### Rutinitas bulanan

```text
Lakukan perawatan bulanan: periksa dependensi yang usang atau rentan,
jalankan semua tes, cek peringatan di dashboard [layanan], dan buat daftar
yang perlu saya putuskan. Jangan memperbarui versi mayor tanpa persetujuan.
```

## Belajar dan mencatat

### Belajar dari kesalahan

```text
Kita baru saja memperbaiki bug [...]. Jelaskan: apa akar masalahnya, kenapa
tidak tertangkap lebih awal, tes apa yang harus ditambahkan, dan aturan apa
yang perlu saya tambahkan ke file instruksi proyek agar tidak terulang.
```

### Memperbarui file aturan

```text
Sebelum kita tutup sesi ini, rangkum pelajaran penting dari pekerjaan tadi
(keputusan, jebakan yang kita temui, cara yang akhirnya berhasil). Usulkan
tambahan untuk file aturan proyek, tapi tunjukkan dulu sebelum mengubah file.
```

### Minta diajari

```text
Saya ingin memahami [konsep, misalnya: cara kerja login]. Jelaskan seperti
ke pemula, pakai contoh dari proyek ini, lalu beri 3 pertanyaan singkat untuk
menguji pemahaman saya.
```
