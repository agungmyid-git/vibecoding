---
title: Troubleshooting sistematis
description: Metode mencari akar masalah yang dipakai engineer berpengalaman, bukan sekadar menyalin error ke AI.
sidebar:
  order: 2
---

Error adalah bagian normal dari membangun software, dan engineer berpengalaman pun tidak selalu langsung tahu jawabannya. Yang membantu mereka adalah **metode** yang sistematis. Metode ini bisa kamu pakai juga.

## Metode 7 langkah

### 1. Tenang dan amankan dulu
Kalau masalah terjadi di produksi dan berdampak besar, pertimbangkan **rollback** ke versi sebelumnya terlebih dahulu. Cari penyebabnya setelah pengguna aman. Lihat [Penanganan insiden](/operasional/insiden/).

### 2. Definisikan masalahnya dengan tepat
Tulis tiga hal:
- **Yang diharapkan:** "Setelah klik Simpan, data muncul di daftar."
- **Yang terjadi:** "Muncul pesan 'Terjadi kesalahan', data tidak tersimpan."
- **Sejak kapan:** "Sejak deploy kemarin sore." Pertanyaan ini sangat penting, karena perubahan terakhir sering menjadi tersangka utama.

### 3. Reproduksi
Bisakah kamu membuat error itu terjadi lagi dengan sengaja? Kapan terjadi dan kapan tidak? Hanya di HP? Hanya untuk pengguna tertentu? Hanya untuk data tertentu? Error yang bisa direproduksi sudah setengah terpecahkan.

### 4. Kumpulkan bukti
- **Pesan error lengkap**, bukan hanya baris pertama. Stack trace menunjukkan file dan baris tempat error terjadi.
- **Console browser** (F12 → Console) untuk error di frontend.
- **Tab Network** (F12 → Network): request mana yang gagal, status code-nya berapa, dan apa isi response-nya.
- **Log server** di dasbor hosting.
- **Error tracker** seperti Sentry.

### 5. Persempit lokasinya
Gunakan status code dan stack trace untuk menentukan lapisannya:

| Petunjuk | Kemungkinan lokasi |
|---|---|
| Error merah di Console, tidak ada request gagal | Frontend |
| Request 4xx | Data yang dikirim, login, atau izin |
| Request 5xx | Backend. Cek log server |
| Error tentang koneksi, timeout | Jaringan, database, atau layanan pihak ketiga |
| Jalan di lokal, gagal di server | Environment variable, versi, path, region |
| Jalan sebelumnya, tiba-tiba gagal tanpa ada perubahan | Layanan pihak ketiga, kuota, sertifikat, domain kedaluwarsa, data aneh |

Kalau masalah muncul setelah serangkaian perubahan, **`git bisect`** bisa membantu menemukan commit penyebabnya secara otomatis.

### 6. Buat hipotesis dan uji satu per satu
"Saya menduga X karena Y. Kalau benar, maka saat saya melakukan Z, hasilnya akan W." Uji. Ubah **satu hal saja** setiap kali, supaya kamu tahu perubahan mana yang berpengaruh.

### 7. Perbaiki akar masalahnya, lalu cegah terulang
- Pastikan perbaikannya menyelesaikan penyebab, bukan menyembunyikan gejala.
- Tambahkan tes yang mereproduksi bug ini.
- Catat pelajarannya.

## Prompt troubleshooting yang efektif

```text
Saya butuh bantuan menemukan akar masalah, BUKAN perbaikan cepat.

Yang diharapkan: [...]
Yang terjadi: [...]
Sejak kapan / perubahan terakhir: [...]
Langkah reproduksi: [...]
Pesan error lengkap:
[tempel di sini]
Request yang gagal (dari tab Network): method, URL, status, response
Yang sudah saya coba: [...]

Tolong:
1. Sebutkan 3 kemungkinan penyebab, urut dari yang paling mungkin
2. Untuk setiap kemungkinan, cara memastikannya (bukti apa yang perlu saya cari)
3. Jangan ubah kode sebelum kita yakin penyebabnya
```

## Error yang paling sering ditemui

| Pesan | Arti umum |
|---|---|
| `Cannot read properties of undefined` | Kode mencoba memakai data yang belum ada atau kosong |
| `CORS policy` | Browser memblokir panggilan ke domain lain. Perbaiki di konfigurasi server, bukan dengan mematikan keamanan |
| `Module not found` | Paket belum diinstal, atau path import salah (perhatikan huruf besar/kecil) |
| `ECONNREFUSED` / `ETIMEDOUT` | Tidak bisa terhubung ke server/database. Cek alamat, kredensial, dan apakah layanannya hidup |
| `Hydration failed` | Tampilan di server berbeda dengan di browser (umum di Next.js) |
| `permission denied for table` / `new row violates row-level security policy` | Policy RLS menolak aksi tersebut. Perbaiki policy-nya dengan benar, jangan matikan RLS |
| `Invalid JWT` / `401` | Sesi login kedaluwarsa atau token salah |
| `413 Payload Too Large` | Data/file yang dikirim melebihi batas |
| `429` | Terkena rate limit layanan |

:::caution
Jangan "memperbaiki" error keamanan dengan melemahkan keamanan: mematikan RLS, memakai `service_role` key di frontend, atau mengizinkan CORS `*`. Error itu muncul justru karena pengamanannya bekerja.
:::
