---
title: Ceklis keamanan vibe coding
description: Dua puluh pengaman wajib untuk aplikasi web, dengan penjelasan sederhana, cara memeriksa, dan prompt siap salin untuk meminta AI memasangnya.
sidebar:
  order: 11
---

AI jarang memasang pengaman berikut kalau tidak diminta. Butir 1 sampai 8 adalah pengaman di pintu masuk aplikasi, butir 9 sampai 20 menjaga data, kode, akun, dan operasional. Pakai ceklis ini setiap kali aplikasimu punya **login, API, atau formulir**. Tidak perlu hafal istilahnya: setiap butir dilengkapi penjelasan sederhana, cara memeriksa, dan prompt siap salin.

## Ringkasan

| No | Ceklis keamanan | Penjelasan singkat | Bacaan lengkap |
|---|---|---|---|
| 1 | **Rate limiting** | Batasi jumlah permintaan dari satu pengguna atau IP agar tidak dibanjiri spam, tebakan kata sandi, atau pemakaian berlebihan | [Rate limiting](/keamanan/rate-limit/) |
| 2 | **Authentication middleware** | Penjaga terpusat yang memastikan pengguna sudah login, ditambah pemeriksaan ulang di dekat data | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 3 | **CSRF protection** | Mencegah situs lain diam-diam menyuruh browser penggunamu melakukan aksi (*Cross-Site Request Forgery*) | [HTTPS, cookie & header](/keamanan/https-dan-header/) |
| 4 | **Input validation (Zod/Yup)** | Periksa setiap data dari pengguna di server dengan aturan yang jelas, memakai library seperti Zod, Valibot, atau Yup | [Validasi input](/keamanan/validasi-input/) |
| 5 | **API-level auth + role checks** | Setiap endpoint API memeriksa sendiri: siapa yang meminta, dan apakah ia berhak | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 6 | **CORS restrictions** | Batasi domain mana saja yang boleh memanggil API-mu dari browser | [HTTPS, cookie & header](/keamanan/https-dan-header/) |
| 7 | **Secure headers (Helmet)** | Tambahkan header keamanan HTTP: Helmet untuk Express, atau pengaturan header di framework dan hosting | [HTTPS, cookie & header](/keamanan/https-dan-header/) |
| 8 | **Body & query size limits** | Batasi ukuran data yang dikirim dan jumlah data yang diminta sekaligus | [Validasi input](/keamanan/validasi-input/) |
| 9 | **Rahasia aman (.env)** | API key dan password hanya di server dan environment variable, tidak pernah di frontend atau Git | [Rahasia & API key](/keamanan/rahasia-dan-api-key/) |
| 10 | **Aturan akses database (RLS)** | Database sendiri menolak akses data milik orang lain, misalnya dengan Row Level Security di Supabase | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 11 | **Query berparameter (anti SQL injection)** | Input pengguna tidak pernah digabung langsung ke perintah database | [Validasi input](/keamanan/validasi-input/) |
| 12 | **Anti XSS** | Teks dari pengguna ditampilkan sebagai teks biasa, bukan dijalankan sebagai kode | [Validasi input](/keamanan/validasi-input/) |
| 13 | **Login & sesi yang aman** | Pakai layanan login yang teruji, password di-hash, cookie sesi `HttpOnly`, `Secure`, `SameSite` | [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| 14 | **Unggahan file aman** | Batasi jenis dan ukuran file, ganti nama, simpan terpisah dari kode | [Validasi input](/keamanan/validasi-input/) |
| 15 | **Pesan error & log yang aman** | Pengguna melihat pesan ramah, detail teknis hanya di log, log tanpa password atau token | [Prinsip dasar](/keamanan/prinsip-dasar/) |
| 16 | **Dependensi diperbarui & diaudit** | Library dicek celahnya secara rutin dan hanya memakai paket yang jelas asal-usulnya | [Dependensi](/keamanan/dependensi/) |
| 17 | **Akun layanan terlindungi 2FA** | GitHub, hosting, database, domain, dan akun AI memakai password unik dan verifikasi dua langkah | [Prinsip dasar](/keamanan/prinsip-dasar/) |
| 18 | **Backup yang pernah diuji** | Data dicadangkan otomatis dan pernah dicoba dipulihkan | [Ceklis rilis](/referensi/checklist-rilis/) |
| 19 | **Webhook & pembayaran terverifikasi** | Pesan dari layanan pembayaran dicek tanda tangannya, harga dihitung di server | [OWASP Top 10](/keamanan/owasp-top-10/) |
| 20 | **Fitur AI aman dari penyalahgunaan** | Login, kuota, batas token, dan waspada prompt injection | [Keamanan aplikasi AI](/keamanan/aplikasi-ai/) |

:::tip[Cara tercepat]
Langsung ke [prompt audit sekaligus](#prompt-audit-sekaligus) di bagian bawah, lalu minta AI memeriksa semua butir ini di proyekmu.
:::

## 1. Rate limiting

**Artinya:** membatasi berapa kali seseorang boleh melakukan sesuatu dalam waktu tertentu. Misalnya maksimal 5 percobaan login per menit, atau 100 permintaan API per menit.

**Kenapa penting:** tanpa batas, orang iseng bisa menebak kata sandi ribuan kali, membanjiri formulir dengan spam, atau membuat tagihan layanan AI dan email-mu membengkak dalam semalam.

**Perlu diluruskan:** rate limit di kode aplikasi tidak cukup untuk menahan serangan DDoS sungguhan, karena serangan itu datang dari ribuan IP sekaligus. Perlindungan DDoS adalah tugas lapisan depan seperti Cloudflare atau penyedia hosting. Rate limit di aplikasi tetap wajib untuk mencegah penyalahgunaan fitur.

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

**Perlu diluruskan:** middleware saja tidak cukup. Di Next.js, misalnya, pernah ditemukan celah (CVE-2025-29927) yang membuat middleware bisa dilewati dengan satu header, dan Next.js versi baru pun menyarankan agar middleware (sekarang bernama `proxy`) tidak dijadikan satu-satunya pemeriksaan. Pakai middleware sebagai lapisan pertama, lalu periksa lagi login dan izin di setiap API, server action, atau fungsi pengambil data (butir 5).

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

**Kapan kurang relevan:** kalau API-mu tidak memakai cookie sama sekali dan login dikirim lewat header `Authorization: Bearer ...`, risiko CSRF jauh lebih kecil. Tetap periksa, karena banyak aplikasi memakai keduanya.

```text
Periksa perlindungan CSRF di proyek ini: atribut cookie sesi (SameSite,
HttpOnly, Secure), apakah ada aksi yang mengubah data lewat GET, dan apakah
form serta API yang memakai cookie dilindungi token CSRF atau pemeriksaan
Origin. Jelaskan temuannya dulu sebelum mengubah kode.
```

## 4. Input validation (Zod/Yup)

**Artinya:** setiap data yang datang dari luar (formulir, URL, API, file) diperiksa dulu: tipenya benar, panjangnya wajar, formatnya sesuai. Library seperti **Zod**, **Valibot**, atau **Yup** (JavaScript/TypeScript) dan **Pydantic** (Python) membuat aturan ini rapi dan bisa dipakai ulang.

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

## 9. Rahasia aman (.env)

**Artinya:** API key, password database, dan kunci rahasia lain disimpan di *environment variable* di server (file `.env` saat di laptop, pengaturan rahasia di hosting saat online). Tidak pernah ditulis di kode frontend, di aplikasi HP, atau di-commit ke GitHub.

**Kenapa penting:** ada robot yang memindai GitHub setiap saat untuk mencari API key yang bocor. Dalam hitungan menit, key itu bisa dipakai orang lain dan tagihannya jatuh ke kamu.

**Cara memeriksa:** pastikan `.env` ada di `.gitignore`. Buka situsmu, tekan F12, lalu cari nama layanan (misalnya `sk-` atau `service_role`) di tab Sources. Seharusnya tidak ada yang ditemukan.

```text
Periksa apakah ada rahasia (API key, password, token, service_role key) di
kode frontend, di variabel berawalan NEXT_PUBLIC_/VITE_/PUBLIC_, di file yang
di-commit, atau di riwayat Git. Pindahkan ke environment variable di server,
buat .env.example tanpa nilai, dan beri tahu saya key mana yang harus diganti
karena sudah sempat terekspos.
```

## 10. Aturan akses database (RLS)

**Artinya:** database punya aturan sendiri tentang siapa boleh membaca dan mengubah baris mana. Di Supabase namanya **Row Level Security (RLS)**, di Firebase namanya **Security Rules**.

**Kenapa penting:** di layanan seperti Supabase dan Firebase, browser bisa berbicara langsung ke database. Tanpa aturan ini, siapa pun yang membuka DevTools bisa membaca atau menghapus seluruh tabel. Ini salah satu penyebab kebocoran data paling umum di aplikasi buatan AI.

**Cara memeriksa:** di dashboard Supabase, setiap tabel harus berstatus RLS *enabled* dan punya policy. Jangan pernah mematikan RLS untuk "memperbaiki" error.

```text
Tampilkan semua tabel database beserta status RLS dan policy-nya. Untuk
setiap tabel, jelaskan dalam bahasa sederhana siapa yang boleh membaca,
menambah, mengubah, dan menghapus. Tandai tabel tanpa RLS atau dengan policy
yang terlalu longgar (misalnya using (true)), lalu usulkan perbaikannya.
```

## 11. Query berparameter (anti SQL injection)

**Artinya:** saat kode mengirim perintah ke database, input pengguna dikirim sebagai **parameter terpisah**, bukan digabung ke dalam teks perintah.

**Kenapa penting:** kalau input digabung langsung, pengguna bisa mengetik potongan perintah database di kolom pencarian dan membaca, mengubah, atau menghapus data. Serangan ini sudah berumur puluhan tahun dan masih sering terjadi.

**Cara memeriksa:** minta AI mencari kode yang menyusun query dengan template string atau `+`. ORM seperti Prisma dan Drizzle, atau query builder Supabase, sudah aman selama tidak memakai fungsi "raw" dengan input pengguna.

```text
Cari semua query database yang menggabungkan input pengguna ke dalam teks
SQL (template string, +, fungsi raw/unsafe). Ganti dengan query berparameter
atau method ORM. Tunjukkan lokasi sebelum dan sesudah perbaikan.
```

## 12. Anti XSS

**Artinya:** *Cross-Site Scripting* terjadi ketika teks dari pengguna (nama, komentar, ulasan) ikut dijalankan sebagai kode di browser pengguna lain.

**Kenapa penting:** penyerang bisa mencuri sesi login, mengubah tampilan, atau mengarahkan pengunjung ke situs palsu. React, Vue, dan Svelte sudah aman secara bawaan, **kecuali** kalau memakai `dangerouslySetInnerHTML`, `v-html`, `{@html}`, atau `innerHTML`.

**Cara memeriksa:** isi kolom nama atau komentar dengan `<b>tes</b>`. Kalau yang tampil teks tebal, bukan tulisan `<b>tes</b>` apa adanya, berarti HTML dari pengguna ikut dijalankan.

```text
Cari semua tempat yang menampilkan HTML mentah (dangerouslySetInnerHTML,
v-html, {@html}, innerHTML, eval). Untuk data dari pengguna, ganti dengan
tampilan teks biasa. Kalau HTML memang diperlukan (misalnya editor artikel),
sanitasi dengan DOMPurify. Tambahkan juga Content-Security-Policy.
```

## 13. Login & sesi yang aman

**Artinya:** sistem login memakai layanan atau library yang sudah teruji (Supabase Auth, Clerk, Auth.js, Firebase Auth, Lucia, dan sejenisnya), bukan buatan sendiri. Password disimpan dalam bentuk *hash* (bcrypt atau argon2), dan cookie sesi diberi atribut `HttpOnly`, `Secure`, dan `SameSite`.

**Kenapa penting:** login adalah pintu utama. Kesalahan kecil di sini, seperti token disimpan di `localStorage`, reset password tanpa batas waktu, atau pesan "email tidak terdaftar" yang membocorkan daftar pengguna, bisa membuka akses ke semua akun.

**Cara memeriksa:** pastikan password tidak bisa dibaca di database, logout benar-benar menghapus sesi, link reset password kedaluwarsa, dan admin memakai verifikasi dua langkah (2FA).

```text
Audit sistem login: library yang dipakai, cara penyimpanan password,
atribut cookie sesi, tempat token disimpan, masa berlaku sesi dan link reset
password, pesan error login, dan dukungan 2FA untuk admin. Beri status tiap
butir dan usulkan perbaikan tanpa membuat sistem login sendiri.
```

## 14. Unggahan file aman

**Artinya:** kalau pengguna bisa mengunggah foto atau dokumen, server memeriksa jenis file (dari isinya, bukan hanya dari nama), membatasi ukuran, mengganti nama file, dan menyimpannya di *object storage* (misalnya Supabase Storage, Cloudflare R2, atau S3), bukan di folder kode.

**Kenapa penting:** file berbahaya yang diberi nama `foto.jpg` bisa berisi script. File raksasa bisa menghabiskan kuota penyimpanan. Bucket yang disetel publik bisa membuat dokumen pribadi pengguna (KTP, slip gaji) terbuka untuk siapa saja.

```text
Periksa fitur unggah file: validasi jenis file di server (magic bytes, bukan
hanya ekstensi), batas ukuran, nama file acak, lokasi penyimpanan, dan
apakah bucket publik atau privat. File pribadi harus di bucket privat dan
diakses lewat signed URL yang kedaluwarsa.
```

## 15. Pesan error & log yang aman

**Artinya:** pengguna hanya melihat pesan yang ramah dan umum, misalnya "Terjadi kesalahan, coba lagi". Detail teknis (stack trace, nama tabel, query) hanya dicatat di log server, dan log itu tidak berisi password, token, atau data pribadi lengkap.

**Kenapa penting:** pesan error yang terlalu detail memberi peta kepada penyerang. Log yang berisi password atau token menjadi sumber kebocoran baru kalau log itu dibaca orang yang salah.

**Cara memeriksa:** sengaja buat error (misalnya buka alamat data yang tidak ada) dan lihat apa yang tampil. Pastikan mode produksi tidak menampilkan stack trace.

```text
Periksa penanganan error: pastikan di produksi pengguna hanya melihat pesan
umum, stack trace tidak pernah dikirim ke browser, dan log server tidak
mencatat password, token, isi kartu, atau data pribadi lengkap. Pasang
pencatatan error terpusat (misalnya Sentry) kalau belum ada.
```

## 16. Dependensi diperbarui & diaudit

**Artinya:** library yang dipakai aplikasi (paket npm, pip, dan sejenisnya) diperiksa celah keamanannya secara rutin dan diperbarui. Paket baru hanya dipasang kalau jelas asal-usulnya.

**Kenapa penting:** sebagian besar kode aplikasimu sebenarnya milik orang lain. AI juga kadang menyarankan nama paket yang tidak ada, lalu orang iseng mendaftarkan paket berbahaya dengan nama itu (*slopsquatting*).

**Cara memeriksa:** jalankan `npm audit` (atau `pip-audit`), aktifkan **Dependabot** di GitHub, dan cek setiap paket baru di npmjs.com: jumlah unduhan, tanggal rilis, dan repository-nya.

```text
Jalankan audit dependensi (npm audit atau setara) dan jelaskan temuannya
dalam bahasa sederhana: mana yang berbahaya untuk aplikasi ini dan mana yang
bisa ditunda. Periksa juga apakah ada paket yang tidak dipakai atau
mencurigakan. Jangan perbarui versi mayor tanpa persetujuan saya.
```

## 17. Akun layanan terlindungi 2FA

**Artinya:** semua akun yang memegang aplikasimu (GitHub, hosting, database, domain, email, layanan pembayaran, dan akun AI) memakai password unik dan verifikasi dua langkah (2FA), sebaiknya dengan aplikasi authenticator atau passkey, bukan SMS.

**Kenapa penting:** kode seaman apa pun tidak berguna kalau akun GitHub atau hostingmu diambil alih. Penyerang tinggal mengganti kode atau mengunduh seluruh database.

**Cara memeriksa:** buat daftar semua layanan yang dipakai proyek, lalu cek satu per satu di pengaturan keamanannya. Simpan kode pemulihan (*recovery codes*) di tempat aman, dan cabut akses kolaborator yang sudah tidak terlibat.

## 18. Backup yang pernah diuji

**Artinya:** database dan file pengguna dicadangkan otomatis, disimpan terpisah, dan **pernah dicoba dipulihkan**.

**Kenapa penting:** keamanan juga berarti bisa bangkit setelah kejadian buruk, entah karena peretasan, bug, atau AI yang tidak sengaja menghapus tabel. Backup yang belum pernah diuji sering ternyata tidak bisa dipakai saat dibutuhkan.

```text
Jelaskan bagaimana database dan file pengguna di proyek ini dicadangkan:
seberapa sering, disimpan di mana, dan berapa lama. Lalu buat langkah-langkah
uji pemulihan ke database terpisah yang bisa saya jalankan sebulan sekali.
```

## 19. Webhook & pembayaran terverifikasi

**Artinya:** pemberitahuan dari layanan luar (misalnya Midtrans, Xendit, Stripe, atau GitHub) diperiksa tanda tangannya sebelum dipercaya. Total harga selalu dihitung di server, dan status "lunas" hanya berasal dari webhook yang terverifikasi.

**Kenapa penting:** alamat webhook bisa dipanggil siapa saja. Tanpa verifikasi, orang bisa mengirim pesan palsu "pembayaran berhasil" dan mendapat barang gratis.

```text
Periksa semua endpoint webhook: verifikasi tanda tangan, pencocokan nominal
dan nomor pesanan dengan database, penanganan pesan ganda (idempoten), dan
pastikan harga tidak pernah diambil dari data yang dikirim browser.
```

## 20. Fitur AI aman dari penyalahgunaan

**Artinya:** kalau aplikasimu memanggil model AI, fitur itu wajib login, punya kuota per pengguna, `max_tokens`, dan tidak menaruh rahasia di system prompt. Jawaban AI diperlakukan sebagai data yang belum tentu benar atau aman, sama seperti input pengguna.

**Kenapa penting:** *prompt injection* bisa membuat AI membocorkan instruksi rahasia atau melakukan aksi yang tidak diizinkan. Endpoint AI tanpa batas juga bisa menghabiskan saldo API-mu dalam semalam.

Selengkapnya di [keamanan aplikasi AI](/keamanan/aplikasi-ai/).

## Prompt audit sekaligus

Salin prompt ini ke sesi baru agar AI memeriksa semua butir tanpa terpengaruh percakapan sebelumnya:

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
9. Rahasia hanya di server dan environment variable
10. Aturan akses database (RLS / Security Rules)
11. Query berparameter (anti SQL injection)
12. Anti XSS
13. Login dan sesi yang aman
14. Unggahan file aman
15. Pesan error dan log yang aman
16. Dependensi diperbarui dan diaudit
17. Akun layanan (GitHub, hosting, database, domain) memakai 2FA
18. Backup otomatis yang pernah diuji pemulihannya
19. Webhook dan pembayaran terverifikasi
20. Fitur AI: login, kuota, max_tokens, tahan prompt injection
Untuk setiap butir, beri status: SUDAH / SEBAGIAN / BELUM / TIDAK RELEVAN,
dengan bukti lokasi di kode. Lalu urutkan perbaikan dari risiko tertinggi.
Jangan ubah kode sebelum saya setujui.
```

Untuk aplikasi kecil tanpa login, butir 2, 3, 5, 10, dan 13 mungkin belum relevan, begitu pula 19 dan 20 kalau tidak ada pembayaran atau fitur AI. Untuk aplikasi yang menyimpan data pribadi atau uang, semua butir wajib.

Setelah semua butir beres, lanjutkan dengan [checklist sebelum rilis](/referensi/checklist-rilis/) yang lebih lengkap.
