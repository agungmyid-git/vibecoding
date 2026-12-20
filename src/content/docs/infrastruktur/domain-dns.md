---
title: Domain, DNS & HTTPS
description: Membeli domain, mengarahkan subdomain, memahami jenis record DNS, dan mengaktifkan HTTPS.
sidebar:
  order: 3
---

## Domain

Domain adalah alamat aplikasimu, misalnya `tokosaya.id`. Kamu membelinya lewat **registrar** (Niagahoster, Rumahweb, Cloudflare Registrar, Namecheap, dan lainnya) dan memperpanjangnya setiap tahun.

- Domain `.id`, `.co.id`, `.my.id`, `.sch.id`, `.ac.id` dikelola PANDI. Beberapa (seperti `.co.id` dan `.sch.id`) mensyaratkan dokumen tertentu.
- **Aktifkan perpanjangan otomatis.** Domain yang kedaluwarsa bisa dibeli orang lain.
- **Aktifkan 2FA** di akun registrar. Akun registrar yang dibajak berarti seluruh situs dan email bisa diambil alih.

## DNS: menghubungkan nama ke server

**Nameserver** menentukan siapa yang mengelola DNS domainmu. Banyak orang memindahkan nameserver ke Cloudflare agar DNS, CDN, dan keamanan dikelola di satu tempat.

Jenis record yang paling sering dipakai:

| Record | Fungsi | Contoh |
|---|---|---|
| **A** | Nama → alamat IPv4 | `@ → 192.0.2.10` |
| **AAAA** | Nama → alamat IPv6 | |
| **CNAME** | Nama → nama lain (alias) | `www → tokosaya.id` |
| **MX** | Server penerima email | `@ → mail.provider.com` |
| **TXT** | Teks bebas, untuk verifikasi dan keamanan email (SPF, DKIM, DMARC) | `v=spf1 include:... -all` |

## Subdomain

Subdomain adalah awalan di depan domain: `app.tokosaya.id`, `blog.tokosaya.id`, `vc.agung.my.id`. Setiap subdomain bisa diarahkan ke layanan berbeda. Situs yang sedang kamu baca ini, misalnya, berjalan di subdomain `vc` milik domain `agung.my.id`, di-hosting di Cloudflare Workers.

## Propagasi

Perubahan DNS bisa memerlukan waktu, dari beberapa menit hingga 48 jam, karena server DNS di seluruh dunia menyimpan cache. Nilai **TTL** menentukan berapa lama cache disimpan.

## HTTPS

Hosting modern menerbitkan sertifikat SSL/TLS gratis secara otomatis (lewat Let's Encrypt atau penyedia lain). Pastikan:
- Mode SSL di Cloudflare diatur ke **Full (strict)** kalau servermu punya sertifikat sendiri. Mode "Flexible" membuat koneksi Cloudflare ke server tidak terenkripsi.
- Semua HTTP dialihkan ke HTTPS.

## Email dari domainmu

Kalau aplikasimu mengirim email (verifikasi, reset password), atur **SPF**, **DKIM**, dan **DMARC** sesuai petunjuk layanan email-mu. Tanpa ketiganya, email-mu kemungkinan besar masuk spam, dan domainmu bisa dipalsukan orang lain untuk phishing.
