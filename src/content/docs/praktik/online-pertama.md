---
title: "Langkah 4: Online pertama kali"
description: Memasang katalog di internet dengan Cloudflare Workers, menyambungkannya ke GitHub agar setiap push otomatis terpasang, dan memakai domain sendiri.
sidebar:
  order: 4
---

Kenapa online sekarang, padahal datanya masih contoh? Karena memasang aplikasi ke internet sering memunculkan masalah yang tidak terlihat di komputer sendiri. Lebih mudah menyelesaikannya saat aplikasi masih kecil. Kamu juga bisa langsung menunjukkannya ke Bu Sari untuk minta pendapat.

Latar belakang: [Hosting](/infrastruktur/hosting/) dan [CI/CD](/infrastruktur/ci-cd/).

## 1. Siapkan konfigurasi Cloudflare

```text
Siapkan proyek ini agar bisa di-deploy ke Cloudflare Workers sebagai situs
statis (static assets). Buat wrangler.jsonc dengan nama "katalog-warung",
folder hasil build ./dist, dan halaman 404 dari Astro. Tambahkan perintah
deploy di package.json. Jangan jalankan deploy dulu, jelaskan dulu apa
yang akan terjadi.
```

## 2. Sambungkan ke GitHub

Dengan cara ini, setiap kali kamu push ke GitHub, Cloudflare otomatis membangun dan memasang versi terbaru.

1. Push semua perubahan ke GitHub.
2. Buka dashboard Cloudflare, masuk ke **Workers & Pages**, pilih **Create**, lalu **Import a repository**.
3. Hubungkan akun GitHub-mu dan pilih repository `katalog-warung`.
4. Periksa pengaturan build: perintah build `npm run build`, perintah deploy `npx wrangler deploy`.
5. Simpan dan tunggu sampai selesai. Kamu akan mendapat alamat seperti `katalog-warung.[akunmu].workers.dev`.

Tampilan dashboard bisa berubah dari waktu ke waktu. Kalau berbeda dari langkah di atas, tunjukkan screenshot-nya ke AI dan minta panduan.

## 3. Periksa hasilnya

Buka alamat itu di HP dan laptop. Ulangi uji dari langkah 3. Kalau ada yang berbeda dari di komputermu, salin pesan error dari log build di dashboard dan minta bantuan AI:

```text
Deploy ke Cloudflare gagal (atau tampilannya berbeda dari di lokal).
Ini log build-nya: [tempel]. Cari akar masalahnya dulu sebelum mengubah
apa pun, lalu jelaskan dengan bahasa sederhana.
```

## 4. Domain sendiri (opsional)

Alamat `workers.dev` sudah cukup untuk mulai. Kalau ingin alamat seperti `warungbusari.my.id`:

1. Beli domain di registrar mana saja. Domain `.my.id` biasanya termurah untuk perorangan.
2. Tambahkan domain ke Cloudflare dan ganti nameserver sesuai petunjuknya. Lihat [Domain & DNS](/infrastruktur/domain-dns/).
3. Di pengaturan Worker, buka **Domains & Routes**, lalu tambahkan **Custom Domain**. HTTPS aktif otomatis.

:::note[Cek sebelum lanjut]
- [ ] Katalog bisa dibuka dari internet lewat HTTPS
- [ ] Push ke GitHub otomatis memicu deploy baru (coba ubah satu teks kecil)
- [ ] Sudah ditunjukkan ke calon pengguna dan masukannya dicatat
:::

Berikutnya: [Langkah 5: Database & halaman admin](/praktik/database-dan-admin/).
