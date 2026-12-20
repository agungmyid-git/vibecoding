---
title: Penanganan insiden
description: Apa yang harus dilakukan saat aplikasi mati, data bocor, atau terjadi serangan.
sidebar:
  order: 3
---

Cepat atau lambat, sesuatu akan rusak di produksi. Yang membedakan aplikasi profesional bukan karena tidak pernah bermasalah, tapi karena **cara menanganinya**.

## Saat terjadi insiden

1. **Akui dan nilai dampaknya.** Siapa yang terdampak? Seberapa parah? Apakah ada data yang bocor?
2. **Hentikan pendarahan dulu.** Pilihan cepat:
   - Rollback ke versi terakhir yang berfungsi
   - Matikan fitur bermasalah (feature flag)
   - Aktifkan mode pemeliharaan
   - Cabut key yang bocor
   - Blokir IP/akun penyerang (Cloudflare WAF)
3. **Komunikasikan.** Beri tahu pengguna dengan jujur dan singkat: apa yang terjadi, apa dampaknya, kapan diperkirakan pulih. Diam membuat pengguna makin cemas.
4. **Perbaiki dengan tenang** memakai metode [troubleshooting](/operasional/troubleshooting/).
5. **Pastikan pulih sepenuhnya** dan pantau beberapa waktu.

## Kalau terjadi kebocoran data

:::danger
1. Tutup celahnya dan cabut semua kredensial yang mungkin terekspos.
2. Simpan bukti: log, waktu kejadian, data apa yang terakses.
3. Nilai data pribadi apa yang terdampak dan milik berapa orang.
4. Sesuai UU PDP, beri tahu pemilik data dan lembaga terkait **paling lambat 3 × 24 jam**: data apa yang terungkap, kapan dan bagaimana, serta upaya penanganannya.
5. Sarankan pengguna mengganti password kalau relevan.
:::

## Postmortem tanpa menyalahkan

Setelah insiden selesai, tulis catatan singkat:

```markdown
## Insiden: Halaman checkout error 500 (2026-03-10, 19.00–19.45 WIB)
Dampak: ±40 pengguna gagal checkout.
Kronologi: 18.55 deploy → 19.00 error mulai → 19.20 terdeteksi dari laporan pengguna → 19.40 rollback → 19.45 pulih.
Akar masalah: migrasi mengganti nama kolom, kode lama masih memakainya.
Kenapa tidak tertangkap: tidak ada tes untuk checkout, tidak ada alert error 5xx.
Tindak lanjut:
- [ ] Tambah tes E2E checkout
- [ ] Pasang alert Sentry untuk lonjakan error
- [ ] Prosedur migrasi bertahap (lihat panduan migrasi)
```

Fokusnya pada **sistem dan proses**, bukan menyalahkan orang (atau AI). Tujuannya agar kejadian yang sama tidak terulang.

## Siapkan sebelum terjadi

- Tahu cara rollback di hostingmu
- Tahu cara mencabut setiap key penting
- Punya backup yang sudah pernah diuji
- Punya kanal untuk menghubungi pengguna (email, halaman status, media sosial)
- Simpan daftar ini di `docs/runbook.md`
