---
title: "Langkah 3: Katalog pertama"
description: Membangun halaman katalog dengan data contoh, pencarian, filter kategori, dan tombol pesan WhatsApp, lalu mengujinya di HP.
sidebar:
  order: 3
---

Sekarang kita mulai menulis kode. Datanya masih **data contoh di dalam file**, belum database. Tujuannya supaya kamu cepat melihat hasil dan bisa menilai tampilannya dulu.

## 1. Buat kerangka proyek

```text
Buat proyek Astro di folder ini (jangan hapus file yang sudah ada).
Pakai template minimal, TypeScript mode strict, tanpa framework UI tambahan.
Jelaskan setiap perintah sebelum menjalankannya. Setelah selesai, jalankan
server pengembangan dan beri tahu alamat yang harus saya buka di browser.
```

Buka alamat yang diberikan (biasanya `http://localhost:4321`). Kalau muncul halaman awal Astro, kerangkanya berhasil.

:::tip[Commit sekarang]
Setiap kali sesuatu berhasil, commit. Ini titik simpan yang bisa kamu datangi lagi kalau langkah berikutnya berantakan. Minta saja: "Commit perubahan ini dengan pesan yang jelas."
:::

## 2. Data contoh

```text
Buat file src/data/produk-contoh.ts berisi 12 produk warung contoh sesuai
rancangan data di docs/rencana.md (nama, harga, kategori, deskripsi,
foto boleh kosong, tersedia). Pakai 4 kategori: Sembako, Minuman, Jajanan,
Kebutuhan Rumah. Buat 2 produk dengan tersedia = false.
Definisikan tipe datanya supaya nanti mudah diganti dengan data dari database.
```

## 3. Halaman katalog

Kalau punya sketsa atau contoh tampilan yang kamu suka, lampirkan juga (lihat [Tunjukkan, jangan hanya ceritakan](/ai/prompt-sebagai-spesifikasi/#tunjukkan-jangan-hanya-ceritakan)).

```text
Buat halaman utama katalog:
- Judul "Warung Bu Sari", alamat singkat, dan jam buka di bagian atas
- Kotak pencarian nama produk dan tombol filter per kategori
- Daftar produk berbentuk kartu: foto (pakai gambar pengganti kalau kosong),
  nama, harga dalam format "Rp78.000", dan kategori
- Produk yang tidak tersedia tetap tampil tapi diberi label "Stok habis"
  dan tombol pesannya dinonaktifkan
- Rancang untuk layar HP lebih dulu, lalu pastikan rapi juga di laptop
- Tulisan mudah dibaca: ukuran cukup besar dan kontras warna cukup
Fungsi format harga dan pencarian taruh di file terpisah supaya bisa dites.
Jelaskan rencanamu dulu sebelum menulis kode.
```

## 4. Tombol pesan lewat WhatsApp

```text
Tambahkan tombol "Pesan lewat WhatsApp" di setiap kartu produk. Tombol ini
membuka https://wa.me/[nomor] dengan pesan otomatis:
"Halo Bu Sari, saya mau pesan [nama produk] (Rp[harga]). Masih ada?"
- Nomor WhatsApp disimpan di satu tempat konfigurasi, format 62xxx tanpa +
- Pesan harus di-encode dengan benar supaya karakter khusus tidak rusak
- Buka di tab baru dengan rel="noopener"
```

Nomor WhatsApp warung memang untuk publik, jadi boleh ada di kode. Bedakan dengan rahasia seperti kata sandi atau kunci API, yang **tidak boleh** ada di kode (lihat [Rahasia & API key](/keamanan/rahasia-dan-api-key/)).

## 5. Uji sendiri

Coba seperti pelanggan sungguhan:

- Cari "beras", lalu cari "BERAS" dan "bras". Apa yang terjadi?
- Pilih kategori, lalu cari sesuatu. Apakah filter dan pencarian bekerja bersama?
- Tekan tombol pesan. Apakah pesan WhatsApp-nya benar?
- Buka di HP. Minta AI cara membuka server pengembangan dari HP di jaringan Wi-Fi yang sama, atau pakai mode tampilan HP di browser (tekan F12, lalu ikon HP).

Temukan sesuatu yang kurang pas? Minta perbaikan **satu per satu**, jangan sekaligus lima. Lihat [Satu tugas dalam satu waktu](/ai/prompt-sebagai-spesifikasi/#satu-tugas-dalam-satu-waktu).

## 6. Tes pertama

```text
Tulis tes dengan Vitest untuk fungsi format harga, fungsi pencarian, dan
pembuat tautan WhatsApp. Sertakan kasus normal dan kasus tepi (harga 0,
pencarian kosong, nama produk dengan tanda & atau tanda kutip).
Jalankan tesnya dan tunjukkan hasilnya.
```

:::note[Cek sebelum lanjut]
- [ ] Katalog tampil rapi di laptop dan di HP
- [ ] Pencarian dan filter kategori bekerja
- [ ] Produk stok habis ditandai dan tidak bisa dipesan
- [ ] Tombol WhatsApp membuka chat dengan pesan yang benar
- [ ] Tes lulus
- [ ] Semua perubahan sudah di-commit dan di-push
:::

Berikutnya: [Langkah 4: Online pertama kali](/praktik/online-pertama/).
