---
title: Memakai panduan ini bersama AI
description: Cara membuat AI coding-mu otomatis mengikuti prinsip panduan ini, cukup dengan menyalin satu file dan satu prompt.
sidebar:
  order: 5
  badge:
    text: Praktis
    variant: tip
---

Membaca panduan ini membuatmu paham. Tapi supaya **AI yang menulis kodemu juga ikut menerapkannya**, ada tiga alat siap pakai. Kamu tidak perlu menguasai teknisnya, cukup ikuti langkah di bawah.

| Alat | Fungsinya | Kapan dipakai |
|---|---|---|
| **File aturan proyek** | Daftar aturan yang otomatis dibaca AI setiap kali bekerja di proyekmu | Sekali di awal setiap proyek (paling disarankan) |
| **Prompt pembuka** | Pesan pertama saat memulai proyek baru | Saat membuka percakapan baru dengan AI |
| **llms.txt** | Versi teks panduan ini yang mudah dibaca AI | Saat AI perlu penjelasan lebih dalam |

## 1. File aturan proyek (paling penting)

Ini cara paling ampuh. Sebagian besar alat AI coding otomatis membaca file aturan di folder proyek, jadi kamu tidak perlu mengulang instruksi yang sama di setiap percakapan.

**Unduh sesuai alat yang kamu pakai:**

| Alat AI | Unduh | Simpan di folder proyek sebagai |
|---|---|---|
| Claude Code | [CLAUDE.md](/aturan/CLAUDE.md) | `CLAUDE.md` |
| Cursor | [vibecoder.mdc](/aturan/vibecoder.mdc) | `.cursor/rules/vibecoder.mdc` |
| Codex, Gemini CLI, GitHub Copilot, Windsurf, dan lainnya | [AGENTS.md](/aturan/AGENTS.md) | `AGENTS.md` |

Isi ketiganya sama, hanya nama dan formatnya yang menyesuaikan alat.

### Langkah-langkah

1. Klik tautan unduhan di atas. File akan terbuka di browser.
2. Tekan **Ctrl+S** (Windows) atau **Cmd+S** (Mac) untuk menyimpan, atau salin semua isinya (Ctrl+A lalu Ctrl+C).
3. Taruh di **folder utama proyekmu** (folder yang sama dengan `package.json` atau `README.md`) dengan nama sesuai tabel.
4. Buka file itu dan isi bagian **"Tentang proyek ini"**. Kalau bingung, minta AI mengisinya:

```text
Baca file AGENTS.md di proyek ini. Isi bagian "Tentang proyek ini" berdasarkan
kode yang sudah ada. Jika ada informasi yang tidak bisa kamu tentukan dari kode,
tanyakan kepada saya.
```

5. Simpan dan commit ke Git. Mulai sekarang, AI akan membaca aturan ini setiap kali bekerja.

:::tip[Mulai proyek baru dari template]
Untuk proyek baru, unduh **[template-proyek.zip](/template-proyek.zip)**. Isinya sudah termasuk ketiga file aturan, prompt pembuka, `.gitignore`, `.env.example`, dan dokumen rencana kosong. Ekstrak, ganti nama foldernya, lalu buka dengan asisten AI-mu. Isinya bisa dilihat di [GitHub](https://github.com/agungmyid-git/vibecoding/tree/main/template).
:::

:::tip[Untuk alat berbasis browser]
Lovable, Bolt, v0, Replit, dan sejenisnya biasanya punya menu **Knowledge**, **Custom Instructions**, **Project Rules**, atau **System Prompt** di pengaturan proyek. Salin seluruh isi [AGENTS.md](/aturan/AGENTS.md) ke sana.
:::

:::note
Kamu boleh menyesuaikan aturannya. Hapus yang tidak relevan (misalnya bagian pembayaran kalau aplikasimu tidak menerima pembayaran), atau tambahkan aturan khusus proyekmu.
:::

## 2. Prompt pembuka

Tempel ini sebagai pesan pertama saat memulai proyek baru. Ganti bagian dalam kurung siku.

```text
Saya ingin membangun [jelaskan aplikasi/website], untuk [siapa penggunanya].

Saya bukan programmer berlatar belakang IT, jadi tolong:
- Ikuti prinsip Panduan Vibe Coding: https://vc.agung.my.id/llms.txt
  (isi lengkap: https://vc.agung.my.id/llms-full.txt). Jika kamu tidak bisa
  membuka tautan, terapkan prinsip umum: rahasia hanya di server, cek login dan
  izin di server, validasi input, aturan akses database, perubahan kecil, dan tes.
- Sebelum menulis kode, ajukan pertanyaan untuk memperjelas kebutuhan saya,
  lalu usulkan fitur MVP, tumpukan teknologi beserta alasannya, struktur data,
  serta risiko keamanan dan data pribadi yang perlu diperhatikan.
- Buatkan file AGENTS.md (atau CLAUDE.md) berisi aturan proyek berdasarkan
  https://vc.agung.my.id/aturan/AGENTS.md, lalu isi bagian "Tentang proyek ini".
- Kerjakan bertahap. Jelaskan setiap langkah dengan bahasa sederhana dan
  tunggu persetujuan saya sebelum perubahan besar.
```

## 3. llms.txt untuk AI

**llms.txt** adalah format yang sedang banyak dipakai agar AI mudah membaca isi sebuah situs. Panduan ini menyediakan dua versi:

- [llms.txt](/llms.txt): daftar isi beserta ringkasan setiap halaman
- [llms-full.txt](/llms-full.txt): seluruh isi panduan dalam satu file teks

Cara memakainya:
- **AI yang bisa membuka web** (Claude, ChatGPT dengan penelusuran, Cursor, dan agen coding): cantumkan tautannya di prompt, seperti contoh prompt pembuka di atas.
- **AI yang tidak bisa membuka web**: buka llms-full.txt, simpan filenya, lalu lampirkan ke percakapan. Atau salin hanya bagian yang relevan, misalnya bab keamanan.

```text
Berdasarkan panduan di https://vc.agung.my.id/llms-full.txt, lakukan review
keamanan pada proyek ini dan buat daftar temuan beserta perbaikannya.
```

## Batasannya

- **AI tetap bisa lupa atau salah.** File aturan sangat membantu, tapi bukan jaminan. Tetap baca ringkasan perubahan, coba hasilnya, dan jalankan [checklist sebelum rilis](/referensi/checklist-rilis/).
- **Percakapan yang sangat panjang** membuat AI kurang memperhatikan aturan awal. Mulai sesi baru untuk setiap fitur.
- **Pemahamanmu tetap yang utama.** Aturan ini membantu AI bekerja lebih aman, sedangkan panduan ini membantumu memeriksa apakah AI sudah bekerja dengan benar.

Semua file ini juga tersedia di [repositori GitHub](https://github.com/agungmyid-git/vibecoding/tree/main/aturan) dan boleh kamu salin, ubah, dan bagikan.
