---
title: OWASP Top 10 untuk vibecoder
description: Sepuluh kategori risiko keamanan aplikasi web paling kritis, dijelaskan dengan bahasa sederhana.
sidebar:
  order: 5
---

**OWASP** (Open Worldwide Application Security Project) adalah komunitas nirlaba yang menerbitkan daftar risiko keamanan aplikasi web paling kritis. Daftar ini menjadi bahasa bersama para profesional keamanan. Berikut versi 2025, beserta artinya bagi vibecoder.

| Kode | Risiko | Artinya untuk kamu |
|---|---|---|
| **A01** | Broken Access Control | Pengguna bisa mengakses data atau fitur yang bukan haknya. Cek izin dan kepemilikan di server untuk setiap aksi. → [Autentikasi & otorisasi](/keamanan/autentikasi-otorisasi/) |
| **A02** | Security Misconfiguration | Pengaturan bawaan yang tidak aman: mode debug di produksi, RLS mati, bucket storage publik, CORS terlalu longgar, halaman admin terbuka. |
| **A03** | Software Supply Chain Failures | Library usang, palsu, atau disusupi. → [Keamanan dependensi](/keamanan/dependensi/) |
| **A04** | Cryptographic Failures | Data sensitif tidak dienkripsi, password tidak di-hash dengan benar, tidak memakai HTTPS. |
| **A05** | Injection | SQL injection, XSS, command injection. → [Validasi input](/keamanan/validasi-input/) |
| **A06** | Insecure Design | Celah di level rancangan, misalnya reset password hanya dengan menjawab "nama hewan peliharaan", atau tidak ada batas pemakaian fitur mahal. |
| **A07** | Authentication Failures | Login lemah: tanpa batas percobaan, sesi tidak kedaluwarsa, password lemah diizinkan. Gunakan layanan login yang teruji. |
| **A08** | Software or Data Integrity Failures | Menerima data atau pembaruan tanpa memverifikasi keasliannya, misalnya webhook pembayaran tanpa cek tanda tangan. |
| **A09** | Logging & Alerting Failures | Tidak ada catatan saat diserang, sehingga serangan tidak ketahuan. → [Logging & monitoring](/operasional/logging-monitoring/) |
| **A10** | Mishandling of Exceptional Conditions | Error ditangani dengan buruk: aplikasi "gagal terbuka" (mengizinkan akses saat terjadi error), atau error membocorkan informasi. |

:::tip
Prinsip **gagal tertutup (fail closed)**: kalau pengecekan izin mengalami error, jawabannya harus "tolak", bukan "izinkan".
:::

## Risiko khusus aplikasi AI

OWASP juga menerbitkan **Top 10 untuk aplikasi LLM**. Yang paling relevan: prompt injection, kebocoran informasi sensitif, penanganan output yang tidak aman, agen dengan wewenang berlebihan, dan pemakaian tanpa batas yang menguras biaya. Lihat [Keamanan aplikasi berbasis AI](/keamanan/aplikasi-ai/).

## Sumber resmi

- OWASP Top 10: [owasp.org/Top10](https://owasp.org/Top10/)
- OWASP Cheat Sheet Series (panduan praktis per topik): [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/)
- OWASP Top 10 for LLM Applications: [genai.owasp.org](https://genai.owasp.org/)
