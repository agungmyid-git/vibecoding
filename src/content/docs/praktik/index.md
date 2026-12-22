---
title: Gambaran proyek katalog warung
description: Proyek praktik dari nol sampai online. Kita membangun katalog produk untuk warung, lengkap dengan prompt di setiap langkah.
sidebar:
  order: 0
  label: Gambaran proyek
---

Membaca teori itu penting, tapi kebanyakan orang baru benar-benar paham setelah membangun sesuatu sampai jadi. Di bagian ini kita membangun satu aplikasi nyata bersama AI, langkah demi langkah, dari folder kosong sampai bisa dibuka siapa saja di internet.

## Apa yang kita bangun

**Katalog online untuk Warung Bu Sari**, warung sembako dan jajanan rumahan (contoh fiktif, silakan ganti dengan usahamu sendiri).

Untuk pelanggan:
- Melihat daftar produk lengkap dengan foto, harga, dan kategori
- Mencari produk dan menyaring per kategori
- Menekan tombol **Pesan lewat WhatsApp** yang langsung membuka chat dengan pesan berisi nama produk
- Bisa dibuka dengan nyaman di HP

Untuk pemilik warung:
- Masuk ke halaman admin dengan email dan kata sandi
- Menambah, mengubah harga, menandai stok habis, dan menghapus produk
- Mengunggah foto produk dari HP

Yang **sengaja tidak** kita buat di versi pertama: keranjang belanja, pembayaran online, akun pelanggan, dan pengiriman. Pesanan cukup lewat WhatsApp seperti biasa. Semua itu bisa ditambahkan nanti kalau memang dibutuhkan. Inilah yang disebut [MVP](/perencanaan/kebutuhan-produk/): versi paling kecil yang sudah berguna.

## Tahapan

| Langkah | Hasilnya | Perkiraan waktu |
|---|---|---|
| [1. Persiapan](/praktik/persiapan/) | Akun, alat, dan folder proyek dengan file aturan AI | 1–2 jam |
| [2. Rencana](/praktik/rencana/) | Dokumen rencana dan rancangan data | 30–60 menit |
| [3. Katalog pertama](/praktik/katalog-pertama/) | Halaman katalog dengan data contoh, berjalan di komputermu | 1–2 jam |
| [4. Online pertama kali](/praktik/online-pertama/) | Katalog bisa dibuka di internet | 30–60 menit |
| [5. Database & halaman admin](/praktik/database-dan-admin/) | Produk disimpan di database, pemilik bisa mengubah sendiri | 2–4 jam |
| [6. Uji dan amankan](/praktik/uji-dan-amankan/) | Tes otomatis, review keamanan, backup | 1–2 jam |
| [7. Setelah online](/praktik/setelah-online/) | Memantau, menerima masukan, dan merencanakan fitur berikutnya | berkelanjutan |

Waktunya bisa jauh berbeda untuk tiap orang. Tidak apa-apa dikerjakan beberapa hari.

## Alat dan biaya

| Kebutuhan | Yang dipakai di contoh ini | Biaya |
|---|---|---|
| Asisten AI | Claude Code, Cursor, Codex, atau alat lain yang bisa mengubah file di komputermu | Tergantung paket langganan alatnya |
| Kerangka situs | [Astro](https://astro.build) | Gratis |
| Database, login, penyimpanan foto | [Supabase](https://supabase.com) | Gratis untuk skala warung |
| Hosting | [Cloudflare Workers](https://workers.cloudflare.com) | Gratis untuk skala warung |
| Penyimpanan kode | GitHub | Gratis |
| Domain sendiri (opsional) | Misalnya `warungbusari.my.id` | Sekitar puluhan ribu rupiah per tahun |

Kamu boleh memakai alat lain. Prinsip dan urutan langkahnya tetap sama, cukup sebutkan pilihanmu ke AI.

:::note[Kenapa tidak pakai pembuat aplikasi instan saja?]
Alat seperti Lovable atau Bolt juga bisa membuat katalog seperti ini dengan cepat, dan itu pilihan yang sah. Proyek praktik ini memakai editor atau agen AI di komputer sendiri supaya kamu melihat dan memahami setiap bagian: kode, Git, database, aturan akses, dan deploy. Pemahaman itu berguna apa pun alat yang kamu pakai nanti.
:::

## Cara mengikuti

- Kerjakan **berurutan**. Setiap langkah dibangun di atas langkah sebelumnya.
- Setiap langkah punya **prompt siap salin**. Ganti bagian dalam `[kurung siku]`.
- Di akhir setiap langkah ada kotak **Cek sebelum lanjut**. Jangan lanjut sebelum semuanya terpenuhi.
- Hasil AI tidak akan persis sama dengan contoh di sini. Itu wajar. Yang penting perilakunya sesuai.
- Kalau macet, baca [Troubleshooting](/operasional/troubleshooting/) dan [Saat AI terjebak dalam lingkaran](/ai/alur-kerja/#saat-ai-terjebak-dalam-lingkaran).

Siap? Mulai dari [Persiapan](/praktik/persiapan/).
