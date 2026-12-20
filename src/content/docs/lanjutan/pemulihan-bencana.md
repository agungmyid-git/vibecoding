---
title: Backup & pemulihan bencana
description: Merencanakan apa yang terjadi saat hal terburuk menimpa aplikasimu, dan memastikan kamu bisa bangkit kembali.
sidebar:
  order: 5
---

Halaman [Migrasi & backup](/database/migrasi-dan-backup/) membahas cara mencadangkan database. Halaman ini membahas gambaran yang lebih besar: **bagaimana kalau sesuatu yang besar terjadi?** Rencana ini disebut *Disaster Recovery Plan* (DRP).

## Skenario yang perlu dipikirkan

| Skenario | Contoh |
|---|---|
| Data terhapus atau rusak | Salah menjalankan migrasi, bug yang menimpa data, AI agent menghapus tabel |
| Serangan | Akun diretas, ransomware, data dirusak penyerang |
| Layanan pihak ketiga bermasalah | Penyedia hosting atau database gangguan lama, akun ditangguhkan |
| Kehilangan akses | Lupa password, HP untuk 2FA hilang, email pemulihan tidak aktif |
| Domain kedaluwarsa | Lupa memperpanjang, domain diambil orang lain |
| Satu-satunya orang yang paham | Pengembang tunggal sakit atau tidak bisa dihubungi |

## Dua angka penting

- **RPO (Recovery Point Objective)**: berapa banyak data yang rela hilang? Kalau backup harian, kamu bisa kehilangan data hingga 24 jam. Untuk transaksi keuangan, mungkin hanya beberapa menit yang bisa diterima.
- **RTO (Recovery Time Objective)**: berapa lama aplikasi boleh mati sebelum pulih? Aplikasi internal mungkin boleh mati sehari. Toko online mungkin hanya beberapa jam.

Kedua angka ini menentukan seberapa sering backup dan seberapa siap prosedur pemulihanmu. Makin kecil angkanya, makin mahal dan rumit persiapannya, jadi sesuaikan dengan kebutuhan nyata.

## Apa saja yang perlu dicadangkan

- [ ] **Database** (dengan point-in-time recovery kalau tersedia)
- [ ] **File unggahan pengguna** (object storage)
- [ ] **Kode** (GitHub, dan pertimbangkan salinan kedua)
- [ ] **Konfigurasi**: daftar environment variable (tanpa nilai rahasia di tempat yang tidak aman), pengaturan DNS, pengaturan hosting
- [ ] **Rahasia**: simpan di password manager yang juga punya cadangan
- [ ] **Akses akun**: kode pemulihan 2FA untuk GitHub, hosting, registrar domain, email, dan database

## Runbook pemulihan

Tulis langkah-langkah pemulihan **sebelum** dibutuhkan, karena saat panik kamu tidak akan berpikir jernih. Simpan di `docs/runbook.md` dan juga di luar sistem utama (misalnya dicetak, atau disimpan di password manager), karena kalau GitHub-mu yang bermasalah, runbook di dalam GitHub tidak bisa dibuka.

```markdown
# Runbook: Memulihkan database dari backup

Kapan dipakai: data hilang/rusak dan tidak bisa diperbaiki manual.

1. Aktifkan mode pemeliharaan (Settings → ... di dasbor hosting)
2. Catat waktu terakhir data diketahui benar
3. Di dasbor database: Backups → pilih titik waktu sebelum kejadian
4. Pulihkan ke database BARU, jangan timpa yang lama (untuk bukti dan perbandingan)
5. Cek data penting: jumlah pengguna, pesanan terakhir
6. Ganti DATABASE_URL di hosting ke database baru, deploy ulang
7. Uji login dan alur utama
8. Matikan mode pemeliharaan, umumkan ke pengguna
9. Tulis postmortem
```

## Latihan pemulihan

Setidaknya dua kali setahun, lakukan simulasi:
1. Pulihkan backup database ke database baru.
2. Jalankan aplikasi versi staging yang terhubung ke database hasil pemulihan.
3. Catat berapa lama prosesnya dan kendala apa yang muncul.
4. Perbarui runbook.

Banyak orang baru tahu backup-nya tidak lengkap atau tidak bisa dipulihkan justru saat benar-benar membutuhkannya. Latihan mencegah kejutan itu.

## Mengurangi ketergantungan pada satu orang

- Dokumentasikan cara deploy dan memulihkan sistem (lihat [Dokumentasi](/pemeliharaan/dokumentasi/))
- Berikan akses darurat kepada orang yang dipercaya, misalnya rekan atau anggota keluarga, untuk akun-akun penting, atau simpan instruksinya di fitur akses darurat password manager
- Pastikan akun-akun penting tidak terdaftar atas nama email pribadi yang bisa hilang

```text
Bantu saya menyusun Disaster Recovery Plan untuk aplikasi ini. Identifikasi
semua komponen dan layanan yang dipakai, apa yang perlu dicadangkan, RPO dan RTO
yang wajar untuk aplikasi seperti ini, dan tulis runbook pemulihan untuk tiga
skenario: database rusak, akun hosting tidak bisa diakses, dan kebocoran kunci API.
```
