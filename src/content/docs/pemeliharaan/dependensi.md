---
title: Merawat dependensi & versi
description: Menjaga aplikasi tetap aman dan mutakhir tanpa merusaknya.
sidebar:
  order: 1
---

Aplikasi yang dirilis lalu dibiarkan akan "membusuk": library usang menyimpan celah keamanan, versi runtime berhenti didukung, dan semakin lama ditunda, semakin sulit diperbarui.

## Semantic versioning

Versi paket biasanya berformat `MAYOR.MINOR.PATCH`, misalnya `4.2.1`:
- **PATCH** (`4.2.1` → `4.2.2`): perbaikan bug. Umumnya aman.
- **MINOR** (`4.2` → `4.3`): fitur baru yang tetap kompatibel. Umumnya aman.
- **MAYOR** (`4.x` → `5.0`): ada perubahan yang bisa merusak (*breaking changes*). **Baca catatan rilisnya** sebelum memperbarui.

## Rutinitas yang disarankan

| Frekuensi | Kegiatan |
|---|---|
| Otomatis | Dependabot/Renovate membuat PR pembaruan; CI menjalankan tes |
| Mingguan | Merge PR pembaruan patch/minor yang lulus tes |
| Bulanan | `npm audit`, tinjau pembaruan mayor |
| Per tahun | Periksa versi runtime (Node.js, Python) masih didukung |

## Pembaruan mayor bersama AI

```text
Saya ingin memperbarui [library] dari versi X ke Y. Baca panduan migrasi
resminya, lalu buat daftar perubahan yang memengaruhi proyek ini.
Kerjakan bertahap di branch terpisah, jalankan tes setelah setiap langkah.
```

:::caution
Pengetahuan AI punya batas waktu. Untuk library yang berkembang cepat, AI bisa menulis kode untuk versi lama. Minta AI membaca dokumentasi versi terbaru, atau sebutkan versinya secara eksplisit di prompt dan file instruksi proyek.
:::
