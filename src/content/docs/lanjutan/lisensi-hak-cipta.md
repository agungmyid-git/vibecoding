---
title: Lisensi & hak cipta kode AI
description: Siapa pemilik kode yang ditulis AI, cara memilih lisensi, dan memakai kode serta aset orang lain dengan benar.
sidebar:
  order: 6
---

:::note
Halaman ini memberi gambaran umum, bukan nasihat hukum. Aturan tentang karya buatan AI masih terus berkembang di banyak negara. Untuk produk komersial yang bernilai besar, konsultasikan dengan ahli hukum kekayaan intelektual.
:::

## Siapa pemilik kode buatan AI?

Ini pertanyaan yang belum punya jawaban tunggal di seluruh dunia. Beberapa hal yang umumnya dipegang saat ini:

- **Ketentuan layanan alat AI.** Sebagian besar penyedia AI coding menyatakan bahwa hasil (output) menjadi milik pengguna, sesuai ketentuan layanan masing-masing. Baca ketentuan alat yang kamu pakai, terutama untuk paket gratis dan paket bisnis yang kadang berbeda.
- **Perlindungan hak cipta butuh kontribusi manusia.** Di banyak yurisdiksi, termasuk sikap Kantor Hak Cipta Amerika Serikat, karya yang sepenuhnya dihasilkan mesin tanpa kontribusi kreatif manusia yang berarti tidak mendapat perlindungan hak cipta. Pilihan, susunan, modifikasi, dan arahan kreatif dari manusia dapat dilindungi.
- **Di Indonesia**, UU No. 28 Tahun 2014 tentang Hak Cipta mendefinisikan pencipta sebagai orang (atau beberapa orang). Status karya buatan AI belum diatur secara khusus.

**Implikasi praktis:** semakin besar peran kreatifmu (merancang, memilih, menyusun, mengubah, dan memeriksa kode), semakin kuat klaimmu atas karya tersebut. Nilai produkmu juga lebih banyak terletak pada desain, data, merek, dan hubungan dengan penggunanya, bukan hanya pada baris kodenya.

## Memilih lisensi untuk proyekmu

Kalau kodemu disimpan di repo publik, tentukan lisensinya. **Repo publik tanpa lisensi** berarti orang lain boleh melihat, tapi secara hukum tidak boleh memakai, mengubah, atau menyebarkannya.

| Lisensi | Ringkasnya | Cocok untuk |
|---|---|---|
| **MIT** | Bebas dipakai siapa saja, termasuk komersial, asal mencantumkan lisensi | Proyek yang ingin dipakai seluas-luasnya |
| **Apache 2.0** | Mirip MIT, plus perlindungan terkait paten | Proyek yang lebih serius/korporat |
| **GPL v3** | Turunan yang disebarkan harus ikut terbuka dengan lisensi sama | Ingin memastikan turunannya tetap terbuka |
| **AGPL v3** | Seperti GPL, juga berlaku untuk layanan yang dijalankan di server | Mencegah orang lain menjalankan versi tertutup sebagai SaaS |
| **CC BY 4.0** | Untuk konten (tulisan, gambar), bukan kode | Materi panduan, artikel |
| **Tanpa lisensi / proprietary** | Semua hak dilindungi | Produk komersial tertutup |

Buat file `LICENSE` di akar repo. GitHub menyediakan templat saat membuat file bernama LICENSE.

## Memakai karya orang lain

### Library dan kode open source
- Patuhi lisensinya. MIT dan Apache cukup mencantumkan pemberitahuan lisensi. GPL/AGPL punya kewajiban membuka kode dalam kondisi tertentu, jadi periksa sebelum memakainya di produk tertutup.
- Minta AI memeriksa:
  ```text
  Buat daftar semua dependensi proyek ini beserta lisensinya. Tandai lisensi
  yang punya kewajiban khusus (GPL, AGPL, LGPL, SSPL, lisensi non-komersial)
  dan jelaskan dampaknya jika produk saya komersial dan kodenya tertutup.
  ```

### Kode yang mirip dengan sumber lain
AI kadang menghasilkan potongan kode yang sangat mirip dengan kode berlisensi di internet. Beberapa alat menyediakan filter atau penanda untuk kode yang cocok dengan kode publik. Aktifkan fitur itu bila tersedia, terutama untuk potongan kode yang panjang.

### Gambar, ikon, font, dan teks
- Gunakan sumber dengan lisensi jelas: Unsplash, Pexels, Google Fonts, Lucide/Heroicons, dan sejenisnya.
- Gambar hasil AI: periksa ketentuan layanan alat pembuatnya, dan hindari meniru karakter, logo, atau gaya khas milik pihak lain.
- Jangan menyalin teks, desain, atau merek dari produk lain.

### Merek
Sebelum memilih nama produk, cek apakah nama itu sudah didaftarkan pihak lain di **Pangkalan Data Kekayaan Intelektual DJKI** (pdki-indonesia.dgip.go.id). Pertimbangkan mendaftarkan merekmu sendiri kalau produknya mulai berkembang.

## Transparansi

Tidak ada kewajiban umum untuk menyebutkan bahwa kodemu ditulis dengan bantuan AI. Namun beberapa komunitas open source, klien, atau kantor punya aturan sendiri soal ini. Ikuti aturan tempatmu berkontribusi atau bekerja.
