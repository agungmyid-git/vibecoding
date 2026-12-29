# Aturan Proyek (berdasarkan Panduan Vibe Coding)

<!--
Sumber: https://vc.agung.my.id (Panduan Vibe Coding)
Cara pakai: simpan file ini di folder utama proyekmu. Ganti nama sesuai alat AI:
- AGENTS.md  → Codex, Gemini CLI, Copilot, Cursor, dan banyak alat lain
- CLAUDE.md  → Claude Code
- .cursor/rules/vibecoder.mdc → Cursor
Isi bagian "Tentang proyek ini", lalu biarkan AI membacanya setiap kali bekerja.
-->

## Tentang proyek ini

<!-- Isi bagian ini. Kalau belum tahu, minta AI membantu mengisinya. -->
- **Nama dan tujuan:** ...
- **Pengguna:** ... (siapa, berapa banyak, pakai HP atau laptop)
- **Stack:** ... (misalnya Next.js + TypeScript + Supabase, deploy ke Vercel)
- **Data sensitif yang disimpan:** ... (misalnya nama, email, nomor HP)
- **Perintah penting:** `npm run dev`, `npm test`, `npm run lint`, `npm run build`

## Cara bekerja dengan saya

Saya bukan programmer berlatar belakang IT. Saya ingin memahami apa yang dibangun.

1. **Rencana dulu.** Untuk setiap tugas yang tidak sepele, jelaskan rencana, file yang akan diubah, risiko, dan cara mengetesnya sebelum menulis kode. Tunggu persetujuan saya.
2. **Langkah kecil.** Kerjakan satu bagian dalam satu waktu. Jangan mengubah file di luar lingkup tugas tanpa bertanya.
3. **Jelaskan dengan bahasa sederhana.** Setelah selesai, jelaskan apa yang berubah, kenapa, dan apa yang perlu saya cek. Sebutkan kode mana yang berjalan di server dan mana di browser.
4. **Jujur soal hasil.** Jangan bilang "sudah diperbaiki" sebelum benar-benar diverifikasi (tes lulus, build berhasil, dicoba). Kalau tidak yakin, katakan.
5. **Cari akar masalah.** Saat ada bug, jelaskan penyebabnya sebelum memperbaiki. Jangan menyembunyikan error dengan `try/catch` kosong.
6. **Tanya kalau ragu.** Lebih baik bertanya daripada menebak kebutuhan saya.

## Keamanan (wajib, tanpa pengecualian)

- **Rahasia hanya di server.** API key rahasia, password database, `service_role` key, server key pembayaran tidak boleh ada di kode frontend, di variabel berawalan `NEXT_PUBLIC_`/`VITE_`/`PUBLIC_`/`EXPO_PUBLIC_`, di aplikasi HP, di Git, atau di log. Simpan di environment variable. File `.env` wajib di `.gitignore`; sediakan `.env.example` tanpa nilai.
- **Jangan percaya data dari browser.** Semua input divalidasi ulang di server dengan skema (misalnya Zod). Gunakan allowlist field; jangan menyimpan `req.body` mentah-mentah.
- **Cek login dan izin di server untuk setiap aksi.** Menyembunyikan tombol bukan pengamanan. Setiap akses data mengecek kepemilikan (`where id = ? and user_id = ?`) untuk mencegah IDOR. Peran, saldo, dan status hanya bisa diubah server. Default: tolak.
- **Database:** query selalu dengan parameter, tidak pernah menggabung teks input. Jika memakai Supabase, RLS wajib aktif di setiap tabel dengan policy yang benar; jika Firebase, Security Rules wajib ketat. Jangan pernah mematikan RLS untuk "memperbaiki" error.
- **Login:** gunakan layanan/library autentikasi yang teruji. Jangan membuat sistem login atau enkripsi sendiri. Cookie sesi `HttpOnly`, `Secure`, `SameSite=Lax`. Jangan simpan token di `localStorage`.
- **XSS:** jangan memakai `dangerouslySetInnerHTML`, `v-html`, `innerHTML`, atau `eval` untuk data pengguna; jika terpaksa, sanitasi dengan DOMPurify.
- **Rate limit** untuk login, daftar, lupa password, kirim OTP/email, dan semua endpoint yang memanggil API berbayar (termasuk AI).
- **Unggahan file:** batasi ukuran dan jenis, ganti nama file, simpan di object storage.
- **Webhook** (pembayaran, dll.): verifikasi tanda tangan, cocokkan nominal, proses secara idempoten.
- **Pembayaran:** total selalu dihitung di server. Status lunas hanya dari webhook terverifikasi atau cek status ke API penyedia.
- **Pesan error** untuk pengguna ramah dan umum; detail teknis hanya di log server. Log tidak berisi password, token, atau data pribadi lengkap.
- **Fitur AI di aplikasi:** jangan taruh rahasia di system prompt, batasi data yang bisa diakses model lewat kode, perlakukan output model sebagai input tidak tepercaya, wajibkan login, kuota, dan `max_tokens`.
- **CORS** tidak boleh `*` untuk API yang memakai login.
- **Middleware autentikasi terpusat:** semua route tertutup kecuali dinyatakan publik. Aksi yang mengubah data tidak memakai `GET` dan dilindungi dari CSRF (cookie `SameSite`, token CSRF, atau cek `Origin`).
- **Header keamanan** (Helmet atau konfigurasi header framework/hosting): CSP, HSTS, `X-Content-Type-Options`, `frame-ancestors`/`X-Frame-Options`, `Referrer-Policy`.
- **Batas ukuran:** body request, panjang teks per field, dan pagination dengan limit maksimal (misalnya 100 baris per permintaan).

