---
title: Mengendalikan biaya AI
description: Memahami harga model AI per token, memperkirakan biaya, dan teknik menghematnya tanpa mengorbankan kualitas.
sidebar:
  order: 4
---

Fitur AI di dalam aplikasi (chatbot, peringkas, pembuat konten) biayanya dihitung **per pemakaian**, bukan langganan tetap. Ini membuatnya murah saat sepi, tapi bisa melonjak tajam saat ramai atau disalahgunakan. Halaman ini melengkapi [Biaya & menghindari tagihan kejutan](/infrastruktur/biaya/).

## Cara harga dihitung

Model AI menghitung biaya berdasarkan **token**, potongan teks kira-kira sepanjang 3–4 karakter. Ada dua jenis:
- **Token input**: semua yang kamu kirim (instruksi sistem, riwayat percakapan, dokumen, pertanyaan pengguna)
- **Token output**: jawaban yang dihasilkan model, biasanya beberapa kali lebih mahal per token

Harga berbeda jauh antar model. Model terbesar bisa puluhan kali lebih mahal daripada model kecil. Cek halaman harga resmi penyedia, karena harganya sering berubah.

## Memperkirakan biaya

```text
Biaya per permintaan ≈ (token input × harga input) + (token output × harga output)
Biaya bulanan ≈ biaya per permintaan × permintaan per pengguna × jumlah pengguna
```

Contoh cara berpikir: jika satu percakapan chatbot rata-rata mengirim 3.000 token input dan menghasilkan 500 token output, hitung biaya per percakapan, lalu kalikan dengan perkiraan percakapan per hari. Lakukan untuk skenario 100, 1.000, dan 10.000 pengguna.

:::caution[Riwayat percakapan membuat biaya membengkak]
Di chatbot, setiap pesan baru biasanya mengirim **seluruh riwayat percakapan** sebelumnya. Pesan ke-20 bisa jauh lebih mahal daripada pesan pertama. Batasi panjang riwayat atau ringkas riwayat lama.
:::

## Teknik menghemat

| Teknik | Penjelasan |
|---|---|
| **Pilih model sesuai tugas** | Klasifikasi, ekstraksi data, dan ringkasan sederhana sering cukup dengan model kecil. Simpan model besar untuk tugas yang benar-benar sulit |
| **Batasi output** | Atur `max_tokens` dan minta jawaban ringkas |
| **Prompt caching** | Banyak penyedia memberi potongan harga besar untuk bagian prompt yang sama dan berulang (instruksi sistem panjang, dokumen referensi). Letakkan bagian yang tetap di awal prompt |
| **Cache jawaban** | Pertanyaan yang sama persis tidak perlu dijawab ulang. Simpan hasilnya |
| **Batch API** | Untuk pekerjaan yang tidak perlu instan (memproses ratusan dokumen semalam), banyak penyedia menawarkan harga lebih murah lewat pemrosesan batch |
| **Kirim konteks seperlunya** | Pada RAG, ambil hanya potongan dokumen yang relevan, bukan seluruh dokumen |
| **Potong riwayat** | Simpan N pesan terakhir saja, atau ringkas pesan lama |

## Pengaman wajib

1. **Login wajib** untuk fitur AI. Endpoint AI tanpa login adalah undangan bagi penyalahguna.
2. **[Rate limit](/keamanan/rate-limit/) dan kuota** per pengguna (misalnya 50 permintaan per hari untuk akun gratis).
3. **Batas panjang input** dari pengguna.
4. **Batas anggaran dan peringatan** di dasbor penyedia AI. Ini lapis pengaman terakhir.
5. **Catat pemakaian per pengguna** (token input, output, biaya) di database. Data ini juga berguna untuk menentukan harga paketmu.

## Kalau aplikasimu berbayar

Pastikan harga langganan menutup biaya AI pengguna terberat, bukan rata-rata. Beberapa pengguna bisa memakai jauh lebih banyak daripada yang lain. Kuota per paket membantu menjaga hal ini tetap adil.

```text
Tambahkan pencatatan pemakaian AI per pengguna: model, token input, token output,
perkiraan biaya, dan waktu. Terapkan kuota harian per pengguna dengan pesan yang
ramah saat kuota habis. Batasi riwayat percakapan yang dikirim ke model hanya
10 pesan terakhir, dan aktifkan prompt caching untuk instruksi sistem.
```
