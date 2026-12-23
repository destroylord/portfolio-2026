/*
  Semua isi portfolio ada di file ini.
  Teks di dalam [ ... ] otomatis tampil bergaris putus-putus sebagai placeholder.
  Format ringan: **tebal** untuk poin penting, *miring* untuk istilah atau nada,
  ==sorot== untuk angka dan hasil kunci, `kode` untuk nama teknis. Jangan berlebihan:
  satu sampai dua penekanan per paragraf sudah cukup.
  Selama `draft` bernilai true, situs menampilkan catatan draf.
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

export const content = {
  draft: false,

  // Dipakai untuk canonical URL, sitemap, dan Open Graph.
  siteUrl: "https://www.dafrinmaulana.web.id",

  name: "Fahmi Dafrin Maulana",
  handle: "dafrinmaulana",
  role: "Backend Developer",
  tagline:
    "Saya merancang **backend Laravel yang siap tumbuh**, dari sistem gym multi-cabang sampai absensi otomatis lewat *face recognition* di gerbang masuk.",
  description:
    "Fahmi Dafrin Maulana, Backend Developer Laravel dari Bondowoso. 3+ tahun membangun REST API, sistem multi-cabang, dan integrasi perangkat yang siap tumbuh.",

  about: [
    "Saya backend developer dari Bondowoso, Jawa Timur, dengan pengalaman **lebih dari 3 tahun di ekosistem Laravel**. Saya mulai pada 2019 dengan Laravel dan CodeIgniter 3, dan sekarang lebih banyak mengerjakan **aplikasi operasional bisnis**: manajemen gym, tracking kendaraan, dan konfigurasi tarif parkir.",
    "Fokus saya ada di **arsitektur dan skalabilitas aplikasi**. Saya memisahkan business logic dengan rapi, merancang database yang *tahan terhadap aturan bisnis yang berubah*, dan menjalankan semuanya di Docker supaya **development dan production berperilaku sama**. Proyek terakhir saya adalah **rebuild Gym Management System** yang melayani banyak cabang dalam satu sistem dan terhubung langsung ke perangkat absensi.",
    "Saya lulusan Sarjana Terapan Ilmu Komputer Politeknik Negeri Jember dan pernah menjadi **finalis hackathon nasional** di Politeknik Negeri Malang dari ==1500+ peserta==. Saat ini saya **terbuka untuk proyek freelance maupun posisi full-time**.",
  ],
  facts: [
    { label: "Lokasi", value: "Bondowoso, Jawa Timur" },
    { label: "Fokus", value: "Arsitektur dan skalabilitas aplikasi" },
    { label: "Pengalaman", value: "3+ tahun, Laravel" },
    { label: "Status", value: "Terbuka untuk proyek dan kerja" },
  ],
  city: "Bondowoso",

  stack: [
    { label: "Bahasa", value: "PHP, JavaScript, SQL" },
    { label: "Backend", value: "Laravel, CodeIgniter, Inertia.js, REST API, Authentication & Authorization" },
    { label: "Frontend", value: "React.js, Vue.js, HTML, CSS, Tailwind CSS, Bootstrap" },
    { label: "Database", value: "MySQL, MariaDB, PostgreSQL" },
    { label: "Storage", value: "MinIO, RustFS (S3 compatible storage)," },
    { label: "DevOps", value: "Docker, Jenkins, GitHub Actions, CI/CD, Linux" },
    { label: "Version control", value: "Git, GitHub, GitLab" },
    { label: "Testing", value: "Laravel Dusk (E2E), k6 (stress test)" },
    { label: "Integrasi", value: "Payment gateway, face recognition device, attendance gate, API pihak ketiga" },
    { label: "Lainnya", value: "Clean architecture, multi-branch system, SEO analytics" },
  ],

  // Jumlah proyek yang tampil di beranda. Kalau proyek lebih banyak dari ini,
  // muncul tombol "Lihat semua proyek" yang menuju halaman /proyek/.
  homeProjectLimit: 5,

  // Proyek pertama tampil paling besar. Urutkan dari yang paling ingin ditonjolkan.
  projects: [
    {
      slug: "gym-management-system",
      name: "Gym Management System (Rebuild)",
      summary:
        "Rebuild sistem gym agar membership, kelas, reservasi ruangan, dan pembayaran untuk banyak cabang berjalan dari satu aplikasi. Kehadiran member **tercatat otomatis** lewat *face recognition device* dan *attendance gate*.",
      lead:
        "Rebuild Gym Management System yang menyatukan membership, kelas, pembayaran, dan absensi **banyak cabang dalam satu sistem**. Saya mengerjakan backend-nya, termasuk integrasi face recognition device dan attendance gate.",
      tech: ["Laravel", "Inertia.js", "React.js", "MySQL", "MinIO", "Docker"],
      meta: [
        { label: "Konteks", value: "Proyek freelance" },
        { label: "Peran", value: "Backend developer" },
        { label: "Tim", value: "Tim kecil" },
        { label: "Fokus", value: "Multi-cabang, integrasi perangkat" },
      ],
      story: {
        problem: [
          "Aplikasi gym versi lama **sulit dirawat dan sulit ditambah fitur baru**. Sementara itu kebutuhan operasionalnya terus bertambah: lebih dari satu cabang, pembayaran membership dan kelas, serta pencatatan kehadiran member dan staf.",
        ],
        built: [
          "Saya membangun ulang sistemnya dengan Laravel, Inertia.js, dan React. Modulnya mencakup Membership Management, Class Management, Room Reservation, Attendance Tracking, dan Shift Attendance untuk staf, semuanya dikelola terpusat.",
          "Keputusan teknis terpenting adalah **Multi-Branch Management**. Semua cabang dikelola dari satu sistem dan satu basis kode, sehingga ==fitur baru langsung tersedia di setiap cabang==. File aplikasi disimpan terpusat di MinIO (S3 compatible), dan seluruh environment berjalan di Docker.",
        ],
        role: [
          "Saya bekerja sebagai backend developer freelance dalam tim kecil. Tanggung jawab saya meliputi struktur backend, REST API, payment integration, integrasi perangkat absensi, serta refactoring aplikasi.",
        ],
        challenge: [
          "Bagian yang paling menuntut adalah **menghubungkan aplikasi web dengan perangkat fisik**. Data dari face recognition device dan attendance gate harus masuk ke sistem secara otomatis dan *tercatat sebagai kehadiran member yang tepat*.",
        ],
        result: [
          "Operasional gym, mulai dari membership, kelas, reservasi ruangan, pembayaran, sampai absensi member dan staf, sekarang berjalan dari ==satu sistem terpusat untuk semua cabang==.",
          "Struktur aplikasi saya refactor dan optimasi supaya lebih stabil dan **modul baru bisa ditambahkan tanpa membongkar modul yang sudah ada**.",
        ],
      },
      stack: [
        { name: "Laravel + Inertia.js", why: "Backend dan routing dalam satu basis kode, tanpa perlu memelihara API terpisah untuk halaman admin." },
        { name: "React.js", why: "Antarmuka untuk dashboard dan modul operasional gym." },
        { name: "MySQL", why: "Menyimpan data member, kelas, transaksi, dan kehadiran untuk semua cabang." },
        { name: "MinIO (S3 compatible)", why: "Penyimpanan file terpusat yang bisa dipindah ke layanan S3 lain tanpa mengubah kode." },
        { name: "Docker", why: "Environment development dan production yang konsisten." },
      ],
    },
    {
      slug: "e-ticketing",
      name: "E-Ticketing",
      summary:
        "Sistem tiket online dari login sampai tiket di tangan: masuk dengan **akun Google**, bayar lewat **QRIS (QRISLY)**, lalu e-ticket **terkirim otomatis ke email** pembeli.",
      lead:
        "Aplikasi e-ticketing yang menangani seluruh alur pembelian tiket secara online. Saya membangun backend-nya, termasuk login dengan Google OAuth 2.0, pembayaran QRIS lewat QRISLY, dan pengiriman e-ticket melalui SMTP Google.",
      tech: ["CodeIgniter 3", "MySQL", "QRISLY (QRIS)", "Google OAuth 2.0", "Google SMTP", "Docker"],
      meta: [
        { label: "Peran", value: "Backend developer" },
        { label: "Tipe", value: "Aplikasi web" },
        { label: "Fokus", value: "Pembayaran QRIS, autentikasi, email" },
      ],
      story: {
        problem: [
          "Penjualan tiket yang dicatat manual membuat panitia harus **mengecek bukti transfer satu per satu**, lalu mengirim tiket secara manual. Prosesnya lambat dan rawan salah, apalagi saat pembeli sedang ramai.",
        ],
        built: [
          "Aplikasi e-ticketing dengan alur yang berjalan sendiri: pembeli **login dengan akun Google**, memilih tiket, lalu membayar dengan memindai QRIS. Begitu pembayaran terkonfirmasi, tiket langsung diterbitkan.",
          "Setiap tiket dikirim ke email pembeli lewat SMTP Google, sehingga pembeli *tidak perlu membuat akun baru atau menunggu konfirmasi manual* dari panitia.",
        ],
        role: [
          "Saya mengerjakan sisi backend: integrasi **Google OAuth 2.0** untuk login, integrasi pembayaran QRIS dengan **QRISLY**, penerbitan e-ticket, dan pengiriman email melalui **SMTP Google**.",
        ],
        challenge: [
          "Bagian paling krusial ada di pembayaran. Status transaksi dari QRISLY harus diverifikasi dulu sebelum tiket diterbitkan, dan notifikasi yang sama **tidak boleh menerbitkan tiket dua kali**.",
        ],
        result: [
          "Alur pembelian berjalan ==dari login sampai tiket terkirim tanpa campur tangan panitia==. Pembeli cukup memakai akun Google dan aplikasi pembayaran yang mendukung QRIS.",
        ],
      },
      stack: [
        { name: "CodeIgniter 3", why: "Backend, alur transaksi, dan penerbitan tiket." },
        { name: "MySQL", why: "Menyimpan data event, tiket, dan transaksi." },
        { name: "QRISLY (QRIS)", why: "Pembayaran QRIS yang bisa dibayar dari hampir semua e-wallet dan mobile banking." },
        { name: "Google OAuth 2.0", why: "Login cepat dengan akun Google, tanpa perlu membuat dan mengingat password baru." },
        { name: "Google SMTP", why: "Mengirim e-ticket dan konfirmasi pembayaran ke email pembeli." },
        { name: "Docker", why: "Environment development dan production yang konsisten." },
      ],
    },
    {
      slug: "vehicle-tracking-system",
      name: "Vehicle Tracking System",
      summary:
        "Aplikasi web untuk memantau dan mengelola data kendaraan secara real-time, lengkap dengan dashboard monitoring dan hak akses berdasarkan peran.",
      lead:
        "Aplikasi tracking kendaraan berbasis web untuk memantau data kendaraan secara real-time. Saya membangun REST API, autentikasi berbasis peran, dan integrasi dengan API eksternal.",
      tech: ["Laravel", "Inertia.js", "React.js", "MariaDB", "REST API", "Docker"],
      meta: [
        { label: "Peran", value: "Backend developer" },
        { label: "Tipe", value: "Aplikasi web" },
        { label: "Fokus", value: "REST API, monitoring real-time" },
      ],
      story: {
        problem: [
          "Pengelola perlu **memantau data kendaraan secara real-time dari satu dashboard** dan bertukar data dengan sistem lain. Setiap pengguna juga butuh hak akses yang berbeda sesuai perannya.",
        ],
        built: [
          "Aplikasi web dengan dashboard monitoring untuk melihat dan mengelola data kendaraan secara real-time.",
          "Di belakangnya ada RESTful API yang menjadi pintu masuk data kendaraan, baik untuk dashboard maupun untuk pertukaran data dengan sistem eksternal.",
        ],
        role: [
          "Saya mengerjakan sisi backend: merancang REST API, menerapkan Authentication & Authorization berbasis peran, mengintegrasikan API eksternal, dan menyiapkan Docker untuk development dan deployment.",
        ],
        challenge: [
          "Tantangannya ada di **pertukaran data antar sistem**. Data dari API eksternal harus diolah ke bentuk yang sama dengan data internal supaya dashboard menampilkan informasi yang konsisten.",
        ],
        result: [
          "Data kendaraan ==bisa dipantau dari satu dashboard==, dengan **akses yang dibatasi sesuai peran pengguna**.",
          "Dengan Docker, environment development dan deployment tetap konsisten.",
        ],
      },
      stack: [
        { name: "Laravel + Inertia.js", why: "Backend, REST API, dan halaman dashboard dalam satu aplikasi." },
        { name: "React.js", why: "Antarmuka dashboard monitoring." },
        { name: "MariaDB", why: "Menyimpan data kendaraan dan pengguna." },
        { name: "Docker", why: "Environment development dan deployment yang konsisten." },
      ],
    },
    {
      slug: "parking-configuration-system",
      name: "Parking Configuration System",
      summary:
        "Sistem untuk mengatur tarif dan aturan parkir secara fleksibel, dirancang supaya mudah mengikuti perubahan kebutuhan bisnis.",
      lead:
        "Sistem konfigurasi parkir untuk mengelola tarif, aturan parkir, dan kebutuhan operasional. Saya merancang struktur database, business logic, dan backend API-nya.",
      tech: ["Laravel", "Inertia.js", "Vue.js", "MySQL", "REST API", "Docker"],
      meta: [
        { label: "Peran", value: "Backend developer" },
        { label: "Tipe", value: "Aplikasi web" },
        { label: "Fokus", value: "Desain database, business logic" },
      ],
      story: {
        problem: [
          "Tarif dan aturan parkir punya banyak variasi dan sering berubah. Kalau aturan itu ditulis langsung di kode, *setiap perubahan bisnis berarti perubahan kode*.",
        ],
        built: [
          "Sistem konfigurasi untuk mengelola tarif, aturan parkir, dan data operasional dari satu tempat.",
          "Struktur database dan business logic saya rancang supaya berbagai skenario tarif **bisa diatur lewat konfigurasi**, bukan lewat kode.",
        ],
        role: [
          "Saya mendesain struktur database dan business logic, lalu membangun backend API untuk pengelolaan data konfigurasi dan operasional parkir.",
        ],
        challenge: [
          "Tantangan utamanya adalah membuat model data yang **cukup fleksibel** untuk menampung berbagai skenario tarif *tanpa menjadi rumit untuk dirawat*.",
        ],
        result: [
          "Sistem dirancang supaya **mudah dikembangkan saat kebutuhan bisnis berubah**.",
        ],
      },
      stack: [
        { name: "Laravel + Inertia.js", why: "Backend API dan halaman konfigurasi dalam satu aplikasi." },
        { name: "Vue.js", why: "Antarmuka pengelolaan tarif dan aturan parkir." },
        { name: "MySQL", why: "Menyimpan konfigurasi tarif dan data operasional." },
        { name: "Docker", why: "Environment development dan deployment yang konsisten." },
      ],
    },
    {
      slug: "sistem-monitoring-magang",
      name: "Sistem Monitoring Magang",
      summary:
        "Aplikasi web untuk **memantau kegiatan peserta magang dari satu tempat**: aktivitas harian, kehadiran, dan perkembangan setiap peserta.",
      lead:
        "Sistem monitoring magang berbasis web yang membantu pembimbing memantau kegiatan peserta magang. Saya membangunnya dengan Laravel dan Inertia.js.",
      tech: ["Laravel", "Inertia.js"],
      meta: [
        { label: "Peran", value: "Developer" },
        { label: "Tipe", value: "Aplikasi web" },
        { label: "Fokus", value: "Monitoring kegiatan magang" },
      ],
      story: {
        problem: [
          "Kegiatan peserta magang sering dicatat terpisah, misalnya di kertas, chat, atau spreadsheet. Pembimbing jadi **sulit melihat perkembangan setiap peserta** tanpa harus menanyakannya satu per satu.",
        ],
        built: [
          "Aplikasi web tempat peserta mencatat kegiatan magangnya, dan pembimbing bisa *memantau semuanya dari satu dashboard*.",
        ],
        role: [
          "Saya membangun aplikasi ini dengan **Laravel** di sisi backend dan **Inertia.js** untuk halaman-halamannya, sehingga backend dan antarmuka berada dalam satu basis kode.",
        ],
        challenge: [
          "Aplikasi dipakai oleh pengguna dengan peran berbeda. Setiap peran harus **hanya melihat dan mengubah data yang menjadi haknya**.",
        ],
        result: [
          "Kegiatan magang ==tercatat di satu tempat==, dan pembimbing bisa memantau perkembangan peserta tanpa merekap data secara manual.",
        ],
      },
      stack: [
        { name: "Laravel", why: "Backend, autentikasi, dan pengelolaan data magang." },
        { name: "Inertia.js", why: "Halaman aplikasi dalam satu basis kode dengan backend, tanpa API terpisah." },
      ],
    },
    {
      slug: "klasifikasi-sel-darah-merah",
      name: "Klasifikasi Sel Darah Merah",
      summary:
        "Program Python untuk **mengklasifikasikan sel darah merah dari citra**, sebagai alat bantu analisis yang biasanya dilakukan secara manual di bawah mikroskop.",
      lead:
        "Proyek klasifikasi sel darah merah berbasis citra menggunakan Python. Program ini mengolah gambar sel darah, lalu menentukan kelas setiap sel secara otomatis.",
      tech: ["Python"],
      meta: [
        { label: "Tipe", value: "Pengolahan citra, klasifikasi" },
        { label: "Bahasa", value: "Python" },
      ],
      story: {
        problem: [
          "Mengamati dan mengelompokkan sel darah merah secara manual **butuh waktu dan ketelitian tinggi**, dan hasilnya bisa berbeda antar pengamat.",
        ],
        built: [
          "Program Python yang menerima citra sel darah merah, mengolahnya, lalu *mengklasifikasikan setiap sel* ke dalam kelasnya.",
        ],
        role: [
          "Saya mengerjakan program klasifikasinya dengan **Python**, mulai dari pengolahan citra sampai proses klasifikasi.",
        ],
        challenge: [
          "Kualitas citra mikroskop tidak selalu seragam, misalnya dari sisi pencahayaan dan posisi sel. Citra perlu **diolah terlebih dahulu** supaya klasifikasinya konsisten.",
        ],
        result: [
          "Program dapat ==mengklasifikasikan sel darah merah secara otomatis== dari citra, sebagai alat bantu analisis yang sebelumnya dilakukan manual.",
        ],
      },
      stack: [{ name: "Python", why: "Ekosistem pengolahan citra dan machine learning yang lengkap." }],
    },
    {
      slug: "sumbangin-aja",
      name: "Sumbangin Aja",
      summary:
        "Platform Android untuk berbagi makanan. **Finalis hackathon** Politeknik Negeri Malang 2021 dari ==1500+ peserta== se-Indonesia.",
      lead:
        "Sumbangin Aja adalah platform berbagi makanan berbasis Android. Aplikasi ini terpilih sebagai finalis hackathon Politeknik Negeri Malang 2021 dari 1500+ peserta se-Indonesia.",
      tech: ["Android"],
      meta: [
        { label: "Tahun", value: "2021" },
        { label: "Ajang", value: "Hackathon Politeknik Negeri Malang" },
        { label: "Hasil", value: "Finalis dari 1500+ peserta" },
        { label: "Platform", value: "Android" },
      ],
      story: {
        problem: [
          "Makanan yang masih layak sering terbuang, *padahal ada orang di sekitar yang membutuhkannya*.",
        ],
        built: [
          "Sumbangin Aja mempertemukan orang yang punya makanan berlebih dengan orang yang membutuhkannya lewat aplikasi Android.",
        ],
        role: [
          "Saya ikut mengembangkan aplikasi ini untuk kompetisi hackathon tingkat nasional di Politeknik Negeri Malang.",
        ],
        challenge: [
          "Aplikasi harus dibangun dan dipresentasikan dalam waktu kompetisi yang terbatas.",
        ],
        result: [
          "Terpilih sebagai **finalis dari ==1500+ peserta== se-Indonesia** pada Agustus 2021.",
        ],
      },
      stack: [{ name: "Android", why: "Platform mobile agar aplikasi mudah dipakai langsung dari ponsel." }],
    },
  ] satisfies Project[] as Project[],

  // Urutkan dari yang terbaru.
  experience: [
    {
      role: "Freelance Backend / Web Developer",
      place: "Self-employed, Bondowoso",
      period: "Agu 2024 sampai sekarang",
      summary:
        "Membangun backend Laravel untuk beberapa aplikasi bisnis: REST API, autentikasi, integrasi API pihak ketiga, dan deployment dengan Docker. Termasuk **rebuild Gym Management System multi-cabang** dengan integrasi face recognition.",
    },
    {
      role: "Backend Developer (Magang)",
      place: "PT Kreasi Cyber Indonesia, Bondowoso",
      period: "Sep 2023 sampai Des 2023",
      summary:
        "Membangun **3 aplikasi Laravel** dari awal sampai deployment. Penerapan clean architecture ==menurunkan bug hingga 20%==, dan containerization dengan Docker ==meningkatkan efisiensi deployment hingga 30%==.",
    },
    {
      role: "Sarjana Terapan Ilmu Komputer",
      place: "Politeknik Negeri Jember",
      period: "2020 sampai 2024",
      summary: "Finalis hackathon nasional Politeknik Negeri Malang (2021) dan pemegang HKI untuk Website Polijepay (2023).",
    },
    {
      role: "Web Developer",
      place: "CV. SyammerTech, Gresik",
      period: "Okt 2019 sampai Okt 2020",
      summary:
        "Mengembangkan dan merawat **lebih dari 5 aplikasi web** dengan Laravel dan CodeIgniter 3, termasuk desain dan pengelolaan database MySQL.",
    },
  ] satisfies Job[] as Job[],

  // CV yang bisa diunduh. Kosongkan ("") untuk menyembunyikan tombolnya.
  cvUrl: "/cv.pdf",
  cvFileName: "CV-Fahmi-Dafrin-Maulana.pdf",

  contact: [
    { label: "email", value: "fahmidafrinmaulana@gmail.com", href: "mailto:fahmidafrinmaulana@gmail.com" },
    { label: "whatsapp", value: "+62 858 5365 6272", href: "https://wa.me/6285853656272" },
    { label: "linkedin", value: "linkedin.com/in/fahmi-dafrin-maulana", href: "https://www.linkedin.com/in/fahmi-dafrin-maulana/" },
    { label: "github", value: "github.com/destroylord", href: "https://github.com/destroylord" },
  ],
};
