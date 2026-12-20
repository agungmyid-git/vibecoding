---
title: Keamanan dependensi
description: Library pihak ketiga adalah kode orang lain yang berjalan di aplikasimu. Ini cara memilih dan merawatnya.
sidebar:
  order: 7
---

Aplikasi modern bisa memakai ratusan hingga ribuan paket. Setiap paket adalah pintu masuk potensial. Serangan rantai pasok (*supply chain attack*), yaitu menyusupkan kode jahat ke paket populer, semakin sering terjadi.

## Bahaya khusus untuk vibecoder: paket halusinasi

AI kadang menyarankan nama paket yang **tidak pernah ada**. Penyerang memanfaatkan ini dengan mendaftarkan nama-nama yang sering dihalusinasi AI, lalu mengisinya dengan kode jahat. Teknik ini disebut **slopsquatting**.

Sebelum menginstal paket yang disarankan AI, cek di [npmjs.com](https://www.npmjs.com) atau [pypi.org](https://pypi.org):
- Apakah paketnya ada, dan namanya persis sama (waspadai salah ketik seperti `reqeusts`)?
- Berapa unduhan mingguannya? Paket populer biasanya ratusan ribu ke atas.
- Kapan terakhir diperbarui? Siapa pembuatnya? Apakah ada repo GitHub yang aktif?

## Memilih dependensi

- **Sesedikit mungkin.** Jangan menambah paket untuk hal yang bisa ditulis dalam beberapa baris.
- **Populer dan terawat.**
- **Lisensi sesuai** dengan penggunaanmu.

## Merawat dependensi

```bash
npm audit              # cek kerentanan yang diketahui
npm outdated           # lihat paket yang punya versi lebih baru
```

- Aktifkan **Dependabot** di GitHub (Settings → Code security) untuk peringatan dan PR pembaruan otomatis.
- Selalu commit **lockfile** (`package-lock.json`, `pnpm-lock.yaml`) agar versi yang terpasang di server sama dengan yang kamu tes.
- Di server/CI, gunakan `npm ci` (bukan `npm install`) agar instalasi mengikuti lockfile persis.
- Perbarui secara berkala, sedikit demi sedikit, dan tes setelah setiap pembaruan. Lihat [Pemeliharaan dependensi](/pemeliharaan/dependensi/).

:::caution
Jangan sembarangan menjalankan `npm audit fix --force`. Perintah ini bisa menaikkan versi besar (major) yang mengubah perilaku library dan merusak aplikasi.
:::
