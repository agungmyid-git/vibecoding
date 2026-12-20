---
title: Merancang struktur data
description: Prinsip merancang tabel agar data tetap rapi, konsisten, dan mudah dikembangkan.
sidebar:
  order: 2
---

Skema (struktur tabel) yang buruk adalah utang teknis yang paling mahal, karena memperbaikinya berarti memindahkan data yang sudah ada.

## Prinsip-prinsip

1. **Satu fakta disimpan di satu tempat (normalisasi).** Nama kelas disimpan di tabel `kelas`, bukan diulang di setiap baris siswa. Kalau nama kelas berubah, cukup ubah satu baris.
2. **Gunakan tipe data yang tepat.** Tanggal sebagai `date`/`timestamptz`, bukan teks. Uang sebagai `integer` dalam satuan terkecil (rupiah atau sen) atau `numeric`, **jangan `float`**, karena float menghasilkan kesalahan pembulatan.
3. **Pakai constraint.** Biarkan database menolak data yang tidak masuk akal.
4. **Tambahkan kolom audit.** `created_at`, `updated_at`, dan kalau perlu `created_by`.
5. **Pertimbangkan *soft delete*.** Untuk data penting, tandai dengan kolom `deleted_at` alih-alih menghapus permanen.
6. **Penamaan konsisten.** Pilih satu gaya, misalnya `snake_case` dan nama tabel jamak (`siswa`, `pesanan`), lalu patuhi.
7. **Pakai index** untuk kolom yang sering dicari atau dipakai menghubungkan tabel. Lihat [Performa](/scaling/performa/).

## Alur merancang bersama AI

```text
Ini dokumen kebutuhan aplikasi saya: [tempel].
Rancang skema database PostgreSQL-nya:
1. Daftar tabel, kolom, tipe data, dan constraint
2. Relasi antartabel dalam diagram ER (format Mermaid)
3. Index yang dibutuhkan
4. Jelaskan alasan setiap keputusan dalam bahasa sederhana
5. Sebutkan kebutuhan yang mungkin sulit dipenuhi dengan skema ini
Jangan buat kode aplikasi dulu.
```

Periksa diagramnya. Coba "jalankan" beberapa skenario nyata di kepala: "Kalau seorang siswa pindah kelas di tengah semester, apa yang terjadi dengan absensi lamanya?" Pertanyaan seperti ini sering membongkar kelemahan rancangan.

## Kesalahan umum

| Kesalahan | Akibat |
|---|---|
| Menyimpan daftar dalam satu kolom teks (`"matematika,ipa,ips"`) | Sulit dicari dan diubah. Gunakan tabel relasi. |
| Menyimpan harga produk hanya di tabel produk | Harga di pesanan lama ikut berubah saat harga produk naik. Simpan harga saat transaksi di tabel pesanan. |
| Tidak ada `UNIQUE` pada email | Pengguna dobel |
| Menyimpan file/gambar di dalam database | Database membengkak dan lambat. Simpan di object storage, database cukup menyimpan alamatnya. |
| Menghapus data induk tanpa memikirkan data anak | Data yatim atau error. Tentukan aturan `ON DELETE` secara sadar. |
