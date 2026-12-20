---
title: Cara kerja aplikasi web
description: Apa yang terjadi saat seseorang membuka aplikasimu, dari mengetik alamat sampai halaman muncul.
sidebar:
  order: 1
---

Sebelum membangun apa pun, pahami dulu perjalanan sebuah permintaan di internet. Hampir semua masalah yang akan kamu hadapi (error, lambat, tidak aman, tidak bisa diakses) terjadi di salah satu titik perjalanan ini.

## Perjalanan sebuah klik

Misalkan seseorang mengetik `toko-saya.com` di browser.

1. **DNS (buku telepon internet).** Browser bertanya ke server DNS: "Alamat IP untuk `toko-saya.com` berapa?" DNS menjawab, misalnya `104.21.5.10`. Komputer hanya mengerti alamat IP, sementara manusia lebih mudah mengingat nama domain.
2. **Koneksi aman (HTTPS/TLS).** Browser membuka koneksi terenkripsi ke server tersebut. Gembok di address bar berarti tidak ada pihak di tengah jalan (misalnya pemilik Wi-Fi publik) yang bisa membaca atau mengubah isi komunikasi.
3. **Request HTTP.** Browser mengirim permintaan: "Tolong kirim halaman `/`." Permintaan ini punya *method* (GET untuk mengambil, POST untuk mengirim data, dan lainnya), *header* (informasi tambahan seperti cookie login), dan kadang *body* (isi data, misalnya isian formulir).
4. **Server memproses.** Program di server menerima permintaan, mungkin mengambil data dari database, lalu menyusun jawaban.
5. **Response HTTP.** Server mengirim jawaban beserta *status code*: `200` berarti berhasil, `404` tidak ditemukan, `500` ada error di server.
6. **Browser menampilkan.** Browser membaca HTML (struktur), CSS (tampilan), dan JavaScript (perilaku), lalu menggambar halaman di layar.

## Status code yang wajib kamu kenali

| Kode | Arti | Biasanya karena |
|---|---|---|
| 200 | OK | Semuanya berjalan |
| 301/302 | Dialihkan | Halaman pindah alamat |
| 400 | Bad Request | Data yang dikirim tidak sesuai format |
| 401 | Unauthorized | Belum login atau token tidak valid |
| 403 | Forbidden | Sudah login, tapi tidak punya izin |
| 404 | Not Found | Alamat salah atau data tidak ada |
| 429 | Too Many Requests | Terlalu banyak permintaan, terkena rate limit |
| 500 | Internal Server Error | Ada bug atau crash di server |
| 502/503/504 | Gateway/Service error | Server mati, kelebihan beban, atau terlalu lama menjawab |

:::tip
Saat aplikasi error, langkah pertama adalah mencari tahu **status code-nya**. Kode 4xx berarti masalah ada di sisi permintaan (pengguna atau frontend). Kode 5xx berarti masalah ada di server. Ini langsung mempersempit area pencarian.
:::

## Client dan server

- **Client** adalah pihak yang meminta: browser, aplikasi HP, atau program lain.
- **Server** adalah pihak yang melayani: komputer yang selalu menyala di pusat data, menjalankan programmu.

Aturan emas yang harus selalu diingat: **semua yang berjalan di client bisa dilihat dan diubah oleh pengguna.** Pengguna bisa membuka DevTools (tekan F12 di browser), membaca seluruh JavaScript-mu, melihat setiap permintaan yang dikirim, dan mengirim permintaan palsu. Karena itu:

- Rahasia (API key, password database) **tidak boleh** ada di kode client.
- Pengecekan hak akses ("apakah orang ini boleh menghapus data?") **wajib** dilakukan di server.
- Validasi di formulir browser hanya untuk kenyamanan pengguna. Validasi sungguhan tetap harus dilakukan ulang di server.

## Coba sendiri

Buka situs apa saja, tekan F12, pilih tab **Network**, lalu muat ulang halaman. Kamu akan melihat setiap request, status code-nya, berapa lama waktunya, dan isinya. Ini alat diagnosis paling penting yang akan kamu pakai berulang kali.
