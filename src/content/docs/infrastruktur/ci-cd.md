---
title: CI/CD & otomatisasi deploy
description: Menjalankan tes dan deploy secara otomatis setiap kali kode berubah.
sidebar:
  order: 4
---

- **CI (Continuous Integration)**: setiap kali kode di-push, tes, lint, dan build dijalankan otomatis.
- **CD (Continuous Deployment/Delivery)**: kalau semua pengecekan lulus, aplikasi di-deploy otomatis.

Manfaatnya bagi vibecoder: kamu tidak bisa "lupa" menjalankan tes, dan proses deploy selalu sama setiap kali, sehingga lebih kecil kemungkinan salah langkah.

## Contoh GitHub Actions

Simpan di `.github/workflows/ci.yml`:

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  cek:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
      - run: npm run build
```

Banyak hosting (Vercel, Netlify, Cloudflare) juga bisa langsung terhubung ke repo GitHub dan deploy otomatis setiap ada push ke `main`, serta membuat preview untuk setiap pull request.

## Prinsip deploy yang aman

1. **Deploy sering, dalam ukuran kecil.** Perubahan kecil lebih mudah dicari kesalahannya.
2. **Bisa dibatalkan (rollback) dengan cepat.** Pastikan kamu tahu cara kembali ke versi sebelumnya di hostingmu. Biasanya cukup satu klik di dasbor.
3. **Jangan deploy saat tidak bisa memantau.** Hindari deploy Jumat sore lalu pergi berlibur.
4. **Migrasi database dipikirkan terpisah.** Kode bisa di-rollback dengan mudah, data tidak.
5. **Rahasia CI disimpan di GitHub Secrets**, tidak ditulis di file workflow.

## Feature flag

Untuk fitur besar, gunakan *feature flag*: kode baru sudah di-deploy, tapi baru diaktifkan untuk sebagian pengguna (atau hanya untukmu). Kalau bermasalah, matikan flag-nya tanpa perlu deploy ulang.

## Contoh: deploy otomatis ke Cloudflare Workers

Setelah job pengecekan lulus, tambahkan job deploy yang hanya berjalan di branch `main`:

```yaml
  deploy:
    needs: cek
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - run: npx wrangler deploy
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
```

Buat API token di dasbor Cloudflare (My Profile → API Tokens) dengan izin **seminimal mungkin**, misalnya hanya "Edit Cloudflare Workers" untuk akun tersebut, lalu simpan di GitHub Secrets.

## Saat CI gagal

1. Buka tab **Actions** di GitHub, klik run yang merah, lalu klik langkah yang gagal untuk melihat log-nya.
2. Jalankan perintah yang sama di komputermu (`npm run lint`, `npm test`, dan seterusnya) untuk mereproduksi.
3. Perbaiki penyebabnya. Jangan menonaktifkan langkah CI atau menandai tes sebagai "skip" agar lolos.

```text
Job CI ini gagal. Ini log-nya: [tempel]. Jelaskan penyebabnya dan perbaiki
kodenya. Jangan mengubah file workflow atau menonaktifkan tes.
```
