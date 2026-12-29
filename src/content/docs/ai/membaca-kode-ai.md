---
title: Membaca dan meninjau kode AI
description: Kamu tidak perlu bisa menulis kode untuk bisa memeriksanya. Ini caranya.
sidebar:
  order: 4
---

Membaca kode jauh lebih mudah daripada menulisnya. Kamu tidak perlu memahami setiap baris. Yang perlu kamu kuasai adalah **mengenali tanda bahaya**.

## Baca diff, bukan seluruh file

Setiap kali AI selesai bekerja, lihat perubahan lewat panel Source Control di VS Code, `git diff`, atau tampilan Pull Request di GitHub. Tanyakan pada dirimu:

1. **Apakah jumlah perubahannya masuk akal?** Minta ubah warna tombol, tapi 15 file berubah? Curigai.
2. **Apakah ada yang dihapus tanpa diminta?** Baris merah yang tidak kamu duga adalah tanda bahaya.
3. **Apakah ada file sensitif yang tersentuh?** Misalnya konfigurasi keamanan, migrasi database, atau file `.env`.
4. **Apakah ada dependensi baru?** Cek perubahan di `package.json`.

## Tanda bahaya dalam kode

| Yang terlihat | Kenapa berbahaya |
|---|---|
| Teks seperti `sk_live_`, `sk-`, `AKIA`, `password = "..."` | Rahasia tertanam di kode |
| `eslint-disable`, `@ts-ignore`, `any` | Pengecekan otomatis dimatikan |
| `catch (e) {}` (catch kosong) | Error disembunyikan |
| `.skip`, `xit`, tes dihapus | Tes dinonaktifkan agar "lulus" |
| `dangerouslySetInnerHTML`, `innerHTML`, `eval(` | Celah XSS / eksekusi kode |
| Query SQL disusun dengan menggabung teks dan input pengguna | Celah SQL injection |
| `cors({ origin: '*' })` pada API dengan login | Siapa pun bisa memanggil API dari situs mana pun |
| `console.log` berisi data pengguna atau token | Data sensitif bocor ke log |
| `TODO`, `FIXME`, "implementasi sederhana untuk sekarang" | Pekerjaan belum selesai |
| Data contoh (mock) di kode produksi | Fitur terlihat jalan padahal palsu |

:::tip[Kenali AI slop]
Kode yang menggembung, logika berulang, dan tes pura-pura adalah tanda umum hasil AI yang asal jadi. Baca [AI slop dan cara mencegahnya](/kualitas/ai-slop/).
:::

## Minta AI meninjau AI

Gunakan sesi baru, atau model lain, sebagai peninjau. Peninjau yang tidak ikut menulis kode lebih jeli menemukan masalah.

```text
Kamu adalah senior engineer yang meninjau pull request ini.
Periksa dengan kritis, jangan berbasa-basi. Fokus pada:
1. Bug dan kesalahan logika
2. Celah keamanan (otorisasi, validasi input, rahasia, injection)
3. Kasus tepi yang tidak ditangani
4. Kode yang tidak perlu atau terlalu rumit
5. Perubahan di luar lingkup tugas
Beri tingkat keparahan untuk setiap temuan.
```

## Pahami minimal alur datanya

Untuk setiap fitur penting, kamu harus bisa menjawab:
- Data masuk dari mana?
- Divalidasi di mana?
- Izin dicek di mana?
- Disimpan di mana?
- Siapa saja yang bisa membacanya kembali?

Kalau belum bisa menjawab, minta AI menggambar alurnya:

```text
Gambarkan alur data fitur ini dari klik pengguna sampai tersimpan di database,
dalam bentuk diagram Mermaid. Tandai di mana validasi dan pengecekan izin terjadi.
```
