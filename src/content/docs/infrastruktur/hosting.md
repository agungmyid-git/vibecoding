---
title: Hosting & tempat aplikasi berjalan
description: Jenis-jenis hosting, dari situs statis sampai server sendiri, dan cara memilihnya.
sidebar:
  order: 1
---

"Aplikasi saya jalan di laptop, tapi bagaimana caranya supaya bisa dipakai orang lain?" Jawabannya: **deploy**, yaitu memindahkan aplikasi ke komputer yang selalu menyala dan terhubung ke internet.

## Jenis hosting

| Jenis | Cara kerja | Contoh | Cocok untuk |
|---|---|---|---|
| **Static hosting** | Menyajikan file jadi lewat CDN | Cloudflare Pages/Workers, Netlify, GitHub Pages | Situs konten, landing page, SPA |
| **Serverless / edge** | Kodemu dijalankan hanya saat ada permintaan, penyedia mengurus servernya | Vercel, Cloudflare Workers, Netlify Functions, AWS Lambda | Aplikasi full-stack modern |
| **PaaS (Platform as a Service)** | Kamu kirim kode, platform menjalankannya sebagai server yang terus menyala | Railway, Render, Fly.io, Heroku | Backend yang butuh proses terus berjalan, WebSocket, job panjang |
| **VPS** | Kamu menyewa mesin virtual dan mengurus semuanya sendiri | DigitalOcean, Hetzner, Biznet Gio, IDCloudHost | Butuh kendali penuh, dan kamu siap mengelola server |
| **Shared hosting** | Berbagi server dengan banyak pelanggan, biasanya PHP | Niagahoster/Hostinger, Rumahweb | WordPress, aplikasi PHP sederhana |

:::tip[Rekomendasi untuk vibecoder]
Mulailah dengan **serverless/PaaS** (Vercel, Cloudflare, Railway, Render). Penyedia mengurus update keamanan server, HTTPS, dan scaling dasar. Hindari VPS sampai kamu paham cara mengamankan server Linux, karena server yang tidak dirawat cepat sekali menjadi sasaran serangan.
:::

## Apa itu CDN?

**Content Delivery Network** adalah jaringan server di banyak kota di seluruh dunia yang menyimpan salinan file situsmu. Pengguna di Jakarta mendapat file dari server terdekat, bukan dari Amerika. Hasilnya lebih cepat dan lebih tahan terhadap lonjakan trafik.

## Hal yang berbeda di server dibanding di laptop

Banyak aplikasi yang "jalan di laptop" gagal di server karena:
- **Environment variable belum diisi** di dasbor hosting
- **Sistem file sementara.** Di serverless, file yang ditulis ke disk hilang setelah permintaan selesai. Simpan file di object storage.
- **Batas waktu eksekusi.** Fungsi serverless biasanya dibatasi beberapa detik sampai beberapa menit. Proses panjang harus dipindahkan ke antrean (queue).
- **Versi Node/Python berbeda.** Tentukan versinya secara eksplisit.
- **Huruf besar/kecil nama file.** Windows dan Mac tidak membedakan `Logo.png` dan `logo.png`, tapi server Linux membedakannya.
- **Alamat localhost.** Kode yang memanggil `http://localhost:3000` tidak akan berfungsi di server.

## Wilayah (region)

Pilih region server dan database yang **berdekatan satu sama lain**, dan sebaiknya dekat dengan penggunamu (misalnya Singapura untuk pengguna Indonesia). Server di Amerika yang memanggil database di Singapura akan lambat di setiap query.
