---
title: Alur kerja terkendali
description: Siklus rencana, kerjakan, verifikasi, simpan yang dipakai engineer profesional, diadaptasi untuk kerja bersama AI.
sidebar:
  order: 5
---

Perbedaan terbesar antara vibecoding yang kacau dan yang terkendali ada pada **alur kerjanya**. Berikut siklus yang disarankan untuk setiap fitur atau perbaikan.

## Siklus 6 langkah

### 1. Jelaskan
Tulis apa yang ingin dicapai, kasus tepinya, dan batasannya. Lihat [Prompt sebagai spesifikasi](/ai/prompt-sebagai-spesifikasi/).

### 2. Minta rencana
```text
Jangan menulis kode dulu. Jelaskan rencanamu: file mana yang akan diubah,
pendekatan yang dipakai, risiko yang mungkin muncul, dan cara mengetesnya.
```
Baca rencananya. Tanyakan hal yang tidak kamu pahami. Koreksi kalau salah arah. Mengubah rencana jauh lebih murah daripada mengubah kode.

### 3. Kerjakan dalam langkah kecil
Biarkan AI mengerjakan satu bagian. Untuk tugas besar, minta berhenti setelah setiap bagian.

### 4. Verifikasi
- Jalankan aplikasinya dan coba fiturnya sendiri, termasuk skenario gagal.
- Jalankan tes dan pengecekan otomatis (`npm run test`, `npm run lint`, `npm run build`).
- Baca diff-nya.

:::caution
"Sudah saya perbaiki" dari AI bukan bukti. Bukti adalah: kamu mencobanya sendiri dan hasilnya sesuai harapan.
:::

### 5. Simpan
Commit dengan pesan yang jelas. Push ke GitHub.

### 6. Catat
Kalau ada keputusan penting atau pelajaran baru, tambahkan ke file instruksi proyek atau dokumentasi.

## Saat AI terjebak dalam lingkaran

Tandanya: kamu sudah meminta perbaikan tiga kali untuk masalah yang sama, dan setiap perbaikan memunculkan masalah baru.

Yang harus dilakukan:
1. **Berhenti.** Jangan terus menekan tombol "fix".
2. **Kembali ke kondisi terakhir yang berfungsi** dengan Git (`git restore .` atau `git revert`).
3. **Pahami masalahnya** dengan metode di [Troubleshooting](/operasional/troubleshooting/).
4. **Mulai sesi baru** dengan deskripsi masalah yang lebih lengkap: apa yang diharapkan, apa yang terjadi, apa yang sudah dicoba.
5. Kalau perlu, minta AI menulis **tes yang mereproduksi bug** dulu sebelum memperbaikinya.

## Mode agen dan izin

Agen AI yang bisa menjalankan perintah dan mengubah banyak file sangat produktif, tapi juga berisiko. Praktik aman:
- Bekerja di branch terpisah, bukan langsung di `main`.
- Atur agar perintah yang berbahaya (hapus file, deploy, akses database produksi) membutuhkan persetujuanmu.
- **Jangan beri agen akses ke database produksi atau kredensial produksi.** Gunakan database pengembangan.
- Tinjau semua perubahan sebelum merge.
