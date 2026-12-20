---
title: Utang teknis & refactoring
description: Mengenali kode yang menumpuk masalah dan merapikannya tanpa merusak.
sidebar:
  order: 3
---

**Utang teknis** adalah jalan pintas yang diambil hari ini dan harus "dibayar" nanti dengan bunga. Vibecoding bisa menumpuk utang dengan sangat cepat, karena AI menghasilkan banyak kode dalam waktu singkat.

## Cegah sejak awal: awasi pola pertama

AI cenderung meniru pola yang sudah ada di proyek. Artinya, kebiasaan buruk yang lolos di minggu pertama akan disalin ke setiap fitur berikutnya dan berlipat ganda dengan cepat. Sebaliknya, pola yang baik di awal juga akan terus ditiru.

Karena itu, di awal proyek luangkan waktu ekstra untuk meninjau hasil AI:
- Bagaimana struktur foldernya? Apakah file dikelompokkan dengan masuk akal?
- Di mana logika bisnis diletakkan? Bercampur dengan tampilan, atau terpisah?
- Bagaimana error ditangani? Bagaimana data diambil dari database?

Kalau ada yang tidak kamu sukai, perbaiki sekarang dan **tuliskan aturannya di [file aturan proyek](/ai/konteks-dan-aturan/)**. Minta AI juga menjaga file dan fungsi tetap kecil. File yang lebih kecil lebih mudah ditinjau olehmu dan lebih mudah dipahami AI.

:::tip[Pilih teknologi yang populer]
AI paling mahir pada teknologi yang banyak dipakai orang, karena contohnya melimpah. Untuk proyek pertama, pilih stack yang populer dan matang daripada yang baru dan masih jarang dipakai. Lihat [Bahasa pemrograman & framework](/fondasi/bahasa-pemrograman/).
:::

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

## Jadwalkan sesi bersih-bersih

AI cenderung memilih jalan termudah: menambahkan kode baru di ujung file, membiarkan file terus membengkak, dan jarang membuang kode yang sudah tidak dipakai. Ia jarang merapikan kalau tidak diminta. Jadi, mintalah secara rutin.

Banyak tim menyisihkan sekitar 15–20% waktunya untuk membayar utang teknis. Untuk vibecoder solo: setiap beberapa fitur, luangkan satu sesi khusus untuk merapikan, memperbarui dependensi, dan melengkapi tes. Mulai dengan meminta AI meninjau dulu, tanpa mengubah apa pun:

```text
Tinjau seluruh kode proyek ini. Jangan ubah apa pun dulu. Buat daftar:
- file atau fungsi yang terlalu panjang dan sebaiknya dipecah
- kode yang tidak lagi dipakai
- logika yang ditulis berulang di beberapa tempat
- bagian yang lambat atau boros
Urutkan dari yang paling berdampak, dan sebutkan risikonya masing-masing.
```

Lalu kerjakan satu per satu dengan langkah [refactoring yang aman](#refactoring-yang-aman) di atas.

## Kapan menulis ulang dari nol?

Hampir tidak pernah untuk aplikasi yang sudah dipakai orang. Menulis ulang terasa menarik, tapi kamu akan kehilangan banyak perbaikan kecil yang tersembunyi di kode lama. Lebih aman merapikan bagian demi bagian.
