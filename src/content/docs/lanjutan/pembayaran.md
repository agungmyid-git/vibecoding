---
title: Integrasi pembayaran
description: Menerima pembayaran online di Indonesia dengan aman, dari memilih payment gateway sampai menangani webhook.
sidebar:
  order: 1
---

Begitu aplikasimu mulai menerima uang, taruhannya naik. Kesalahan kecil bisa berarti pesanan lunas tapi tidak tercatat, pesanan tercatat lunas padahal belum dibayar, atau data pembayaran bocor. Kabar baiknya, hampir semua bagian yang sulit sudah ditangani oleh **payment gateway**. Tugasmu adalah menyambungkannya dengan benar.

## Payment gateway di Indonesia

| Penyedia | Catatan |
|---|---|
| **Midtrans** | Populer, dokumentasi lengkap, ada Snap (halaman bayar siap pakai) |
| **Xendit** | Banyak dipakai startup, API rapi, mendukung invoice dan payment link |
| **DOKU** | Salah satu pemain lama, banyak dipakai korporasi |
| **iPaymu, Duitku, Tripay** | Alternatif dengan proses daftar yang lebih ringan untuk usaha kecil |

Metode pembayaran yang umum didukung: **QRIS**, **Virtual Account** (BCA, BNI, BRI, Mandiri, dan lainnya), **e-wallet** (GoPay, OVO, DANA, ShopeePay), **kartu kredit/debit**, dan **gerai ritel** (Alfamart, Indomaret).

:::tip
Penyedia payment gateway yang resmi berizin Bank Indonesia sebagai Penyedia Jasa Pembayaran. Sebagai merchant, kamu umumnya cukup mendaftar dan lolos verifikasi usaha (KYC) di penyedia tersebut. Bandingkan biaya per transaksi tiap metode, karena besarnya berbeda-beda.
:::

## Prinsip yang tidak boleh dilanggar

### 1. Jangan pernah menyimpan data kartu sendiri
Gunakan halaman pembayaran atau komponen resmi dari penyedia (misalnya Midtrans Snap, Xendit Invoice/Payment Link). Data kartu langsung dikirim ke penyedia, tidak pernah melewati servermu. Ini membebaskanmu dari sebagian besar kewajiban standar keamanan kartu (PCI DSS) yang sangat berat.

### 2. Harga dihitung di server
```js
// BERBAHAYA: total dari browser bisa diubah pengguna jadi Rp1
const { total } = await request.json();
await buatTransaksi({ total });

// AMAN: server menghitung ulang dari database
const { items } = await request.json();
const total = await hitungTotalDariDatabase(items);
await buatTransaksi({ total });
```

### 3. Status lunas hanya dari server ke server
Halaman "Terima kasih, pembayaran berhasil" di browser **bukan bukti pembayaran**. Pengguna bisa membuka URL itu langsung. Satu-satunya sumber kebenaran adalah:
- **Webhook/notifikasi** dari penyedia yang tanda tangannya sudah diverifikasi, atau
- Hasil **pengecekan status** langsung ke API penyedia dari server.

### 4. Server key hanya di backend
Server key (Midtrans) atau secret key (Xendit) memberi akses penuh ke akun pembayaranmu. Simpan sebagai [environment variable](/keamanan/rahasia-dan-api-key/) di server. Client key memang boleh ada di frontend.

## Alur pembayaran yang benar

```text
1. Pengguna klik "Bayar"
2. Frontend → Backend: kirim ID produk/keranjang (BUKAN harga)
3. Backend: hitung total, buat pesanan berstatus "menunggu_pembayaran",
   minta token/link pembayaran ke penyedia
4. Frontend: tampilkan halaman/popup pembayaran resmi penyedia
5. Pengguna membayar
6. Penyedia → Backend (webhook): "pesanan X lunas"
7. Backend: verifikasi tanda tangan → cek nominal cocok → cek status belum diproses
   → ubah status jadi "lunas" → kirim email/aktifkan layanan
8. Frontend: menampilkan status dengan bertanya ke backend
```

## Menangani webhook dengan benar

- **Verifikasi keaslian.** Midtrans menyertakan `signature_key` (hash SHA-512 dari `order_id + status_code + gross_amount + server_key`). Xendit menyertakan header `x-callback-token` yang harus dicocokkan dengan token di dasbor. Tolak notifikasi yang tidak lolos verifikasi.
- **Cocokkan nominal dan ID pesanan** dengan data di databasemu.
- **Idempoten.** Notifikasi bisa terkirim lebih dari sekali. Simpan ID transaksi yang sudah diproses dan abaikan duplikatnya, supaya layanan tidak aktif dua kali atau stok tidak berkurang dua kali.
- **Tangani semua status**, bukan hanya sukses: `pending`, `expire`, `cancel`, `deny`, `refund`.
- **Jawab cepat** (status 200), lalu kerjakan proses berat seperti kirim email di belakang layar.
- **Catat di log** setiap notifikasi yang diterima, untuk keperluan rekonsiliasi.

## Mode sandbox dulu

Semua penyedia punya mode **sandbox/test** dengan kunci terpisah dan nomor kartu uji. Uji seluruh skenario di sana: berhasil, gagal, kedaluwarsa, notifikasi ganda, dan nominal yang tidak cocok. Baru pindah ke kunci produksi setelah semuanya lulus.

## Rekonsiliasi

Setidaknya seminggu sekali, cocokkan daftar transaksi di dasbor penyedia dengan data pesanan di databasemu. Selisih sekecil apa pun menandakan ada bug atau webhook yang terlewat.

```text
Integrasikan Midtrans Snap untuk checkout. Ketentuan:
- Total dihitung di server dari database, bukan dari request.
- Pesanan dibuat dengan status menunggu_pembayaran sebelum memanggil Snap.
- Endpoint webhook memverifikasi signature_key, mencocokkan gross_amount,
  dan idempoten (tidak memproses transaksi yang sama dua kali).
- Tangani status settlement, capture, pending, expire, cancel, deny, refund.
- Server key hanya dari environment variable.
- Tulis tes untuk webhook: tanda tangan salah, nominal salah, notifikasi ganda.
```

## Pajak dan administrasi

Kalau usahamu sudah menghasilkan, konsultasikan kewajiban perpajakan (misalnya PPN dan PPh) dengan konsultan pajak. Simpan bukti transaksi dan buat laporan penjualan yang bisa diekspor dari aplikasimu.
