/*
  Semua isi portfolio ada di file ini. Ganti setiap teks di dalam [ ... ] dengan data asli.
  Teks bertanda [ ... ] otomatis tampil bergaris putus-putus sebagai placeholder.
  Setelah semua terisi, ubah `draft` menjadi false untuk menghapus catatan draf.
*/

export type Project = {
  /** Bagian URL halaman detail: /proyek/<slug>/ (huruf kecil, pakai tanda hubung). */
  slug: string;
  name: string;
  /** Ringkasan pendek untuk kartu di beranda. */
  summary: string;
  /** Ringkasan untuk pembuka halaman detail dan meta description. */
  lead: string;
  tech: string[];
  meta: { label: string; value: string }[];
  demoUrl?: string;
  sourceUrl?: string;
  /** Cerita proyek. Setiap bagian berisi satu atau beberapa paragraf. */
  story: {
    problem: string[];
    built: string[];
    role: string[];
    challenge: string[];
    result: string[];
  };
  /** Stack beserta alasannya. */
  stack: { name: string; why: string }[];
};

export type Job = {
  role: string;
  place: string;
  period: string;
  summary?: string;
};

// Template cerita untuk setiap proyek. Ganti per proyek dengan cerita aslinya.
function storyTemplate(): Pick<Project, "lead" | "meta" | "story" | "stack"> {
  return {
    lead: "[Dua kalimat ringkasan: apa ini, untuk siapa, dan hasil utamanya.]",
    meta: [
      { label: "Tahun", value: "[Tahun]" },
      { label: "Peran", value: "[mis. Full-stack, solo]" },
      { label: "Tim", value: "[mis. 3 orang]" },
      { label: "Status", value: "[mis. dipakai di produksi]" },
    ],
    story: {
      problem: [
        "[Ceritakan kondisi sebelum proyek ini ada. Siapa yang kesulitan, apa yang mereka lakukan selama ini, dan kenapa itu jadi masalah.]",
      ],
      built: [
        "[Jelaskan solusinya dengan bahasa sederhana: fitur utama dan alur yang dipakai pengguna.]",
        "[Satu keputusan teknis yang paling penting dan alasannya, mis. kenapa memilih mode offline atau arsitektur tertentu.]",
      ],
      role: ["[Bagian mana yang kamu kerjakan sendiri, dengan siapa kamu bekerja, dan tanggung jawabmu.]"],
      challenge: ["[Satu masalah sulit yang kamu temui saat membangun, dan bagaimana kamu menyelesaikannya.]"],
      result: [
        "[Apa yang berubah setelah proyek ini dipakai. Pakai angka hanya jika memang ada datanya.]",
        "[Apa yang kamu pelajari, atau apa yang akan kamu lakukan berbeda kalau mengulang.]",
      ],
    },
    stack: [
      { name: "[Teknologi 1]", why: "[Dipakai untuk apa, dan kenapa dipilih.]" },
      { name: "[Teknologi 2]", why: "[Dipakai untuk apa, dan kenapa dipilih.]" },
      { name: "[Teknologi 3]", why: "[Dipakai untuk apa, dan kenapa dipilih.]" },
    ],
  };
}

export const content = {
  draft: true,

  // TODO: ganti dengan domain asli. Dipakai untuk canonical URL, sitemap, dan Open Graph.
  siteUrl: "https://namakamu.dev",

  name: "[Nama Kamu]",
  handle: "[nama-kamu]",
  role: "Full-Stack Developer",
  tagline: "[Satu kalimat: apa yang kamu bangun dan untuk siapa.]",
  description:
    "[Satu kalimat tentang kamu: peran, keahlian utama, dan kota. Maksimal 155 karakter.]",

  about: [
    "[Paragraf 1: latar belakangmu, sejak kapan menekuni pemrograman, dan jenis masalah yang paling kamu suka selesaikan.]",
    "[Paragraf 2: cara kamu bekerja atau hal di luar pekerjaan yang relevan, misalnya open source, menulis, atau komunitas.]",
  ],
  facts: [
    { label: "Lokasi", value: "[Kota], Indonesia" },
    { label: "Fokus", value: "[mis. aplikasi web, API]" },
    { label: "Status", value: "[mis. terbuka untuk proyek freelance]" },
  ],
  city: "[Kota]",

  stack: [
    { label: "Bahasa", value: "[TypeScript, Go, Python, ...]" },
    { label: "Frontend", value: "[React, Next.js, ...]" },
    { label: "Backend", value: "[Node.js, FastAPI, ...]" },
    { label: "Database", value: "[PostgreSQL, Redis, ...]" },
    { label: "Tools", value: "[Docker, GitHub Actions, ...]" },
  ],

  // Proyek pertama tampil paling besar: taruh karya terbaikmu di urutan pertama.
  projects: [
    {
      slug: "proyek-1",
      name: "[Proyek terbaikmu]",
      summary: "[Dua kalimat: masalah apa yang diselesaikan, untuk siapa, dan peranmu di proyek ini.]",
      tech: ["[Teknologi 1]", "[Teknologi 2]", "[Teknologi 3]"],
      ...storyTemplate(),
    },
    { slug: "proyek-2", name: "[Proyek kedua]", summary: "[Satu kalimat deskripsi.]", tech: ["[Teknologi]"], ...storyTemplate() },
    { slug: "proyek-3", name: "[Proyek ketiga]", summary: "[Satu kalimat deskripsi.]", tech: ["[Teknologi]"], ...storyTemplate() },
    { slug: "proyek-4", name: "[Proyek keempat]", summary: "[Satu kalimat deskripsi.]", tech: ["[Teknologi]"], ...storyTemplate() },
  ] satisfies Project[] as Project[],

  // Urutkan dari yang terbaru.
  experience: [
    {
      role: "[Posisi]",
      place: "[Perusahaan]",
      period: "[Tahun] sampai sekarang",
      summary:
        "[Satu kalimat tentang tanggung jawab atau hasil kerjamu. Pakai angka hanya jika memang ada datanya.]",
    },
    {
      role: "[Posisi]",
      place: "[Perusahaan]",
      period: "[Tahun] sampai [Tahun]",
      summary: "[Satu kalimat tentang tanggung jawab atau hasil kerjamu.]",
    },
    { role: "[Jurusan]", place: "[Kampus]", period: "[Tahun] sampai [Tahun]" },
  ] satisfies Job[] as Job[],

  // CV yang bisa diunduh. Ganti public/cv.pdf dengan CV asli kamu, atau kosongkan ("") untuk menyembunyikan tombolnya.
  cvUrl: "/cv.pdf",
  cvFileName: "CV-Nama-Kamu.pdf",

  // Isi `href` agar baris kontak menjadi link, mis. "mailto:kamu@domain.dev".
  contact: [
    { label: "email", value: "[email kamu]", href: "" },
    { label: "github", value: "github.com/[username]", href: "" },
    { label: "linkedin", value: "linkedin.com/in/[username]", href: "" },
  ],
};
