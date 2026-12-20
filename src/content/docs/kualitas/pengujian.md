---
title: Pengujian (testing)
description: Kenapa tes adalah teman terbaik vibecoder, jenis-jenis tes, dan cara meminta AI menulisnya.
sidebar:
  order: 1
---

Tes adalah kode yang memeriksa apakah kode lain bekerja dengan benar. Bagi vibecoder, tes punya nilai khusus: **tes mendeteksi saat AI merusak sesuatu yang sebelumnya sudah berfungsi.** Tanpa tes, kamu hanya tahu ada yang rusak setelah pengguna mengeluh.

## Piramida pengujian

| Jenis | Menguji apa | Kecepatan | Jumlah ideal |
|---|---|---|---|
| **Unit test** | Satu fungsi kecil, misalnya fungsi hitung diskon | Sangat cepat | Banyak |
| **Integration test** | Beberapa bagian bersama, misalnya API + database | Sedang | Cukup |
| **End-to-end (E2E)** | Alur lengkap seperti pengguna di browser | Lambat | Sedikit, untuk alur paling penting |

Alat populer: **Vitest** atau **Jest** (unit/integrasi JavaScript), **Playwright** (E2E di browser), **pytest** (Python), **PHPUnit/Pest** (PHP).

## Contoh unit test

```ts
// hitungTotal.test.ts
import { describe, it, expect } from 'vitest';
import { hitungTotal } from './hitungTotal';

describe('hitungTotal', () => {
  it('menjumlahkan harga dikali jumlah', () => {
    expect(hitungTotal([{ harga: 10000, jumlah: 2 }])).toBe(20000);
  });
  it('menerapkan diskon persen', () => {
    expect(hitungTotal([{ harga: 10000, jumlah: 1 }], { diskonPersen: 10 })).toBe(9000);
  });
  it('tidak pernah menghasilkan total negatif', () => {
    expect(hitungTotal([{ harga: 10000, jumlah: 1 }], { diskonPersen: 150 })).toBe(0);
  });
  it('menolak jumlah negatif', () => {
    expect(() => hitungTotal([{ harga: 10000, jumlah: -1 }])).toThrow();
  });
});
```

Bahkan tanpa bisa menulisnya, kamu bisa **membaca** tes ini seperti daftar aturan bisnis. Ini juga cara bagus untuk memeriksa apakah AI memahami kebutuhanmu.

## Apa yang harus dites

Prioritaskan yang paling mahal kalau salah:
1. **Uang**: perhitungan harga, diskon, pajak, saldo
2. **Izin akses**: pengguna B tidak bisa melihat data pengguna A
3. **Alur utama**: daftar, login, transaksi inti
4. **Bug yang pernah terjadi**: setiap bug yang diperbaiki, buatkan tesnya agar tidak muncul lagi

## Meminta AI menulis tes

```text
Tulis tes untuk fitur [X] menggunakan Vitest. Sertakan:
- Kasus normal
- Kasus tepi (data kosong, nilai batas, karakter khusus)
- Kasus gagal (input tidak valid, pengguna tanpa izin)
Jangan ubah kode aplikasi. Kalau ada tes yang gagal karena bug di kode,
laporkan bug-nya, jangan ubah tesnya agar lulus.
```

:::caution[AI yang "mengakali" tes]
Saat tes gagal, AI kadang mengubah tesnya agar lulus, atau menambahkan `.skip`, alih-alih memperbaiki kode. Tuliskan larangan ini di file instruksi proyek, dan periksa diff file tes dengan teliti.
:::

## Jadikan tes kebiasaan bawaan

Kalau tidak diminta, kebanyakan alat AI langsung menulis fitur dan jarang menyertakan tes. Ubah kebiasaan itu sejak awal dengan menuliskannya di [file aturan proyek](/ai/konteks-dan-aturan/):

```text
Setiap kali membuat atau mengubah fitur, tulis juga tesnya dan jalankan
semua tes sebelum menyatakan pekerjaan selesai.
```

Untuk aplikasi web, beberapa **tes E2E** untuk alur terpenting (daftar, login, transaksi utama) sangat membantu menjaga produk tetap stabil, karena tes itu meniru apa yang benar-benar dilakukan pengguna.

## Ketemu bug? Tulis tesnya dulu

Saat menemukan bug, jangan langsung minta "perbaiki". Urutan yang lebih aman:

1. Minta AI menulis tes yang **mereproduksi bug** itu. Tes ini harus **gagal** dulu, sebagai bukti bug-nya tertangkap.
2. Baru minta AI memperbaiki kodenya sampai tes itu lulus.
3. Tes tersebut tetap disimpan, sehingga kalau bug yang sama muncul lagi suatu hari, kamu langsung tahu.

```text
Ada bug: [jelaskan]. Langkah 1: tulis tes yang mereproduksi bug ini dan
pastikan tesnya gagal. Tunjukkan hasilnya ke saya. Langkah 2: setelah saya
setuju, perbaiki kodenya sampai tes itu lulus tanpa mengubah tesnya.
```

## Mengenal TDD

**Test-driven development (TDD)** membalik urutan biasa: tulis tes dulu, baru tulis kodenya. Siklusnya pendek: tulis tes yang gagal, tulis kode secukupnya sampai lulus, lalu rapikan.

TDD cocok dipakai bersama AI karena tes menjadi **spesifikasi yang bisa dicek mesin**. Kamu menjelaskan perilaku yang diinginkan dalam bentuk tes, dan AI tahu persis kapan pekerjaannya selesai. Kamu tidak harus memakai TDD untuk semua hal. Mulailah dari bagian yang aturannya jelas dan penting, misalnya hitungan harga, diskon, atau hak akses.

Setelah tes tersedia, kamu juga bisa [merapikan kode](/pemeliharaan/utang-teknis/) secara rutin dengan lebih tenang, karena tes akan memberi tahu kalau ada yang rusak.

## Tes manual tetap penting

Sebelum rilis, coba sendiri alur-alur utama seperti pengguna sungguhan, di HP dan laptop, termasuk skenario "nakal": klik dua kali, tombol back, isian aneh, koneksi putus.
