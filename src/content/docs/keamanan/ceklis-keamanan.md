---
title: Ceklis keamanan vibe coding
description: Delapan pengaman wajib untuk aplikasi web, dengan penjelasan sederhana, cara memeriksa, dan prompt siap salin untuk meminta AI memasangnya.
sidebar:
  order: 11
---

AI jarang memasang pengaman berikut kalau tidak diminta. Pakai ceklis ini setiap kali aplikasimu punya **login, API, atau formulir**. Tidak perlu hafal istilahnya: setiap butir dilengkapi penjelasan sederhana, cara memeriksa, dan prompt siap salin.

## Ringkasan

| No | Ceklis keamanan | Penjelasan singkat | Bacaan lengkap |
|---|---|---|---|
| 1 | **Rate limiting** | Batasi jumlah permintaan dari satu pengguna atau IP agar tidak bisa dibanjiri spam, tebak kata sandi, atau serangan DDoS | [Rate limiting](/keamanan/rate-limit/) |
| 2 | **Authentication middleware** | Penjaga di pintu masuk yang memastikan pengguna sudah login sebelum membuka halaman atau API tertentu | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 3 | **CSRF protection** | Mencegah situs lain diam-diam menyuruh browser penggunamu melakukan aksi (*Cross-Site Request Forgery*) | [HTTPS, cookie & header](/keamanan/https-dan-header/) |
| 4 | **Input validation (Zod/Yup)** | Periksa setiap data dari pengguna dengan aturan yang jelas, memakai library seperti Zod atau Yup | [Validasi input](/keamanan/validasi-input/) |
| 5 | **API-level auth + role checks** | Setiap endpoint API memeriksa sendiri: siapa yang meminta, dan apakah ia berhak | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 6 | **CORS restrictions** | Batasi domain mana saja yang boleh memanggil API-mu dari browser | [HTTPS, cookie & header](/keamanan/https-dan-header/) |
| 7 | **Secure headers (Helmet)** | Tambahkan header keamanan HTTP, misalnya dengan middleware Helmet | [HTTPS, cookie & header](/keamanan/https-dan-header/) |
| 8 | **Body & query size limits** | Batasi ukuran data yang dikirim dan jumlah data yang diminta sekaligus | [Validasi input](/keamanan/validasi-input/) |

