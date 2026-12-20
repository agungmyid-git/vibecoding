---
title: Prompt sebagai spesifikasi
description: Cara menulis instruksi yang menghasilkan kode berkualitas, bukan sekadar kode yang jalan.
sidebar:
  order: 2
---

Engineer berpengalaman menulis **spesifikasi** sebelum menulis kode. Bagi vibecoder, prompt adalah spesifikasi itu. Prompt yang samar menghasilkan aplikasi yang samar.

## Prompt lemah vs prompt kuat

**Lemah:**
```text
Buatkan fitur login.
```

**Kuat:**
```text
Tambahkan fitur login ke aplikasi ini.

Konteks:
- Stack: Next.js 15 (App Router), TypeScript, Supabase Auth.
- Pengguna adalah guru di sekolah kami, sekitar 50 orang.

Kebutuhan:
- Login dengan email dan password, plus "lupa password" via email.
- Setelah login, arahkan ke /dashboard.
- Halaman /dashboard dan semua route di /admin hanya bisa diakses jika sudah login.
  Pengecekan harus dilakukan di server (middleware), bukan hanya di komponen.
- Pesan error tidak boleh membedakan "email tidak terdaftar" dan "password salah".

Batasan:
- Jangan menambah library baru selain @supabase/ssr.
- Jangan mengubah file di luar folder app/(auth) dan middleware.ts tanpa bertanya.

Sebelum menulis kode, jelaskan rencanamu dan file apa saja yang akan diubah.
```

## Struktur prompt yang baik

1. **Tujuan**: apa yang ingin dicapai, dan untuk siapa.
2. **Konteks**: stack teknologi, kondisi kode sekarang, keputusan yang sudah diambil.
3. **Kebutuhan**: perilaku yang diharapkan, termasuk kasus khusus.
4. **Batasan**: apa yang tidak boleh dilakukan.
5. **Kriteria selesai**: bagaimana kita tahu fiturnya sudah benar.
6. **Format kerja**: minta rencana dulu, atau langsung kerjakan.

## Pikirkan kasus tepi (edge case)

Pengguna nyata tidak selalu berperilaku seperti yang kamu bayangkan. Untuk setiap fitur, pikirkan:

- Bagaimana kalau isian kosong? Terlalu panjang? Berisi emoji atau karakter aneh?
- Bagaimana kalau tombol diklik dua kali cepat-cepat?
- Bagaimana kalau koneksi putus di tengah proses?
- Bagaimana kalau dua orang mengubah data yang sama bersamaan?
- Bagaimana kalau pengguna mengganti ID di URL untuk melihat data orang lain?
- Bagaimana tampilannya kalau datanya nol? Kalau datanya sepuluh ribu?

Kamu tidak harus tahu jawabannya. Cukup minta AI ikut memikirkannya:

```text
Sebelum mengerjakan, buat daftar edge case dan skenario penyalahgunaan
untuk fitur ini, lalu jelaskan bagaimana masing-masing akan ditangani.
```

## Tunjukkan, jangan hanya ceritakan

Satu gambar sering lebih jelas daripada tiga paragraf. Sebagian besar alat AI bisa menerima gambar, jadi manfaatkan:

- **Sketsa tangan.** Gambar susunan halaman di kertas, foto, lalu lampirkan. Tidak perlu rapi.
- **Screenshot aplikasi lain** yang tampilannya kamu suka, sebagai contoh gaya (bukan untuk ditiru persis).
- **Screenshot masalah.** Saat tampilan berantakan, kirim gambarnya beserta keterangan: "di HP, tombol ini tertutup menu".
- **Contoh data dan file.** Lampirkan contoh file Excel yang akan diimpor, contoh struk, atau dokumen yang formatnya harus diikuti.
- **Kode yang sudah benar.** "Buat halaman Pesanan dengan pola yang sama seperti `src/pages/produk.tsx`."

```text
Ini sketsa halaman dashboard yang saya mau (terlampir). Di atas ada
ringkasan penjualan hari ini, di bawahnya tabel 10 pesanan terbaru.
Ikuti gaya komponen yang sudah ada di proyek. Tanyakan dulu kalau ada
bagian sketsa yang kurang jelas.
```

## Minta AI berpikir dulu

Untuk masalah yang rumit (desain database, bug yang membingungkan, fitur yang menyentuh banyak bagian), jangan langsung minta kode. Minta AI menimbang dulu:

```text
Jangan tulis kode dulu. Pikirkan beberapa cara untuk menyelesaikan ini,
bandingkan kelebihan dan kekurangannya, lalu rekomendasikan satu.
```

Banyak alat juga punya **mode rencana** atau **mode berpikir** yang membuat AI menyusun rencana sebelum mengubah file. Pakai mode ini untuk pekerjaan besar.

## Beri AI sebuah peran

Menyebut peran membantu AI memakai sudut pandang yang tepat:

- "Sebagai peninjau keamanan, periksa kode login ini."
- "Sebagai peneliti UX, apa yang akan membingungkan pengguna baru di alur pendaftaran ini?"
- "Sebagai pengguna lansia yang jarang memakai HP, coba jelaskan langkah checkout ini."

Peran tidak membuat AI tiba-tiba ahli, tapi membantu mengarahkan apa yang ia perhatikan.

## Satu tugas dalam satu waktu

Prompt "buatkan aplikasi toko online lengkap" akan menghasilkan ribuan baris kode yang tidak bisa kamu periksa. Pecah menjadi langkah kecil yang masing-masing bisa dites:

1. Struktur database produk
2. Halaman daftar produk (data contoh)
3. Halaman detail produk
4. Keranjang belanja
5. Login
6. Checkout
7. ...dan seterusnya

Setelah tiap langkah: tes, baca diff, commit. Baru lanjut ke langkah berikutnya.
