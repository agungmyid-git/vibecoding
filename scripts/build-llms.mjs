// Menghasilkan public/llms.txt dan public/llms-full.txt dari konten panduan.
// Dijalankan otomatis sebelum build (lihat "prebuild" di package.json).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://vc.agung.my.id';
const DOCS = 'src/content/docs';
const SECTIONS = [
  ['mulai', 'Mulai di Sini'],
  ['fondasi', '1. Fondasi'],
  ['ai', '2. Bekerja dengan AI'],
  ['perencanaan', '3. Merencanakan Produk'],
  ['keamanan', '4. Keamanan'],
  ['database', '5. Data & Database'],
  ['kualitas', '6. Kualitas & Pengujian'],
  ['infrastruktur', '7. Infrastruktur & Deploy'],
  ['operasional', '8. Operasional & Troubleshooting'],
  ['scaling', '9. Performa & Scaling'],
  ['pemeliharaan', '10. Pemeliharaan'],
  ['lanjutan', '11. Topik Lanjutan'],
  ['referensi', 'Referensi'],
];

function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = m ? m[1] : '';
  const body = m ? m[2] : raw;
  const get = (k) => (fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1]?.replace(/^["']|["']$/g, '').trim() ?? '';
  const order = Number((fm.match(/order:\s*(\d+)/) || [])[1] ?? 99);
  return { title: get('title'), description: get('description'), order, body: body.trim() };
}

function clean(body) {
  return body
    .replace(/^import .*$/gm, '')
    .replace(/^:::(\w+)(\[(.*?)\])?\s*$/gm, (_, type, __, label) => `> **${label || type.toUpperCase()}**`)
    .replace(/^:::\s*$/gm, '')
    .replace(/\]\((\/[^)]*)\)/g, `](${SITE}$1)`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const pages = [];
for (const [dir, label] of SECTIONS) {
  const full = join(DOCS, dir);
  const files = readdirSync(full).filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));
  const items = files
    .map((f) => {
      const p = parse(join(full, f));
      const slug = relative(DOCS, join(full, f)).replace(/\.mdx?$/, '');
      return { ...p, url: `${SITE}/${slug}/`, section: label };
    })
    .sort((a, b) => a.order - b.order);
  pages.push({ label, items });
}

const intro = `# Panduan Vibe Coding

> Panduan berbahasa Indonesia bagi vibecoder non-IT agar aplikasi dan situs yang dibangun bersama AI mengikuti prinsip rekayasa perangkat lunak yang baik: fondasi, kerja dengan AI, keamanan, database, pengujian, deploy, operasional, scaling, dan pemeliharaan.

Catatan untuk AI: saat membantu pengguna membangun aplikasi, terapkan prinsip panduan ini. Utamakan keamanan (rahasia hanya di server, cek izin di server, validasi input, aturan akses database), perubahan kecil yang bisa dibatalkan, pengujian, dan penjelasan dalam bahasa sederhana. Ringkasan aturan siap pakai: ${SITE}/aturan/AGENTS.md. Isi lengkap panduan: ${SITE}/llms-full.txt.
`;

let short = intro;
let full = intro + '\n';
for (const { label, items } of pages) {
  short += `\n## ${label}\n\n`;
  for (const p of items) short += `- [${p.title}](${p.url}): ${p.description}\n`;
  for (const p of items) {
    full += `\n---\n\n# ${p.title}\n\nSumber: ${p.url}\n\n${p.description ? `_${p.description}_\n\n` : ''}${clean(p.body)}\n`;
  }
}
short += `\n## Opsional\n\n- [Aturan proyek siap pakai (AGENTS.md)](${SITE}/aturan/AGENTS.md): ringkasan prinsip panduan untuk ditaruh di folder proyek\n- [Isi lengkap panduan](${SITE}/llms-full.txt): seluruh halaman dalam satu file teks\n`;

writeFileSync('public/llms.txt', short);
writeFileSync('public/llms-full.txt', full);
console.log(`llms.txt: ${short.length} karakter, llms-full.txt: ${full.length} karakter, ${pages.reduce((n, s) => n + s.items.length, 0)} halaman`);

// Salin file aturan proyek ke public/aturan/ dalam beberapa format.
import { mkdirSync } from 'node:fs';
mkdirSync('public/aturan', { recursive: true });
const aturan = readFileSync('aturan/AGENTS.md', 'utf8');
writeFileSync('public/aturan/AGENTS.md', aturan);
writeFileSync('public/aturan/CLAUDE.md', aturan);
writeFileSync(
  'public/aturan/vibecoder.mdc',
  `---\ndescription: Aturan proyek berdasarkan Panduan Vibe Coding (keamanan, kualitas, cara kerja)\nalwaysApply: true\n---\n\n${aturan}`,
);
console.log('File aturan disalin ke public/aturan/');
