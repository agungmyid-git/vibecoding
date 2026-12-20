---
title: Git & GitHub
description: Version control sebagai jaring pengaman paling penting bagi vibecoder.
sidebar:
  order: 6
---

Kalau hanya boleh mempelajari satu hal dari seluruh panduan ini, pelajari **Git**. Git adalah mesin waktu untuk kodemu. Tanpanya, satu perubahan buruk dari AI bisa menghancurkan hasil kerja berminggu-minggu tanpa bisa dikembalikan.

## Konsep inti

| Istilah | Arti sederhana |
|---|---|
| **Repository (repo)** | Folder proyek yang dilacak Git |
| **Commit** | Titik simpan (save point) beserta catatan perubahannya |
| **Branch** | Cabang kerja terpisah untuk mencoba sesuatu tanpa mengganggu versi utama |
| **Merge** | Menggabungkan cabang kembali ke versi utama |
| **Remote** | Salinan repo di server, misalnya GitHub |
| **Push / Pull** | Mengirim / mengambil perubahan ke/dari remote |
| **Pull Request (PR)** | Usulan untuk menggabungkan branch, tempat perubahan ditinjau |

## Alur kerja yang aman bersama AI

1. **Commit sebelum meminta AI mengubah sesuatu.** Kalau hasilnya buruk, kamu bisa kembali.
2. **Satu fitur, satu branch.** Misalnya `fitur/login-google`.
3. **Commit kecil dan sering.** Satu commit untuk satu perubahan yang masuk akal.
4. **Baca diff sebelum commit.** Diff menunjukkan baris yang ditambah (hijau) dan dihapus (merah). Kalau AI menghapus sesuatu yang tidak kamu minta, kamu akan melihatnya di sini.
5. **Merge ke `main` hanya jika sudah dites.**
6. **Mulai fitur baru dari kondisi bersih.** Sebelum memulai, pastikan semua perubahan sebelumnya sudah di-commit (`git status` menunjukkan tidak ada yang tertinggal). Dengan begitu, perubahan fitur baru tidak bercampur dengan sisa pekerjaan lama.

```bash
git checkout -b fitur/halaman-profil   # buat branch baru
# ... minta AI mengerjakan, lalu periksa hasilnya ...
git add .
git commit -m "Tambah halaman profil pengguna"
git push -u origin fitur/halaman-profil
```

## Pesan commit yang baik

Pesan commit adalah catatan untuk dirimu di masa depan. Bandingkan:

- Buruk: `update`, `fix`, `asdf`
- Baik: `Perbaiki total harga yang salah saat diskon lebih dari 50%`

Kamu tidak harus menulisnya sendiri. Setelah setiap tugas yang berhasil, minta AI: "Buat commit untuk perubahan ini dengan pesan yang menjelaskan apa yang berubah dan kenapa." Tetap baca pesannya sebelum menyetujui.

## Membatalkan kesalahan

| Situasi | Perintah |
|---|---|
| Membuang semua perubahan yang belum di-commit | `git restore .` |
| Melihat riwayat commit | `git log --oneline` |
| Membatalkan commit tertentu dengan commit baru | `git revert <id-commit>` |

### Git lebih andal daripada tombol undo alat AI

Banyak alat AI punya fitur bawaan seperti "undo", "restore checkpoint", atau "kembalikan perubahan". Fitur ini praktis untuk membatalkan langkah terakhir, tapi jangan dijadikan andalan:
- Biasanya hanya mencatat perubahan yang dibuat AI di sesi itu, dan bisa hilang saat sesi ditutup.
- Belum tentu ikut membatalkan perintah yang dijalankan AI, misalnya instalasi paket atau perubahan database.
- Tidak tersimpan di GitHub, jadi tidak ada cadangan kalau laptopmu bermasalah.

Commit Git adalah titik simpan yang permanen dan bisa dilihat kapan saja. Kalau perlu kembali ke kondisi sebelumnya, pakai Git.

### Biarkan AI menjalankan Git untukmu

Kalau perintah Git terasa membingungkan, alat AI yang bisa menjalankan perintah (misalnya Claude Code, Cursor, atau Codex) bisa mengerjakannya: membuat branch, commit, push, bahkan membuat pull request lewat GitHub CLI (`gh`). Cukup minta dengan bahasa biasa, misalnya "buat branch baru untuk fitur ini" atau "kembalikan file ini ke kondisi commit terakhir". Tetap baca perintah yang akan dijalankan, terutama yang menghapus atau menimpa sesuatu.

:::caution
Hindari `git push --force` dan `git reset --hard` kecuali kamu benar-benar paham. Keduanya bisa menghapus riwayat secara permanen. Kalau AI menyarankannya, minta alternatif yang lebih aman.
:::

## .gitignore

File `.gitignore` berisi daftar file yang tidak boleh dilacak Git. Minimal isinya:

```text
node_modules/
.env
.env.*
!.env.example
dist/
.DS_Store
```

:::danger[Rahasia yang sudah terlanjur di-push]
Kalau API key atau password pernah ter-commit dan ter-push, **menghapusnya dari file tidak cukup**, karena ia tetap ada di riwayat Git. Bot di internet memindai GitHub publik terus-menerus dan bisa menemukan key dalam hitungan menit. Langkah yang benar: **segera cabut (revoke) key itu di layanan asalnya dan buat yang baru.**
:::

## GitHub sebagai pusat proyek

Selain menyimpan kode, GitHub menyediakan:
- **Issues** untuk mencatat bug dan rencana fitur
- **Pull Request** untuk meninjau perubahan
- **Actions** untuk menjalankan tes dan deploy otomatis (lihat [CI/CD](/infrastruktur/ci-cd/))
- **Dependabot** dan **secret scanning** untuk peringatan keamanan otomatis. Aktifkan keduanya di Settings → Code security.
