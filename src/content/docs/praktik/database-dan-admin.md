---
title: "Langkah 5: Database & halaman admin"
description: Memindahkan produk ke Supabase, mengunci akses dengan Row Level Security, membuat login admin, dan mengunggah foto produk dengan aman.
sidebar:
  order: 5
---

Ini langkah terpenting sekaligus paling rawan. Setelah langkah ini, Bu Sari bisa mengubah harga sendiri dari HP. Tapi kalau aturan aksesnya salah, **siapa pun bisa mengubah atau menghapus produkmu**. Karena itu kita akan menguji keamanannya secara langsung, bukan hanya percaya pada AI.

Baca dulu: [Dasar database](/database/dasar-database/) dan [Aturan akses data (RLS)](/database/aturan-akses-data/).

## Gambaran cara kerjanya

- Situs tetap statis di Cloudflare. Halaman katalog mengambil data produk langsung dari Supabase saat dibuka.
- Kunci yang dipakai di situs adalah **publishable key** (dulu disebut *anon key*). Kunci ini memang boleh terlihat publik, **asalkan RLS aktif dan aturannya benar**.
- **Secret key** (dulu *service_role key*) bisa melewati semua aturan. Kunci ini **tidak boleh** ada di kode situs, di file yang di-commit, atau di chat dengan AI.
- Database sendiri yang menolak perubahan dari orang yang bukan admin. Menyembunyikan tombol admin di tampilan **bukan** pengaman.

## 1. Buat proyek Supabase

1. Di dashboard Supabase, buat proyek baru. Pilih region terdekat (Singapura). Simpan kata sandi database di pengelola kata sandi.
2. Buka **Authentication**, lalu matikan pendaftaran pengguna baru (*Allow new users to sign up*). Hanya admin yang akan punya akun, dan kita buat manual.
3. Buat satu pengguna untuk Bu Sari di **Authentication > Users > Add user**, dengan email dan kata sandi yang kuat.

## 2. Buat tabel dan aturan akses

Minta AI menulis migrasinya, lalu **bandingkan** dengan contoh di bawah. Contoh ini sengaja ditulis lengkap supaya kamu punya acuan.

```text
Tulis migrasi SQL untuk Supabase sesuai rancangan data di docs/rencana.md:
tabel produk dengan constraint panjang dan harga, tabel admin, RLS aktif di
kedua tabel, policy: publik hanya bisa membaca produk yang tersedia, admin
bisa membaca semua dan menambah/mengubah/menghapus. Simpan sebagai file di
supabase/migrations/. Jelaskan setiap policy dengan bahasa sederhana.
```

```sql
-- Tabel produk
create table public.produk (
  id bigint generated always as identity primary key,
  nama text not null check (char_length(nama) between 1 and 100),
  harga integer not null check (harga >= 0),
  kategori text not null
    check (kategori in ('Sembako', 'Minuman', 'Jajanan', 'Kebutuhan Rumah')),
  deskripsi text check (char_length(deskripsi) <= 500),
  foto_url text,
  tersedia boolean not null default true,
  diubah_pada timestamptz not null default now()
);

-- Daftar akun yang boleh mengelola produk
create table public.admin (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.produk enable row level security;
alter table public.admin enable row level security;

-- Admin hanya bisa melihat barisnya sendiri (dibutuhkan oleh policy di bawah)
create policy "admin melihat dirinya" on public.admin
  for select to authenticated
  using (user_id = (select auth.uid()));

-- Siapa pun boleh melihat produk yang tersedia; admin melihat semua
create policy "baca produk" on public.produk
  for select to anon, authenticated
  using (
    tersedia
    or exists (select 1 from public.admin where user_id = (select auth.uid()))
  );

-- Hanya admin yang boleh menambah, mengubah, dan menghapus
create policy "admin menambah" on public.produk
  for insert to authenticated
  with check (exists (select 1 from public.admin where user_id = (select auth.uid())));

create policy "admin mengubah" on public.produk
  for update to authenticated
  using (exists (select 1 from public.admin where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin where user_id = (select auth.uid())));

create policy "admin menghapus" on public.produk
  for delete to authenticated
  using (exists (select 1 from public.admin where user_id = (select auth.uid())));
```

Jalankan migrasi lewat **SQL Editor** di dashboard Supabase (atau minta AI memakai Supabase CLI). Lalu jadikan akun Bu Sari sebagai admin:

