---
title: Utang teknis & refactoring
description: Mengenali kode yang menumpuk masalah dan merapikannya tanpa merusak.
sidebar:
  order: 3
---

**Utang teknis** adalah jalan pintas yang diambil hari ini dan harus "dibayar" nanti dengan bunga. Vibecoding bisa menumpuk utang dengan sangat cepat, karena AI menghasilkan banyak kode dalam waktu singkat.

## Tanda-tanda utang menumpuk

- Menambah fitur kecil butuh waktu makin lama
- Memperbaiki satu bug memunculkan bug lain
- AI makin sering bingung dan salah
- Ada beberapa cara berbeda untuk melakukan hal yang sama di dalam proyek
- File sangat panjang, fungsi sangat panjang
- Kamu takut mengubah bagian tertentu

## Refactoring yang aman

Refactoring adalah merapikan struktur kode **tanpa mengubah perilakunya**.

1. **Pastikan ada tes** untuk bagian yang akan dirapikan. Tanpa tes, kamu tidak tahu apakah perilakunya berubah.
2. **Langkah kecil**, satu jenis perubahan per commit.
3. **Jangan gabungkan refactor dengan fitur baru** dalam satu perubahan.
4. Jalankan tes setelah setiap langkah.

```text
Refactor file ini menjadi modul-modul yang lebih kecil tanpa mengubah perilaku.
Sebelum mulai, pastikan ada tes yang mencakup perilaku saat ini; kalau belum
ada, tulis dulu. Kerjakan bertahap dan jalankan tes di setiap langkah.
```

## Alokasikan waktu

Banyak tim menyisihkan sekitar 15–20% waktunya untuk membayar utang teknis. Untuk vibecoder solo: setiap beberapa fitur, luangkan satu sesi khusus untuk merapikan, memperbarui dependensi, dan melengkapi tes.

## Kapan menulis ulang dari nol?

Hampir tidak pernah untuk aplikasi yang sudah dipakai orang. Menulis ulang terasa menarik, tapi kamu akan kehilangan banyak perbaikan kecil yang tersembunyi di kode lama. Lebih aman merapikan bagian demi bagian.
