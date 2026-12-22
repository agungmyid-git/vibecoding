# Panduan Vibe Coding

Situs panduan berbahasa Indonesia bagi vibecoder non-IT: memahami apa yang dibangun bersama AI, dari fondasi, keamanan, infrastruktur, hingga scaling.

Live: https://vc.agung.my.id

## Teknologi
- [Astro](https://astro.build) + [Starlight](https://starlight.astro.build) (situs statis, pencarian Pagefind)
- Hosting: Cloudflare Workers (static assets) dengan custom domain `vc.agung.my.id`

## Menjalankan di komputer sendiri
Prasyarat: Node.js 22 atau lebih baru.

```bash
npm install
npm run dev      # buka http://localhost:4321
npm run build    # hasil di folder dist/
```

## Struktur
```
src/content/docs/
  index.mdx        Beranda
  mulai/           Pengantar
  praktik/         Proyek praktik: katalog warung dari nol sampai online
  fondasi/         1. Fondasi
  ai/              2. Bekerja dengan AI
  perencanaan/     3. Merencanakan produk
  keamanan/        4. Keamanan
  database/        5. Data & database
  kualitas/        6. Kualitas & pengujian
  infrastruktur/   7. Infrastruktur & deploy
  operasional/     8. Operasional & troubleshooting
  scaling/         9. Performa & scaling
  pemeliharaan/    10. Pemeliharaan
  lanjutan/        11. Topik lanjutan
  referensi/       Checklist, pustaka prompt, glosarium, sumber belajar
```

Menambah halaman: buat file `.md` baru di folder yang sesuai dengan frontmatter `title`, `description`, dan `sidebar.order`. Sidebar terisi otomatis.

## Deploy
```bash
npx wrangler login   # sekali saja
npm run deploy       # build + deploy ke Cloudflare Workers
```
Konfigurasi ada di `wrangler.jsonc`. Header keamanan diatur di `public/_headers`.

Situs dilayani sebagai file statis. Hanya `/api/*` yang dijalankan oleh `worker/index.js`, yaitu endpoint masukan pembaca (`POST /api/masukan`).

## Masukan pembaca dan statistik
- **Statistik pengunjung**: Cloudflare Web Analytics (otomatis untuk zona agung.my.id). Lihat di dashboard Cloudflare > Web Analytics > agung.my.id, lalu saring host `vc.agung.my.id`.
- **Masukan per halaman**: tersimpan di Workers Analytics Engine, dataset `vc_masukan` (blob1 = halaman, blob2 = `ya`/`belum`, blob3 = saran). Data otomatis terhapus setelah sekitar 3 bulan. Cara membaca, dengan API token yang punya izin *Account Analytics: Read*:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/analytics_engine/sql" \
  -H "Authorization: Bearer <API_TOKEN>" \
  -d "SELECT timestamp, blob1 AS halaman, blob2 AS pilihan, blob3 AS saran FROM vc_masukan ORDER BY timestamp DESC LIMIT 100"
```

Atau minta asisten AI yang tersambung ke Cloudflare merangkumnya.
- **Email**: setiap masukan juga dikirim ke email pemilik lewat binding `send_email` (pengirim `masukan@agung.my.id`). Alamat tujuan disimpan sebagai secret, bukan di kode: `npx wrangler secret put EMAIL_TUJUAN`. Alamat itu harus terverifikasi sebagai *destination address* di Cloudflare Email Routing.

## File untuk AI
- `aturan/AGENTS.md`: aturan proyek siap pakai bagi vibecoder (sumber tunggal). Saat build, disalin ke `public/aturan/` sebagai `AGENTS.md`, `CLAUDE.md`, dan `vibecoder.mdc`.
- `scripts/build-llms.mjs`: membuat `llms.txt` dan `llms-full.txt` dari isi panduan, serta `template-proyek.zip`. Berjalan otomatis sebelum `npm run build`.
- `template/`: isi template proyek baru (README, prompt pembuka, dokumen rencana, `.gitignore`, `.env.example`). Saat build, digabung dengan file aturan menjadi `public/template-proyek.zip`.
