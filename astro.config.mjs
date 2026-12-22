// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://vc.agung.my.id',
  integrations: [
    starlight({
      title: 'Panduan Vibe Coding',
      description:
        'Panduan lengkap berbahasa Indonesia bagi vibecoder non-IT: memahami apa yang dibangun bersama AI, dari fondasi, keamanan, infrastruktur, hingga scaling.',
      defaultLocale: 'root',
      locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
      logo: { src: './src/assets/logo.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/agungmyid-git/vibecoding' },
      ],
      editLink: { baseUrl: 'https://github.com/agungmyid-git/vibecoding/edit/main/' },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css'],
      components: {
        SocialIcons: './src/components/SocialIcons.astro',
        Footer: './src/components/Footer.astro',
      },
      head: [
        { tag: 'meta', attrs: { property: 'og:locale', content: 'id_ID' } },
      ],
      sidebar: [
        { label: 'Mulai di Sini', items: [{ autogenerate: { directory: 'mulai' } }] },
        { label: '1. Fondasi', items: [{ autogenerate: { directory: 'fondasi' } }] },
        { label: '2. Bekerja dengan AI', items: [{ autogenerate: { directory: 'ai' } }] },
        { label: '3. Merencanakan Produk', items: [{ autogenerate: { directory: 'perencanaan' } }] },
        { label: '4. Keamanan', items: [{ autogenerate: { directory: 'keamanan' } }] },
        { label: '5. Data & Database', items: [{ autogenerate: { directory: 'database' } }] },
        { label: '6. Kualitas & Pengujian', items: [{ autogenerate: { directory: 'kualitas' } }] },
        { label: '7. Infrastruktur & Deploy', items: [{ autogenerate: { directory: 'infrastruktur' } }] },
        { label: '8. Operasional & Troubleshooting', items: [{ autogenerate: { directory: 'operasional' } }] },
        { label: '9. Performa & Scaling', items: [{ autogenerate: { directory: 'scaling' } }] },
        { label: '10. Pemeliharaan', items: [{ autogenerate: { directory: 'pemeliharaan' } }] },
        { label: '11. Topik Lanjutan', items: [{ autogenerate: { directory: 'lanjutan' } }] },
        { label: 'Referensi', items: [{ autogenerate: { directory: 'referensi' } }] },
        { label: 'Proyek Praktik: Katalog Warung', items: [{ autogenerate: { directory: 'praktik' } }] },
      ],
    }),
  ],
});
