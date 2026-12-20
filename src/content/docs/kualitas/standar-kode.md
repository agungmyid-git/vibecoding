---
title: Standar kode & pengecekan otomatis
description: Linter, formatter, dan type checker sebagai penjaga mutu otomatis untuk kode buatan AI.
sidebar:
  order: 2
---

Pengecekan otomatis menangkap banyak kesalahan AI tanpa kamu harus membaca setiap baris.

## Tiga penjaga utama

| Alat | Fungsi | Contoh |
|---|---|---|
| **Type checker** | Memastikan tipe data konsisten | TypeScript (`tsc --noEmit`) |
| **Linter** | Menemukan pola kode bermasalah dan potensi bug | ESLint, Biome, Ruff (Python) |
| **Formatter** | Merapikan gaya penulisan secara seragam | Prettier, Biome |

Jalankan ketiganya:
- Di editor, otomatis saat menyimpan file
- Sebelum commit, misalnya lewat `husky` + `lint-staged`
- Di CI pada setiap push (lihat [CI/CD](/infrastruktur/ci-cd/))

## TypeScript mode ketat

Di `tsconfig.json`, aktifkan:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
```

Lalu larang AI melemahkannya. Tambahkan ke file instruksi proyek:

```markdown
- Jangan pakai `any`, `@ts-ignore`, atau `eslint-disable` tanpa alasan tertulis.
- `npm run typecheck`, `npm run lint`, dan `npm run test` harus lulus sebelum tugas dianggap selesai.
```

## Prinsip kode yang mudah dirawat

Kamu tidak harus menulisnya sendiri, tapi kenali tandanya saat meninjau:
- **Nama yang jelas**: `hitungTotalPesanan` lebih baik daripada `calc2`.
- **Fungsi kecil dengan satu tugas.** File berisi 2.000 baris adalah tanda bahaya.
- **Tidak ada duplikasi berlebihan.** Logika yang sama di 5 tempat berarti 5 tempat yang harus diperbaiki saat ada bug.
- **Struktur folder yang konsisten.**
- **Komentar menjelaskan "kenapa", bukan "apa".**

```text
Tinjau kualitas kode di folder ini. Cari: duplikasi, fungsi terlalu panjang,
penamaan yang membingungkan, kode mati yang tidak terpakai, dan
penanganan error yang tidak konsisten. Usulkan refactor bertahap yang
tidak mengubah perilaku aplikasi.
```
