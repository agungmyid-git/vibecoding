# [Nama proyekmu]

Proyek ini dimulai dari template [Panduan Vibe Coding](https://vc.agung.my.id).

## Isi template

| File | Fungsinya |
|---|---|
| `AGENTS.md` | Aturan kerja untuk AI (Codex, Gemini CLI, Copilot, Windsurf, dan banyak alat lain) |
| `CLAUDE.md` | Isi sama dengan AGENTS.md, untuk Claude Code |
| `.cursor/rules/vibecoder.mdc` | Isi sama, untuk Cursor |
| `.github/copilot-instructions.md` | Arahan untuk GitHub Copilot agar membaca AGENTS.md |
| `PROMPT-PEMBUKA.md` | Pesan pertama untuk AI saat memulai |
| `docs/rencana.md` | Rencana produk yang diisi bersama AI |
| `docs/keputusan.md` | Catatan keputusan penting beserta alasannya |
| `.env.example` | Contoh daftar environment variable, tanpa nilai rahasia |
| `.gitignore` | Daftar file yang tidak boleh masuk Git, termasuk `.env` |

## Cara memakai

1. Ganti nama folder ini sesuai proyekmu.
2. Hapus file aturan untuk alat yang tidak kamu pakai (boleh juga dibiarkan).
3. Isi bagian **Tentang proyek ini** di `AGENTS.md`. Kalau memakai Claude Code atau Cursor, salin isi yang sama ke `CLAUDE.md` atau `.cursor/rules/vibecoder.mdc`.
4. Buka folder ini dengan asisten AI-mu, lalu kirim isi `PROMPT-PEMBUKA.md`.
5. Simpan ke Git: minta AI membuat repository Git dan commit pertama, lalu hubungkan ke GitHub.

Langkah lengkapnya, dengan contoh proyek dari nol sampai online, ada di
[Proyek praktik: katalog warung](https://vc.agung.my.id/praktik/).

## Menjalankan proyek

Bagian ini diisi setelah proyek punya kode. Minta AI:
"Perbarui README bagian Menjalankan proyek dengan langkah dari nol untuk orang baru."
