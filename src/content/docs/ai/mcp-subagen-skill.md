---
title: Memperluas kemampuan AI (MCP, subagen, skill)
description: Cara memberi AI "tangan" dan "keahlian" tambahan lewat MCP, subagen, dan skill, beserta cara memakainya dengan aman.
sidebar:
  order: 6
---

Secara bawaan, alat AI coding hanya bisa membaca dan menulis file serta menjalankan perintah di proyekmu. Tiga fitur berikut membuatnya bisa melakukan lebih banyak hal. Kamu tidak wajib memakainya di awal, tapi bagus untuk tahu bahwa fitur ini ada.

| Fitur | Ibaratnya | Contoh manfaat |
|---|---|---|
| **MCP** | Memberi AI alat tambahan | AI bisa membuka browser untuk mengecek tampilan, atau membaca struktur database |
| **Subagen** | AI membagi tugas ke asisten lain | Satu asisten mencari bug, satu lagi menulis tes, tanpa memenuhi percakapan utama |
| **Skill** | Memberi AI buku petunjuk siap pakai | AI tahu cara membuat dokumen, mengikuti gaya desain, atau langkah deploy tertentu |

## MCP: menyambungkan AI ke alat lain

MCP (Model Context Protocol) adalah standar terbuka untuk menyambungkan AI ke alat dan layanan lain. Sebagian besar alat AI coding sudah mendukungnya, misalnya Claude Code, Cursor, Windsurf, VS Code, Codex, dan Gemini CLI. Satu "server MCP" yang sama biasanya bisa dipakai di banyak alat.

Contoh yang berguna untuk vibecoder:

- **Browser (misalnya Playwright MCP).** AI bisa membuka aplikasimu, mengklik tombol, mengisi formulir, dan melihat hasilnya. Sangat membantu saat ada masalah tampilan atau alur yang rusak, karena AI melihat sendiri apa yang terjadi, bukan menebak.
- **Database (misalnya MCP dari Supabase atau penyedia database lain).** AI bisa membaca struktur tabel sehingga kode yang ditulisnya sesuai dengan database yang sebenarnya.
- **Dokumentasi.** Beberapa server MCP memberi AI akses ke dokumentasi terbaru sebuah library, sehingga AI tidak memakai cara lama yang sudah usang.
- **GitHub, pengelola tugas, desain.** AI bisa membaca issue, membuat pull request, atau melihat desain yang sudah dibuat.

Cara memasangnya berbeda di tiap alat. Biasanya cukup satu perintah atau menambah beberapa baris konfigurasi. Cari "MCP" di dokumentasi alat yang kamu pakai, atau minta AI-nya sendiri membantu memasang.

### Memakai MCP dengan aman

Server MCP adalah program yang berjalan dengan izinmu. Perlakukan seperti memasang aplikasi baru:

- **Pasang hanya dari sumber tepercaya**: penyedia resminya (misalnya Supabase, GitHub, Microsoft) atau proyek yang terkenal dan aktif dirawat. Jangan asal menyalin konfigurasi dari unggahan acak.
- **Beri izin seminimal mungkin.** Untuk database, sambungkan ke database pengembangan dan pilih mode **hanya-baca** kalau tersedia. Jangan sambungkan ke database produksi.
- **Jangan simpan token di file yang ikut ter-commit.** Token untuk server MCP sama rahasianya dengan API key. Baca [Rahasia & API key](/keamanan/rahasia-dan-api-key/).
- **Waspadai instruksi tersembunyi.** Isi halaman web, issue, atau dokumen yang dibaca AI lewat MCP bisa berisi teks yang mencoba menyuruh AI melakukan hal lain (*prompt injection*). Tetap minta persetujuan sebelum AI menjalankan tindakan penting, dan baca [Keamanan aplikasi AI](/keamanan/aplikasi-ai/).
- **Pasang secukupnya.** Setiap server MCP menambah beban konteks AI. Lepas yang tidak dipakai lagi.

## Subagen: membagi pekerjaan

Beberapa alat (misalnya Claude Code, Cursor, dan Codex) bisa menjalankan **subagen**: asisten AI tambahan yang mengerjakan satu bagian tugas di "ruangan" terpisah, lalu melaporkan hasilnya ke percakapan utama.

Manfaatnya:
- **Percakapan utama tetap ringkas.** Pekerjaan berat seperti menjelajahi banyak file tidak memenuhi konteks utama.
- **Pekerjaan paralel.** Misalnya satu subagen meninjau keamanan sementara yang lain menulis tes.
- **Sudut pandang kedua.** Subagen peninjau yang tidak ikut menulis kode sering lebih jeli menemukan masalah.

Contoh prompt:

```text
Pakai subagen untuk meninjau perubahan di branch ini dari sisi keamanan
(rahasia, validasi input, cek izin di server). Laporkan temuannya saja,
jangan ubah kode dulu.
```

Catatan: subagen memakai kuota atau token tambahan. Pakai untuk tugas yang memang besar, bukan untuk setiap pertanyaan kecil.

## Skill: keahlian siap pakai

**Skill** adalah paket instruksi (kadang disertai skrip atau contoh) yang mengajari AI cara mengerjakan jenis tugas tertentu dengan konsisten. AI memuat skill hanya saat dibutuhkan, jadi tidak memenuhi konteks sepanjang waktu.

Bedanya dengan file aturan proyek:

| | File aturan proyek | Skill |
|---|---|---|
| Kapan dibaca | Setiap kali bekerja di proyek itu | Hanya saat tugasnya relevan |
| Isinya | Aturan umum proyek ini | Cara mengerjakan satu jenis tugas |
| Bisa dipakai ulang | Untuk satu proyek | Di banyak proyek, bisa dibagikan |

Contoh skill yang berguna: membuat dokumen Word atau PDF, mengikuti panduan merek, langkah rilis aplikasi, atau checklist review keamanan. Kamu bisa memakai skill buatan orang lain atau membuat sendiri. Kalau kamu sering mengulang instruksi panjang yang sama untuk satu jenis tugas, itu tanda bagus untuk dijadikan skill.

Aturan keamanannya sama dengan MCP: pakai skill dari sumber tepercaya, dan baca dulu isinya. Skill bisa berisi skrip yang akan dijalankan AI di komputermu.

## Mulai dari mana?

1. Kuasai dulu dasar-dasarnya: [prompt yang jelas](/ai/prompt-sebagai-spesifikasi/), [file aturan proyek](/ai/konteks-dan-aturan/), dan [alur kerja terkendali](/ai/alur-kerja/).
2. Pasang **satu** server MCP yang paling terasa manfaatnya, biasanya browser (Playwright) untuk aplikasi web.
3. Pakai subagen saat tugasnya besar atau butuh peninjau kedua.
4. Jadikan skill instruksi yang terus kamu ulang.