:::tip[Cara tercepat]
Langsung ke [prompt audit sekaligus](#prompt-audit-sekaligus) di bagian bawah, lalu minta AI memeriksa kedelapan butir ini di proyekmu.
:::

## 1. Rate limiting

**Artinya:** membatasi berapa kali seseorang boleh melakukan sesuatu dalam waktu tertentu. Misalnya maksimal 5 percobaan login per menit, atau 100 permintaan API per menit.

**Kenapa penting:** tanpa batas, orang iseng bisa menebak kata sandi ribuan kali, membanjiri formulir dengan spam, atau membuat tagihan layanan AI dan email-mu membengkak dalam semalam.

**Cara memeriksa:** coba kirim formulir login yang salah berkali-kali dengan cepat. Setelah beberapa kali, aplikasi harus menolak sementara (biasanya dengan kode `429 Too Many Requests`).

```text
Tambahkan rate limiting di proyek ini: login dan reset kata sandi maksimal
5 kali per menit per IP dan per akun, endpoint yang memanggil AI atau
mengirim email lebih ketat lagi, API lain maksimal [100] per menit.
Kembalikan status 429 dengan pesan yang ramah. Jelaskan di mana batasnya
disimpan agar tetap berlaku walau server lebih dari satu.
```

## 2. Authentication middleware

**Artinya:** *middleware* adalah kode yang berjalan sebelum halaman atau API dijalankan. Middleware autentikasi berperan seperti satpam di pintu: kalau belum login, pengguna diarahkan ke halaman masuk dan tidak bisa lewat.

**Kenapa penting:** kalau pemeriksaan login ditulis manual di setiap halaman, cepat atau lambat ada yang terlewat, terutama saat AI menambah halaman baru. Satu penjaga terpusat jauh lebih aman.

**Cara memeriksa:** buka alamat halaman yang seharusnya khusus pengguna (misalnya `/dashboard` atau `/admin`) di jendela penyamaran (incognito) tanpa login. Kamu harus diarahkan ke halaman login, bukan melihat isinya.

```text
Pastikan semua halaman dan API yang butuh login dilindungi oleh satu
middleware autentikasi terpusat, dengan prinsip "tertutup kecuali
dinyatakan publik". Buat daftar semua route beserta statusnya
(publik / butuh login / khusus admin) dan tunjukkan ke saya.
```

## 3. CSRF protection

**Artinya:** *Cross-Site Request Forgery* adalah serangan ketika situs jahat memanfaatkan browser penggunamu yang sedang login. Contohnya, pengguna membuka situs lain, lalu situs itu diam-diam mengirim permintaan "ubah email akun" ke aplikasimu, dan browser ikut menyertakan cookie login-nya.

**Kenapa penting:** penggunamu tidak perlu mengklik apa pun yang mencurigakan. Cukup membuka halaman yang salah saat masih login.

**Cara melindungi:** cookie login memakai `SameSite=Lax` atau `Strict`, aksi yang mengubah data tidak pernah memakai `GET`, dan formulir penting memakai token CSRF atau pemeriksaan header `Origin`. Banyak framework modern (Next.js Server Actions, Laravel, Django, Rails) sudah menyediakannya, asalkan tidak dimatikan.

```text
Periksa perlindungan CSRF di proyek ini: atribut cookie sesi (SameSite,
HttpOnly, Secure), apakah ada aksi yang mengubah data lewat GET, dan apakah
form serta API yang memakai cookie dilindungi token CSRF atau pemeriksaan
Origin. Jelaskan temuannya dulu sebelum mengubah kode.
```

## 4. Input validation (Zod/Yup)

**Artinya:** setiap data yang datang dari luar (formulir, URL, API, file) diperiksa dulu: tipenya benar, panjangnya wajar, formatnya sesuai. Library seperti **Zod** atau **Yup** (JavaScript/TypeScript) dan **Pydantic** (Python) membuat aturan ini rapi dan bisa dipakai ulang.

**Kenapa penting:** data yang tidak divalidasi adalah pintu masuk serangan injeksi, data rusak, dan aplikasi yang tiba-tiba error. Validasi di browser hanya untuk kenyamanan; **validasi di server yang menentukan**, karena browser bisa dilewati.

**Cara memeriksa:** coba isi formulir dengan data aneh, misalnya umur `-5`, email tanpa `@`, atau nama sepanjang 10.000 huruf. Server harus menolak dengan pesan yang jelas.

```text
Pastikan setiap endpoint dan server action memvalidasi input di sisi server
dengan Zod (atau library validasi yang sesuai stack). Pakai skema yang sama
untuk form di browser. Tolak field yang tidak dikenal, batasi panjang teks,
dan pakai daftar nilai yang diizinkan untuk pilihan. Tunjukkan endpoint
mana yang belum punya validasi.
```

## 5. API-level auth + role checks

**Artinya:** setiap endpoint API memeriksa sendiri **siapa** yang meminta (autentikasi) dan **apakah ia berhak** atas data itu (otorisasi). Misalnya, pengguna biasa tidak boleh memanggil API admin, dan pengguna A tidak boleh membaca pesanan milik pengguna B.

**Kenapa penting:** menyembunyikan tombol di tampilan tidak melindungi apa pun. Siapa saja bisa memanggil API langsung tanpa melewati tampilanmu. Kesalahan ini (dikenal sebagai *IDOR* atau *broken access control*) adalah kerentanan nomor satu di daftar OWASP.

**Cara memeriksa:** login sebagai pengguna A, salin alamat atau ID data milik A, lalu login sebagai B dan coba buka atau ubah data itu. Harus ditolak.

```text
Untuk setiap endpoint API, periksa: apakah memeriksa login, apakah
memeriksa peran (role), dan apakah memastikan data yang diminta milik
pengguna tersebut. Buat tabel endpoint, siapa yang boleh mengakses, dan
apakah pemeriksaannya sudah ada di server. Lalu buat tes yang mencoba
mengakses data pengguna lain dan memastikan hasilnya ditolak.
```

## 6. CORS restrictions

**Artinya:** CORS (*Cross-Origin Resource Sharing*) adalah aturan yang memberi tahu browser domain mana saja yang boleh memanggil API-mu dari halaman web. Misalnya, hanya `https://aplikasiku.com` yang diizinkan.

**Kenapa penting:** pengaturan `Access-Control-Allow-Origin: *` yang dipasang AI untuk "menghilangkan error" berarti situs mana pun boleh memakai API-mu dari browser pengunjungnya. Apalagi kalau digabung dengan cookie login, ini berbahaya.

**Perlu diingat:** CORS hanya mengatur browser. Program lain tetap bisa memanggil API-mu langsung, jadi CORS **bukan pengganti** autentikasi dan otorisasi (butir 2 dan 5).

```text
Periksa pengaturan CORS. Ganti wildcard (*) dengan daftar domain yang
diizinkan (produksi, staging, dan localhost untuk pengembangan) yang
diambil dari environment variable. Jangan pernah gabungkan wildcard
dengan credentials. Jelaskan endpoint mana yang memang perlu publik.
```

## 7. Secure headers (Helmet)

**Artinya:** header keamanan adalah instruksi tambahan dari server ke browser, misalnya "jangan tampilkan situs ini di dalam iframe situs lain" atau "hanya jalankan script dari domain ini". Di Node.js/Express, middleware **Helmet** memasang sebagian besar header ini sekaligus. Framework dan hosting lain punya caranya sendiri, misalnya file `_headers` di Cloudflare atau `headers()` di `next.config`.

**Kenapa penting:** header ini menutup banyak celah umum seperti *clickjacking* dan sebagian serangan XSS, dengan usaha yang sangat kecil.

**Cara memeriksa:** masukkan alamat situsmu ke [securityheaders.com](https://securityheaders.com) dan lihat nilainya.

```text
Tambahkan header keamanan HTTP yang sesuai stack proyek ini (Helmet untuk
Express, atau konfigurasi header framework/hosting): Content-Security-Policy,
Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options atau
frame-ancestors, Referrer-Policy, Permissions-Policy. Sesuaikan CSP dengan
layanan yang benar-benar dipakai, lalu pastikan semua halaman masih
berfungsi.
```

## 8. Body & query size limits

**Artinya:** membatasi seberapa besar data yang boleh dikirim ke server (body), seberapa panjang parameter di URL (query), dan seberapa banyak data yang boleh diminta sekaligus (misalnya maksimal 100 baris per halaman).

**Kenapa penting:** tanpa batas, satu permintaan berisi data raksasa, file unggahan berukuran gigabyte, atau permintaan "tampilkan sejuta baris" bisa membuat server lambat, kehabisan memori, atau tagihan database dan bandwidth membengkak.

**Cara memeriksa:** cari di kode apakah ada batas ukuran body, batas ukuran unggahan, dan nilai maksimal untuk parameter seperti `limit` atau `pageSize`.

```text
Tambahkan batas ukuran di proyek ini: body JSON maksimal [100 KB], unggahan
file maksimal [5 MB] dengan tipe file yang diizinkan, panjang teks per field
sesuai kebutuhan, dan pagination dengan limit maksimal [100] per permintaan
(nilai limit dari pengguna harus dipotong ke batas itu). Kembalikan pesan
error yang jelas kalau batas terlampaui.
```

## Prompt audit sekaligus

Salin prompt ini ke sesi baru agar AI memeriksa kedelapan butir tanpa terpengaruh percakapan sebelumnya:

```text
Lakukan audit keamanan proyek ini berdasarkan ceklis berikut:
1. Rate limiting
2. Authentication middleware
3. CSRF protection
4. Input validation di server (Zod/Yup atau setara)
5. API-level auth + role checks (termasuk akses data milik pengguna lain)
6. CORS restrictions
7. Secure headers
8. Body & query size limits
Untuk setiap butir, beri status: SUDAH / SEBAGIAN / BELUM / TIDAK RELEVAN,
dengan bukti lokasi di kode. Lalu urutkan perbaikan dari risiko tertinggi.
Jangan ubah kode sebelum saya setujui.
```

Setelah semua butir beres, lanjutkan dengan [checklist sebelum rilis](/referensi/checklist-rilis/) yang lebih lengkap.
