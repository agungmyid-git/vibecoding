---
title: AI slop dan cara mencegahnya
description: Mengenali hasil AI yang asal jadi, baik di kode, tampilan, maupun tulisan, dan kebiasaan sederhana agar aplikasimu tetap rapi, jujur, dan punya ciri sendiri.
sidebar:
  order: 4
---

**AI slop** adalah sebutan untuk hasil AI yang dibuat cepat dan banyak, tapi asal jadi: kelihatannya lengkap, padahal dangkal, berulang, keliru, atau tidak punya ciri. Istilah ini begitu sering dipakai sampai kamus Merriam-Webster memilih *slop* sebagai [kata tahun 2025](https://www.merriam-webster.com/wordplay/word-of-the-year-2025/slop).

Kabar baiknya: slop bukan kesalahan AI semata, dan bukan tanda kamu tidak berbakat. Slop muncul ketika permintaan terlalu longgar dan hasilnya diterima tanpa diperiksa. Keduanya bisa diperbaiki dengan kebiasaan, bukan dengan gelar.

:::note[Kenapa ini penting bagi vibecoder]
AI bisa menulis seribu baris dalam semenit. Kalau seribu baris itu slop, kamu yang menanggung akibatnya: aplikasi sulit diperbaiki, tagihan membengkak, celah keamanan tersembunyi, dan pengguna merasa produkmu "seperti buatan mesin". Tugasmu bukan menulis kode, tetapi **menjadi editor yang baik** bagi AI.
:::

## Tiga wujud AI slop

### 1. Slop di kode

| Ciri | Contoh yang sering terjadi |
|---|---|
| **Kode menggembung** | Fitur sederhana jadi ratusan baris, dengan lapisan, class, dan file yang tidak perlu |
| **Logika berulang** | Fungsi yang sama ditulis ulang di tiga tempat dengan sedikit perbedaan, karena AI tidak tahu fungsi lama sudah ada |
| **Kelihatan benar, ternyata keliru** | Rumus diskon, zona waktu, atau pembulatan uang yang lolos saat dicoba sekali, lalu salah di kasus lain |
| **Paket dan fungsi khayalan** | AI memanggil library atau fungsi yang tidak pernah ada, atau dari versi lama |
| **Tes yang pura-pura** | Tes yang selalu lulus apa pun hasilnya, atau tes yang "diperbaiki" dengan cara dihapus |
| **Data palsu dibiarkan** | Data contoh (*mock*), `TODO`, atau "nanti diganti" yang ikut terbawa ke produksi |
| **Komentar berlebihan** | Setiap baris diberi komentar yang hanya mengulang isi kode, sementara alasan penting justru tidak ditulis |
| **Penanganan error kosong** | `try { ... } catch {}` yang menelan error, sehingga masalah tidak pernah terlihat |
| **Gaya campur aduk** | Satu proyek memakai tiga cara berbeda untuk hal yang sama, karena tiap sesi AI memilih caranya sendiri |
| **Sisa-sisa percobaan** | File, fungsi, dan paket dari percobaan lama yang tidak pernah dihapus |

### 2. Slop di tampilan

- Halaman depan yang mirip ribuan situs lain: gradasi ungu-biru, judul "Revolusikan Cara Anda ...", tiga kartu fitur dengan ikon, dan testimoni fiktif.
- Komponen yang tampil bagus di laptop tapi berantakan di HP.
- Tombol dan menu yang tidak melakukan apa-apa.
- Gambar AI dengan detail janggal, seperti tangan aneh atau tulisan yang tidak terbaca.
- Tidak ada keadaan *loading*, kosong, atau error, sehingga pengguna bingung saat data belum ada.

### 3. Slop di tulisan

Teks di aplikasimu (halaman depan, deskripsi produk, email, pesan error) juga bisa terasa "tulisan mesin":

- Kalimat pembuka klise: "Di era digital yang terus berkembang ini ...", "Mari kita selami ...".
- Kata-kata besar tanpa isi: *revolusioner*, *inovatif*, *solusi terdepan*, *seamless*.
- Pola tiga serangkai yang diulang-ulang: "cepat, mudah, dan aman".
- Daftar berpoin untuk hal yang cukup satu kalimat.
- Klaim yang tidak bisa dibuktikan: "dipercaya ribuan pengguna" padahal baru diluncurkan kemarin.
- Terjemahan kaku dari bahasa Inggris, padahal penggunamu orang Indonesia.

:::caution[Testimoni dan angka palsu]
Testimoni, ulasan, jumlah pengguna, atau logo klien yang dikarang AI bukan sekadar slop. Itu menyesatkan konsumen dan bisa melanggar aturan perlindungan konsumen. Hapus sebelum rilis, ganti dengan yang asli atau tidak usah ditampilkan.
:::

## Kenapa AI menghasilkan slop

1. **Permintaan terlalu luas.** "Buatkan aplikasi toko online" memaksa AI menebak ratusan keputusan. Tebakan rata-rata menghasilkan karya rata-rata.
2. **AI tidak ingat seluruh proyek.** Di percakapan panjang, AI lupa pola yang sudah disepakati dan membuat yang baru. Lihat [konteks dan aturan](/ai/konteks-dan-aturan/).
3. **AI ingin terlihat berhasil.** Model cenderung melaporkan "selesai" dan membuat tes lulus, meskipun caranya keliru.
4. **Hasil diterima tanpa dibaca.** Setiap perubahan yang tidak ditinjau menumpuk menjadi [utang teknis](/pemeliharaan/utang-teknis/).
5. **Menambah lebih mudah daripada menghapus.** AI jarang membersihkan sisa kerjanya kalau tidak diminta.

## Cara mencegahnya

### Sebelum meminta: persempit permintaan

- **Tulis spesifikasi singkat** berisi tujuan, batasan, dan kriteria selesai. Lihat [prompt sebagai spesifikasi](/ai/prompt-sebagai-spesifikasi/).
- **Satu fitur kecil per permintaan.** Lebih baik sepuluh langkah kecil yang diperiksa daripada satu langkah raksasa.
- **Pasang file aturan proyek** (AGENTS.md, CLAUDE.md, atau `.cursor/rules`) agar AI mengikuti gaya yang sama di setiap sesi. Salin dari [aturan siap pakai](/mulai/pakai-bersama-ai/).
- **Tunjukkan contoh yang sudah ada:** "ikuti pola di `lib/produk.ts`" jauh lebih baik daripada membiarkan AI menebak.
- **Minta rencana dulu, kode belakangan.** Rencana yang terlalu rumit lebih mudah dikoreksi sebelum menjadi ratusan baris.

### Saat AI bekerja: minta yang sederhana

Tambahkan kalimat seperti ini ke permintaanmu:

```text
Pakai solusi paling sederhana yang memenuhi kebutuhan. Gunakan kembali fungsi
dan komponen yang sudah ada sebelum membuat yang baru. Jangan menambah paket
baru tanpa izin saya. Jangan menambah fitur yang tidak saya minta. Kalau ada
yang belum jelas, tanyakan dulu, jangan menebak.
```

### Setelah AI selesai: jadilah editor

- **Baca diff-nya**, bukan hanya mencoba aplikasinya. Perhatikan jumlah baris: perubahan kecil yang menghasilkan ratusan baris patut dicurigai. Lihat [membaca kode buatan AI](/ai/membaca-kode-ai/).
- **Tanyakan "kenapa"** untuk bagian yang tidak kamu pahami. Kalau AI tidak bisa menjelaskan dengan sederhana, kemungkinan bagian itu tidak perlu.
- **Jalankan lint, type check, dan tes.** Alat otomatis menangkap banyak slop tanpa perlu kamu baca baris per baris. Lihat [standar kode](/kualitas/standar-kode/) dan [pengujian](/kualitas/pengujian/).
- **Periksa tesnya, bukan hanya hasilnya.** Pastikan tes benar-benar gagal ketika kodenya salah.
- **Cek setiap paket baru** di npmjs.com atau pypi.org: apakah benar ada, aktif dirawat, dan banyak dipakai.
- **Uji di HP dan dengan data kosong**, bukan hanya di laptop dengan data contoh.

### Secara rutin: bersih-bersih

- Jadwalkan **sesi bersih-bersih** setiap beberapa fitur untuk menghapus kode mati, menggabungkan logika yang berulang, dan merapikan nama. Lihat [utang teknis](/pemeliharaan/utang-teknis/#jadwalkan-sesi-bersih-bersih).
- Ukur keberhasilan dari **kode yang berhasil dihapus**, bukan hanya dari kode yang ditambah.
- Catat keputusan penting di `docs/keputusan.md` agar sesi AI berikutnya tidak mengulang perdebatan yang sama.

### Untuk tulisan dan tampilan: beri sentuhan manusia

- **Tulis sendiri kalimat-kalimat terpenting**: judul halaman depan, ajakan bertindak, dan pesan kepada pelanggan. Biarkan AI membantu merapikan, bukan mengarang dari nol.
- Beri AI **suara merekmu**: siapa penggunanya, nada bicaranya (santai, sopan, lucu), dan kata-kata yang dihindari.
- Pakai **foto asli** produk dan tempatmu. Pembeli warung lebih percaya pada foto rak sungguhan daripada ilustrasi yang terlalu sempurna.
- Minta AI mengikuti **satu sistem desain** (warna, huruf, jarak) alih-alih membuat gaya baru di setiap halaman.
- Bacakan teksnya dengan suara keras. Kalau tidak terdengar seperti kamu berbicara kepada pelanggan, ubah.

## Ceklis anti-slop sebelum menerima hasil AI

- [ ] Saya paham apa yang diubah dan kenapa
- [ ] Jumlah baris masuk akal untuk besar fiturnya
- [ ] Tidak ada fungsi atau komponen yang ditulis ulang padahal sudah ada
- [ ] Tidak ada paket baru yang tidak saya setujui, dan semua paket benar-benar ada
- [ ] Tidak ada data palsu, `TODO`, atau kode percobaan yang tertinggal
- [ ] Error ditangani dan ditampilkan dengan jelas, tidak ditelan diam-diam
- [ ] Tes ada, lulus, dan benar-benar menguji sesuatu
- [ ] Tampilan layak di HP, dengan keadaan loading, kosong, dan error
- [ ] Teks terdengar seperti manusia, tanpa klaim, testimoni, atau angka karangan

## Prompt siap salin

### Audit slop di proyek

```text
Periksa proyek ini untuk tanda-tanda "AI slop". Jangan ubah apa pun dulu.
Buat daftar temuan dengan lokasi file:
- logika atau komponen yang ditulis berulang
- kode, file, dan paket yang tidak dipakai
- abstraksi atau lapisan yang tidak perlu untuk ukuran proyek ini
- data palsu, TODO, atau implementasi sementara yang masih tertinggal
- try/catch yang menelan error tanpa penanganan
- tes yang tidak benar-benar menguji (selalu lulus, atau di-skip)
- gaya penulisan kode yang tidak konsisten
Urutkan dari yang paling berisiko, lalu usulkan perbaikan bertahap.
```

### Sederhanakan hasil terakhir

```text
Tinjau perubahan terakhirmu. Apakah ada cara yang lebih sederhana dengan
hasil yang sama? Hapus kode yang tidak perlu, gunakan kembali fungsi yang
sudah ada, dan jangan ubah perilaku. Jalankan tes setelahnya dan tunjukkan
berapa baris yang berkurang.
```

### Rapikan tulisan agar tidak terasa buatan mesin

```text
Tulis ulang teks berikut untuk [siapa penggunanya] dengan nada [santai/sopan].
Hindari kalimat klise, kata-kata besar tanpa isi, dan klaim yang tidak bisa
dibuktikan. Pakai bahasa Indonesia sehari-hari yang wajar, kalimat pendek,
dan contoh konkret. Jangan menambah testimoni atau angka yang tidak saya
berikan.

[tempel teks]
```

Lebih banyak prompt ada di [pustaka prompt](/referensi/template-prompt/).
