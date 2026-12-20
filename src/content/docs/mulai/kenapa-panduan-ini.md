---
title: Kenapa panduan ini ada
description: Kritik terhadap vibecoder, apa yang benar darinya, dan bagaimana menjawabnya dengan kompetensi.
sidebar:
  order: 1
---

**Vibecoding** adalah cara membuat perangkat lunak dengan mendeskripsikan keinginan dalam bahasa sehari-hari, lalu membiarkan AI menulis kodenya. Istilah ini dipopulerkan Andrej Karpathy pada awal 2025. Sejak itu, jutaan orang yang tidak pernah belajar pemrograman berhasil membuat aplikasi pertama mereka.

Itu pencapaian nyata. Tapi ada pola yang terus berulang:

- Aplikasi berjalan mulus di laptop, lalu gagal total saat di-deploy.
- Kunci API untuk layanan berbayar tertanam di kode frontend, lalu disalahgunakan orang lain hingga tagihannya membengkak.
- Database bisa dibaca dan diubah siapa saja karena aturan aksesnya tidak pernah diatur.
- Saat muncul error, pembuatnya hanya bisa menyalin pesan error ke AI berulang kali, dan setiap "perbaikan" justru merusak bagian lain.
- Fitur baru makin sulit ditambahkan karena kodenya berantakan dan tidak ada yang benar-benar memahaminya.

Para kritikus melihat pola ini dan menyimpulkan bahwa orang non-IT memang tidak layak membangun software. Kesimpulan itu keliru. Yang benar adalah: **membangun software tanpa memahami prinsipnya memang berisiko, siapa pun yang membangunnya.** Programmer junior yang hanya menyalin dari Stack Overflow juga membuat kesalahan yang sama.

## Apa yang membedakan engineer berpengalaman?

Engineer senior tidak dihargai karena hafal sintaks. Mereka dihargai karena kebiasaan berpikirnya:

1. **Bertanya "apa yang bisa salah?"** sebelum bertanya "bagaimana cara membuatnya?".
2. **Memahami sistem secara utuh.** Mereka tahu data mengalir dari mana ke mana, siapa yang boleh melihat apa, dan bagian mana yang paling rapuh.
3. **Membuat perubahan kecil yang bisa dibatalkan.** Mereka memakai version control, menguji sebelum merilis, dan selalu punya jalan mundur.
4. **Mencari akar masalah, bukan menambal gejala.** Saat ada error, mereka mencari penyebabnya, bukan sekadar membuat pesan error hilang.
5. **Menulis untuk dibaca orang lain**, termasuk dirinya sendiri enam bulan lagi.

Tidak satu pun dari kebiasaan ini butuh gelar sarjana. Semuanya bisa dipelajari, dan AI justru bisa menjadi guru yang sangat sabar kalau kamu tahu apa yang harus ditanyakan.

## Untuk siapa panduan ini

- Kamu yang sudah atau ingin membuat aplikasi dengan bantuan AI (Claude, ChatGPT, Cursor, Lovable, Bolt, Replit, v0, dan sejenisnya).
- Kamu yang tidak punya latar belakang IT: guru, pemilik UMKM, desainer, mahasiswa jurusan lain, karyawan kantor, atau siapa pun.
- Kamu yang ingin produknya **benar-benar dipakai orang**, bukan sekadar demo.

## Yang tidak dijanjikan panduan ini

Panduan ini tidak akan membuatmu menjadi software engineer dalam seminggu. Panduan ini juga tidak mengajarkan sintaks bahasa pemrograman baris demi baris.

Yang dijanjikan: setelah membacanya, kamu akan **memahami apa yang sedang kamu bangun**, tahu pertanyaan yang tepat untuk diajukan ke AI, bisa mengenali saat AI salah arah, dan punya daftar periksa agar produkmu tidak menjadi bahan tertawaan berikutnya.

:::tip[Prinsip utama panduan ini]
AI adalah tukang yang sangat cepat dan sangat rajin. Kamu adalah arsitek dan mandornya. Tukang yang hebat tetap butuh mandor yang tahu bangunan seperti apa yang diinginkan dan bisa memeriksa apakah fondasinya kokoh.
:::
