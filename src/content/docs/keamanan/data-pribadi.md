---
title: Data pribadi & UU PDP
description: Kewajiban hukum saat aplikasimu menyimpan data pribadi orang Indonesia, dan praktik privasi yang baik.
sidebar:
  order: 10
---

Indonesia memiliki **Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)**, yang berlaku penuh sejak Oktober 2024. Siapa pun yang mengumpulkan dan mengolah data pribadi, termasuk pembuat aplikasi perorangan, adalah **Pengendali Data Pribadi** dan punya kewajiban hukum.

:::note
Halaman ini adalah ringkasan untuk membangun kesadaran, bukan nasihat hukum. Untuk aplikasi yang mengolah data dalam jumlah besar atau data sensitif, konsultasikan dengan ahli hukum.
:::

## Apa itu data pribadi?

Setiap data tentang orang yang bisa mengidentifikasinya: nama, email, nomor HP, alamat, NIK, foto wajah, lokasi, dan sebagainya.

UU PDP juga mengenal **data pribadi yang bersifat spesifik** yang butuh perlindungan lebih ketat, antara lain: data kesehatan, biometrik, genetika, catatan kejahatan, **data anak**, dan data keuangan pribadi.

## Kewajiban utama (ringkas)

1. **Dasar pemrosesan yang sah**, umumnya persetujuan yang jelas dari pemilik data, atau untuk memenuhi perjanjian.
2. **Transparansi**: beri tahu data apa yang dikumpulkan, untuk apa, berapa lama disimpan, dan dibagikan ke siapa. Wujudnya: **Kebijakan Privasi**.
3. **Pembatasan tujuan dan minimisasi**: kumpulkan hanya yang benar-benar dibutuhkan.
4. **Hak pemilik data**: mengakses, memperbaiki, menghapus, dan menarik persetujuan. Sediakan caranya.
5. **Keamanan**: lindungi data dengan langkah teknis dan organisasi yang layak.
6. **Pemberitahuan kegagalan pelindungan data**: jika terjadi kebocoran, wajib memberi tahu pemilik data dan lembaga pengawas **paling lambat 3 × 24 jam**.
7. **Penyimpanan terbatas**: hapus data yang sudah tidak diperlukan.

Pelanggaran bisa dikenai sanksi administratif (termasuk denda hingga 2% dari pendapatan tahunan), dan beberapa perbuatan diancam pidana.

## Praktik teknis yang disarankan

| Praktik | Contoh |
|---|---|
| **Minimisasi** | Jangan minta NIK kalau tidak benar-benar wajib. Jangan minta tanggal lahir lengkap kalau cukup usia. |
| **Kontrol akses** | Hanya staf yang perlu yang bisa melihat data pelanggan |
| **Enkripsi** | HTTPS, enkripsi database saat disimpan (umumnya sudah disediakan penyedia cloud), enkripsi tambahan untuk data sangat sensitif |
| **Log tanpa data pribadi** | Jangan mencatat password, token, NIK, atau isi lengkap formulir di log |
| **Retensi** | Tentukan berapa lama data disimpan, lalu hapus otomatis |
| **Data uji** | Gunakan data palsu saat pengembangan, bukan salinan data asli |
| **Fitur hapus akun** | Sediakan cara pengguna menghapus akun dan datanya |
| **Pencatatan pihak ketiga** | Catat layanan apa saja yang menerima data pengguna (hosting, email, analytics, AI) |

## Kebijakan privasi

Minimal berisi: identitas pengelola dan kontak, data yang dikumpulkan, tujuan, dasar pemrosesan, pihak ketiga penerima data, lama penyimpanan, hak pengguna dan cara memakainya, serta langkah keamanan.

```text
Berdasarkan kode aplikasi ini, buat daftar semua data pribadi yang dikumpulkan,
di mana disimpan, siapa yang bisa mengaksesnya, dan layanan pihak ketiga mana
yang menerimanya. Lalu buat draf Kebijakan Privasi dalam Bahasa Indonesia
yang mengacu pada UU No. 27 Tahun 2022. Tandai bagian yang perlu dicek ahli hukum.
```

## Aturan sektor lain

Tergantung bidangnya, mungkin ada aturan tambahan, misalnya dari OJK untuk layanan keuangan, Kementerian Kesehatan untuk data kesehatan, atau kewajiban pendaftaran **PSE (Penyelenggara Sistem Elektronik)** di Kominfo/Komdigi untuk layanan tertentu. Periksa aturan yang berlaku di bidangmu.
