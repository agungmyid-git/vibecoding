---
title: Memilih arsitektur
description: Pola arsitektur umum, kapan memakainya, dan cara mendokumentasikan pilihanmu.
sidebar:
  order: 2
---

Arsitektur adalah keputusan besar tentang **bagaimana bagian-bagian aplikasi disusun dan saling terhubung**. Keputusan ini sulit diubah belakangan, jadi pikirkan sejak awal.

## Pola umum, dari yang paling sederhana

### 1. Situs statis
Hanya file HTML, CSS, JS yang sudah jadi. Tidak ada server yang memproses setiap permintaan.
- **Cocok untuk:** profil usaha, portofolio, blog, dokumentasi, landing page
- **Kelebihan:** sangat cepat, sangat murah (sering gratis), hampir tidak bisa diretas
- **Contoh hosting:** Cloudflare Pages/Workers, Netlify, GitHub Pages

### 2. Frontend + Backend-as-a-Service
Frontend memanggil layanan seperti Supabase atau Firebase yang menyediakan database, login, dan penyimpanan file.
- **Cocok untuk:** MVP, aplikasi CRUD, aplikasi internal
- **Kelebihan:** cepat dibangun
- **Risiko:** keamanan sangat bergantung pada aturan akses (RLS/Security Rules), dan logika bisnis rumit sulit ditaruh

### 3. Aplikasi full-stack (monolit)
Satu proyek berisi frontend dan backend, misalnya Next.js, SvelteKit, atau Laravel, dengan database terpisah.
- **Cocok untuk:** sebagian besar aplikasi web serius
- **Kelebihan:** satu kode, satu deploy, logika bisnis aman di server
- Ini adalah **pilihan default yang baik** untuk kebanyakan proyek

### 4. Frontend dan backend terpisah
Frontend (misalnya React) dan API backend dikembangkan dan di-deploy sendiri-sendiri.
- **Cocok untuk:** saat ada beberapa client (web + aplikasi HP) yang memakai backend yang sama

### 5. Microservices
Aplikasi dipecah menjadi banyak layanan kecil yang saling berkomunikasi.
- **Cocok untuk:** organisasi besar dengan banyak tim
- **Untuk vibecoder:** **hampir pasti belum perlu.** Kompleksitasnya jauh lebih besar daripada manfaatnya di skala kecil.

:::tip[Prinsip arsitektur untuk pemula]
Pilih yang paling sederhana yang memenuhi kebutuhan. "Monolit yang rapi" sudah melayani jutaan pengguna di banyak perusahaan. Kamu bisa memecahnya nanti kalau memang perlu.
:::

## Komponen yang sering dibutuhkan

| Kebutuhan | Solusi umum |
|---|---|
| Login | Supabase Auth, Clerk, Auth.js, Better Auth |
| Database | PostgreSQL (Supabase, Neon), MySQL, SQLite (Cloudflare D1, Turso) |
| Simpan file/gambar | S3, Cloudflare R2, Supabase Storage |
| Kirim email | Resend, Postmark, Amazon SES |
| Pembayaran (Indonesia) | Midtrans, Xendit, DOKU |
| Tugas di belakang layar | Queue (Cloudflare Queues, Inngest, BullMQ), cron job |
| Pencarian | Postgres full-text, Meilisearch, Algolia |

**Gunakan layanan jadi untuk hal yang sulit dan berisiko**, terutama login dan pembayaran. Membuat sistem login sendiri dari nol adalah salah satu sumber celah keamanan paling umum.

## Gambarkan arsitekturmu

```text
Buat diagram arsitektur aplikasi ini dalam format Mermaid: komponen apa saja,
di mana masing-masing berjalan (browser, server, layanan pihak ketiga),
dan data apa yang mengalir di antara mereka. Tandai di mana rahasia disimpan.
```

## Catat keputusan arsitektur (ADR)

Untuk setiap keputusan besar, tulis catatan singkat:

```markdown
## Keputusan: Memakai Supabase untuk database dan login
Tanggal: 2026-01-15
Konteks: Butuh login dan database cepat untuk MVP, tim hanya 1 orang.
Pilihan yang dipertimbangkan: Firebase, Supabase, backend sendiri + Neon.
Keputusan: Supabase, karena Postgres (relasional), RLS, dan paket gratis cukup.
Konsekuensi: Wajib menulis policy RLS untuk setiap tabel.
```
