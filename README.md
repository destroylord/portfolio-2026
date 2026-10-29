# Portfolio (Next.js, ekspor statis)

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
```

## 3. SEO yang sudah disiapkan
- `<title>`, meta description, canonical, Open Graph, Twitter card (`app/layout.tsx`)
- Data terstruktur JSON-LD `Person` (`app/page.tsx`)
- `sitemap.xml` dan `robots.txt` otomatis (`app/sitemap.ts`, `app/robots.ts`)
- Font di-host sendiri lewat `next/font`, semua konten di-render ke HTML statis

## 4. Publikasikan
- **Vercel**: import repo di vercel.com, atau `npx vercel`.
- **Netlify / GitHub Pages**: upload isi folder `out/`.

Lalu daftarkan domain di Google Search Console dan kirim `sitemap.xml`.
