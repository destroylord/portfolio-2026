# Portfolio (Next.js, ekspor statis → Cloudflare)

## 1. Isi data asli
Semua isi ada di **`content.ts`**, termasuk cerita tiap proyek (`projects[].story` dan `projects[].stack`).
Setiap proyek otomatis mendapat halaman `/proyek/<slug>/` dan masuk ke sitemap. Ganti setiap teks `[ ... ]`, isi `siteUrl` dengan domainmu,
tambahkan `demoUrl` / `sourceUrl` di proyek dan `href` di kontak, lalu set `draft: false`.
Ganti `public/cv.pdf` dengan CV asli kamu (atau kosongkan `cvUrl` untuk menyembunyikan tombol CV).

## 2. Jalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
npm run preview  # build + sajikan out/ lewat runtime Workers lokal (wrangler dev)
```

## 3. SEO yang sudah disiapkan
- `<title>`, meta description, canonical, Open Graph, Twitter card (`app/layout.tsx`)
- Data terstruktur JSON-LD `Person` (`app/page.tsx`)
- `sitemap.xml` dan `robots.txt` otomatis (`app/sitemap.ts`, `app/robots.ts`)
- Font di-host sendiri lewat `next/font`, semua konten di-render ke HTML statis

## 4. Publikasikan
Situs ini ekspor statis murni (`output: "export"`), tanpa adapter.

- **Cloudflare Workers (Static Assets)**: konfigurasi ada di `wrangler.jsonc` (`assets.directory = ./out`, tanpa `main`).
  - Dari lokal: `npx wrangler login`, lalu `npm run deploy`.
  - Workers Builds (Git integration): Build command `npm run build`, Deploy command `npx wrangler deploy`.
- **Cloudflare Pages**: Build command `npm run build`, Build output directory `out`.

Lalu daftarkan domain di Google Search Console dan kirim `sitemap.xml`.