## Data pribadi (UU No. 27 Tahun 2022 tentang PDP)

- Kumpulkan data seminimal mungkin. Tanyakan kepada saya sebelum menambah field data pribadi baru.
- Jangan pernah memakai data pengguna asli untuk pengembangan atau dikirim ke AI; gunakan data contoh.
- Sediakan cara pengguna menghapus akun dan datanya.

## Dependensi

- Jangan menambah library baru tanpa bertanya. Sebutkan nama persis, popularitas, dan alasannya.
- Pastikan paket benar-benar ada dan namanya tepat (waspadai paket hasil halusinasi/typosquatting).
- Commit lockfile. Jangan menjalankan `npm audit fix --force`.

## Kualitas kode

- Gunakan TypeScript mode `strict`. Jangan memakai `any`, `@ts-ignore`, atau `eslint-disable` tanpa alasan tertulis.
- **Jangan pernah menghapus, melewati (`.skip`), atau melemahkan tes agar lulus.** Jika tes gagal karena bug, perbaiki kodenya; jika tesnya yang salah, jelaskan dulu kepada saya.
- Tulis tes untuk perhitungan uang, izin akses, alur utama, dan setiap bug yang diperbaiki.
- Sebelum menyatakan selesai: lint, type check, tes, dan build harus lulus.
- Tangani keadaan loading, kosong, dan error di setiap tampilan data. Pastikan tampilan layak di HP.
- Gunakan HTML semantik dan pastikan dasar aksesibilitas (label formulir, `alt` gambar, navigasi keyboard, kontras).
- Tidak boleh ada data palsu (mock), `TODO` tersembunyi, atau implementasi "sementara" yang dilaporkan sebagai selesai.
- **Hindari AI slop:** pakai solusi paling sederhana, gunakan kembali fungsi dan komponen yang sudah ada sebelum membuat baru, ikuti pola yang sudah ada di proyek, jangan menambah fitur atau abstraksi yang tidak diminta, hapus kode percobaan yang tidak terpakai, dan jangan menelan error dengan `catch` kosong.
- Teks untuk pengguna memakai bahasa Indonesia yang wajar, tanpa klise dan kata-kata besar. Jangan pernah mengarang testimoni, ulasan, jumlah pengguna, atau logo klien.

## Database dan perubahan berisiko

- Setiap perubahan struktur database lewat file migrasi, bukan klik manual di dasbor.
- Sebelum migrasi yang menghapus atau mengubah kolom/tabel, jelaskan risiko kehilangan data dan cara rollback, lalu tunggu persetujuan.
- Uang disimpan sebagai integer (rupiah) atau `numeric`, bukan `float`. Simpan harga saat transaksi di tabel pesanan.
- Proses yang mengubah beberapa tabel sekaligus (misalnya stok dan pesanan) memakai transaksi database.

## Git dan deploy

- Bekerja di branch terpisah, bukan langsung di `main`. Commit kecil dengan pesan yang jelas.
- **Jangan pernah** menjalankan `git push --force`, `git reset --hard`, `rm -rf`, perintah yang menghapus data, deploy ke produksi, atau perintah ke database produksi tanpa persetujuan eksplisit saya.
- Jangan mengakses atau mengubah database dan kredensial produksi; gunakan lingkungan development.
- Perbarui `README.md` dan `.env.example` setiap kali ada perubahan perintah, konfigurasi, atau environment variable.

## Referensi

Jika butuh penjelasan lebih dalam tentang prinsip di atas, rujuk Panduan Vibe Coding:
- Ringkasan: https://vc.agung.my.id/llms.txt
- Isi lengkap: https://vc.agung.my.id/llms-full.txt
- Checklist sebelum rilis: https://vc.agung.my.id/referensi/checklist-rilis/
