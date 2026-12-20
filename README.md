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
  referensi/       Checklist, template prompt, glosarium, sumber belajar
```

Menambah halaman: buat file `.md` baru di folder yang sesuai dengan frontmatter `title`, `description`, dan `sidebar.order`. Sidebar terisi otomatis.

## Deploy
```bash
npx wrangler login   # sekali saja
npm run deploy       # build + deploy ke Cloudflare Workers
```
Konfigurasi ada di `wrangler.jsonc`. Header keamanan diatur di `public/_headers`.

## File untuk AI
- `aturan/AGENTS.md`: aturan proyek siap pakai bagi vibecoder (sumber tunggal). Saat build, disalin ke `public/aturan/` sebagai `AGENTS.md`, `CLAUDE.md`, dan `vibecoder.mdc`.
- `scripts/build-llms.mjs`: membuat `llms.txt` dan `llms-full.txt` dari isi panduan. Berjalan otomatis sebelum `npm run build`.
