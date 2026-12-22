// Worker kecil untuk situs Panduan Vibe Coding.
// Semua halaman dilayani sebagai file statis (binding ASSETS). Hanya permintaan
// ke /api/* yang masuk ke kode ini (lihat "run_worker_first" di wrangler.jsonc).
//
// POST /api/masukan menerima masukan pembaca: halaman, pilihan "ya"/"belum",
// dan komentar opsional. Data disimpan di Workers Analytics Engine tanpa nama,
// email, atau alamat IP. Alamat IP hanya dipakai sesaat untuk membatasi spam.

const ASAL_DIIZINKAN = ['https://vc.agung.my.id', 'http://localhost:4321', 'http://localhost:8787'];
const PILIHAN = new Set(['ya', 'belum']);
const MAKS_BODY = 2000;
const MAKS_KOMENTAR = 500;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

// Buang karakter kontrol, rapikan spasi, potong sesuai batas.
const bersihkan = (teks, maks) =>
  teks.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/\s+/g, ' ').trim().slice(0, maks);

async function terimaMasukan(request, env) {
  if (request.method !== 'POST') return json({ ok: false, pesan: 'Metode tidak diizinkan' }, 405);

  const asal = request.headers.get('Origin');
  if (!asal || !ASAL_DIIZINKAN.includes(asal)) return json({ ok: false, pesan: 'Asal permintaan tidak dikenal' }, 403);

  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) {
    return json({ ok: false, pesan: 'Format harus JSON' }, 415);
  }

  if (env.BATAS) {
    const ip = request.headers.get('CF-Connecting-IP') || 'tanpa-ip';
    const { success } = await env.BATAS.limit({ key: ip });
    if (!success) return json({ ok: false, pesan: 'Terlalu banyak kiriman. Coba lagi sebentar lagi.' }, 429);
  }

  const teks = await request.text();
  if (teks.length > MAKS_BODY) return json({ ok: false, pesan: 'Kiriman terlalu panjang' }, 413);

  let data;
  try {
    data = JSON.parse(teks);
  } catch {
    return json({ ok: false, pesan: 'JSON tidak valid' }, 400);
  }
  if (typeof data !== 'object' || data === null) return json({ ok: false, pesan: 'Data tidak valid' }, 400);

  const halaman = typeof data.halaman === 'string' ? data.halaman : '';
  if (!/^\/[a-z0-9\-/]{0,150}$/.test(halaman)) return json({ ok: false, pesan: 'Halaman tidak valid' }, 400);

  const pilihan = typeof data.pilihan === 'string' ? data.pilihan : '';
  if (!PILIHAN.has(pilihan)) return json({ ok: false, pesan: 'Pilihan tidak valid' }, 400);

  const komentar = typeof data.komentar === 'string' ? bersihkan(data.komentar, MAKS_KOMENTAR) : '';

  env.MASUKAN.writeDataPoint({
    indexes: [halaman.slice(0, 96)],
    blobs: [halaman, pilihan, komentar],
    doubles: [1],
  });

  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/masukan') return terimaMasukan(request, env);
    if (url.pathname.startsWith('/api/')) return json({ ok: false, pesan: 'Tidak ditemukan' }, 404);
    return env.ASSETS.fetch(request);
  },
};
