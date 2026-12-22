---
title: "Langkah 2: Rencana"
description: Menyusun dokumen rencana, menentukan batas MVP, dan merancang data produk bersama AI sebelum menulis kode.
sidebar:
  order: 2
---

Lima belas menit merencanakan bisa menghemat berjam-jam memperbaiki. Di langkah ini kita menuliskan apa yang akan dibangun, supaya kamu dan AI punya pegangan yang sama. Latar belakangnya ada di [Kebutuhan produk](/perencanaan/kebutuhan-produk/).

## 1. Ajak AI menajamkan ide

```text
Saya ingin membuat katalog online untuk warung saya. Baca AGENTS.md.
Sebelum menulis rencana, ajukan maksimal 10 pertanyaan untuk memperjelas
kebutuhan saya (produk apa saja, berapa banyak, siapa yang mengubah data,
bagaimana pelanggan memesan, dan sebagainya). Satu pertanyaan per baris.
```

Jawab pertanyaannya dengan jujur. Contoh jawaban untuk Warung Bu Sari: sekitar 80 produk, 6 kategori, hanya Bu Sari yang mengubah data, pesanan lewat WhatsApp ke nomor warung, kebanyakan pelanggan tetangga sekitar.

## 2. Tulis dokumen rencana

```text
Berdasarkan jawaban saya, tulis docs/rencana.md berisi:
- Tujuan dan pengguna
- Fitur MVP (yang wajib ada di versi pertama)
- Fitur yang ditunda (jangan dikerjakan sekarang)
- Alur pelanggan dan alur pemilik, langkah demi langkah
- Data yang disimpan untuk setiap produk
- Risiko keamanan dan cara mengatasinya
- Tahapan kerja: katalog dengan data contoh, online, database dan admin,
  pengujian
Gunakan bahasa sederhana. Tunjukkan ke saya dulu sebelum disimpan.
```

Baca hasilnya. Coret fitur yang tidak benar-benar perlu. Godaan terbesar di tahap ini adalah menambah fitur.

## 3. Rancang data produk

Setiap produk kira-kira butuh:

| Data | Contoh | Catatan |
|---|---|---|
| Nama | Beras Pandan Wangi 5 kg | Wajib, maksimal 100 karakter |
| Harga | 78000 | Angka bulat rupiah, tidak boleh negatif |
| Kategori | Sembako | Dari daftar tetap, misalnya Sembako, Minuman, Jajanan |
| Deskripsi | Beras pulen, panen baru | Opsional, maksimal 500 karakter |
| Foto | (alamat gambar) | Opsional |
| Tersedia | ya / tidak | Untuk menandai stok habis tanpa menghapus produk |

```text
Tinjau rancangan data produk di docs/rencana.md. Apakah ada yang kurang
atau berlebihan untuk kebutuhan warung kecil? Jangan tambahkan fitur baru,
cukup beri saran dan alasannya.
```

## 4. Simpan

```text
Commit docs/rencana.md dan perubahan AGENTS.md dengan pesan yang jelas,
lalu push ke GitHub.
```

:::note[Cek sebelum lanjut]
- [ ] `docs/rencana.md` sudah ada dan kamu memahami seluruh isinya
- [ ] Daftar fitur MVP pendek, dan ada daftar fitur yang ditunda
- [ ] Data produk sudah jelas, termasuk batas panjang dan aturannya
- [ ] Perubahan sudah di-commit dan di-push
:::

Berikutnya: [Langkah 3: Katalog pertama](/praktik/katalog-pertama/).
