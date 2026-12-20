---
title: Kenapa panduan ini ada
description: Peluang yang dibuka vibecoding, tantangan yang sering muncul, dan cara menghadapinya dengan pemahaman.
sidebar:
  order: 1
---

**Vibecoding** adalah cara membuat perangkat lunak dengan mendeskripsikan keinginan dalam bahasa sehari-hari, lalu membiarkan AI menulis kodenya. Istilah ini dipopulerkan Andrej Karpathy pada awal 2025. Sejak itu, jutaan orang yang tidak pernah belajar pemrograman berhasil membuat aplikasi pertama mereka.

Itu pencapaian nyata. Seiring waktu, ada beberapa tantangan yang sering muncul:

- Aplikasi berjalan mulus di laptop, lalu gagal total saat di-deploy.
- Kunci API untuk layanan berbayar tertanam di kode frontend, lalu disalahgunakan orang lain hingga tagihannya membengkak.
- Database bisa dibaca dan diubah siapa saja karena aturan aksesnya tidak pernah diatur.
- Saat muncul error, pembuatnya hanya bisa menyalin pesan error ke AI berulang kali, dan setiap "perbaikan" justru merusak bagian lain.
- Fitur baru makin sulit ditambahkan karena kodenya berantakan dan tidak ada yang benar-benar memahaminya.

Tantangan ini wajar dialami siapa pun yang baru mulai membangun software, dengan atau tanpa AI. Kabar baiknya, dunia IT sudah lama mengembangkan prinsip dan kebiasaan untuk mengatasinya. **Dengan memahami prinsip-prinsip itu, kamu bisa membangun produk yang jauh lebih kokoh.**

## Belajar dari engineer berpengalaman

Keahlian engineer berpengalaman tidak hanya terletak pada penguasaan bahasa pemrograman, tetapi juga pada kebiasaan berpikir yang terbentuk dari pendidikan dan pengalaman bertahun-tahun. Beberapa di antaranya:

1. **Bertanya "apa yang bisa salah?"** sebelum bertanya "bagaimana cara membuatnya?".
2. **Memahami sistem secara utuh.** Mereka tahu data mengalir dari mana ke mana, siapa yang boleh melihat apa, dan bagian mana yang paling rapuh.
3. **Membuat perubahan kecil yang bisa dibatalkan.** Mereka memakai version control, menguji sebelum merilis, dan selalu punya jalan mundur.
4. **Mencari akar masalah, bukan menambal gejala.** Saat ada error, mereka mencari penyebabnya, bukan sekadar membuat pesan error hilang.
5. **Menulis untuk dibaca orang lain**, termasuk dirinya sendiri enam bulan lagi.

Kebiasaan-kebiasaan ini bisa dipelajari oleh siapa saja, sedikit demi sedikit. AI juga bisa menjadi teman belajar yang sangat sabar kalau kamu tahu apa yang harus ditanyakan. Dan saat produkmu makin serius, jangan ragu berdiskusi atau meminta review dari teman-teman yang berlatar belakang IT.

## Untuk siapa panduan ini

- Kamu yang sudah atau ingin membuat aplikasi dengan bantuan AI (Claude, ChatGPT, Cursor, Lovable, Bolt, Replit, v0, dan sejenisnya).
- Kamu yang tidak punya latar belakang IT: guru, ibu rumah tangga, pemilik UMKM, desainer, mahasiswa jurusan lain, karyawan kantor, atau siapa pun.
- Kamu yang ingin produknya **benar-benar dipakai orang**, bukan sekadar demo.

## Yang tidak dijanjikan panduan ini

Panduan ini tidak akan membuatmu menjadi software engineer dalam seminggu. Panduan ini juga tidak mengajarkan sintaks bahasa pemrograman baris demi baris.

Yang dijanjikan: setelah membacanya, kamu akan **memahami apa yang sedang kamu bangun**, tahu pertanyaan yang tepat untuk diajukan ke AI, bisa mengenali saat AI salah arah, dan punya daftar periksa agar produkmu aman dan bisa diandalkan penggunanya.

:::tip[Prinsip utama panduan ini]
AI adalah tukang yang sangat cepat dan sangat rajin. Kamu adalah arsitek dan mandornya. Tukang yang hebat tetap butuh mandor yang tahu bangunan seperti apa yang diinginkan dan bisa memeriksa apakah fondasinya kokoh.
:::