```sql
insert into public.admin (user_id)
select id from auth.users where email = '[email bu sari]';
```

Tidak ada policy yang mengizinkan siapa pun menambah baris ke tabel `admin` lewat aplikasi. Admin hanya bisa ditambahkan dari dashboard. Itu disengaja.

## 3. Sambungkan katalog ke database

```text
Ganti data contoh di katalog dengan data dari tabel produk di Supabase.
- Pakai @supabase/supabase-js di sisi browser
- URL proyek dan publishable key diambil dari environment variable
  PUBLIC_SUPABASE_URL dan PUBLIC_SUPABASE_PUBLISHABLE_KEY
- Buat .env (jangan di-commit) dan perbarui .env.example tanpa nilai asli
- Tampilkan keadaan "memuat", keadaan kosong, dan pesan ramah kalau gagal
- Data contoh dipindah menjadi file seed SQL untuk mengisi database awal
```

Isi nilai di `.env` dari **Project Settings > API Keys** di Supabase. Tambahkan dua variabel yang sama di pengaturan build Worker di Cloudflare (**Settings > Build > Variables**), karena nilainya dibutuhkan saat build.

## 4. Halaman admin

```text
Buat halaman /admin:
- Form login email dan kata sandi dengan Supabase Auth
- Setelah login: daftar semua produk, termasuk yang stok habis
- Tombol tambah, ubah, tandai stok habis/tersedia, dan hapus (dengan
  konfirmasi sebelum menghapus)
- Validasi di form sama dengan constraint di database (panjang nama,
  harga tidak negatif, kategori dari daftar)
- Tombol keluar
- Halaman ini tidak perlu disembunyikan. Keamanannya dijaga RLS di database.
Jelaskan rencanamu dulu.
```

## 5. Foto produk

```text
Tambahkan unggah foto produk di halaman admin dengan Supabase Storage:
- Bucket publik "foto-produk" dengan batas ukuran 2 MB dan hanya menerima
  image/jpeg, image/png, image/webp
- Policy storage: siapa pun boleh melihat, hanya admin yang boleh
  mengunggah, mengganti, dan menghapus
- Perkecil gambar di browser sebelum diunggah (lebar maksimal 1200 px)
- Nama file dibuat acak, bukan dari nama file asli pengguna
Tulis policy storage-nya sebagai migrasi SQL dan jelaskan.
```

## 6. Uji keamanannya sendiri

Ini bagian yang paling sering dilewati, padahal paling penting. Minta AI membuat skrip uji kecil, lalu jalankan:

```text
Buat skrip uji (bukan bagian dari situs) yang memakai publishable key
TANPA login, lalu mencoba:
1. membaca produk yang tersedia (harus berhasil)
2. membaca produk yang stok habis (harus tidak muncul)
3. menambah produk (harus ditolak)
4. mengubah harga produk (harus ditolak atau tidak mengubah apa pun)
5. menghapus produk (harus ditolak atau tidak menghapus apa pun)
6. mengunggah file ke bucket foto-produk (harus ditolak)
Tampilkan hasil setiap percobaan dengan jelas: AMAN atau BAHAYA.
```

Semua harus **AMAN**. Kalau ada satu saja yang **BAHAYA**, jangan lanjut sebelum diperbaiki. Lalu cek juga **Security Advisor** di dashboard Supabase dan selesaikan peringatan yang muncul.

:::caution[Kesalahan paling umum]
- Lupa mengaktifkan RLS di salah satu tabel
- Policy `using (true)` untuk update atau delete, yang artinya "semua orang boleh"
- Memakai secret key di kode situs supaya "error-nya hilang"
- Mengandalkan tombol yang disembunyikan sebagai pengaman

Kalau AI mengusulkan salah satu dari ini untuk mengatasi error, tolak dan minta penjelasan akar masalahnya.
:::

:::note[Cek sebelum lanjut]
- [ ] Katalog menampilkan data dari Supabase, di lokal dan di internet
- [ ] Bu Sari bisa login, menambah, mengubah, dan menghapus produk dari HP
- [ ] Foto bisa diunggah dan tampil di katalog
- [ ] Skrip uji keamanan menunjukkan semua AMAN
- [ ] Tidak ada secret key di kode atau di riwayat Git
- [ ] Migrasi SQL tersimpan di repository dan sudah di-commit
:::

Berikutnya: [Langkah 6: Uji dan amankan](/praktik/uji-dan-amankan/).
