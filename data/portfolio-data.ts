export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  thumbnail: string;
  status: "LIVE" | "WIP" | "PUBLIC REPO";
  tags: string[];
  rotation: string;
  category: "web" | "mobile" | "expert";
  caseStudy: {
    masalah: string;
    peran: string;
    proses: string;
    tools: string;
    hasil: string;
    liveUrl?: string;
    repoUrl?: string;
  };
}

export interface SkillGroup {
  title: string;
  color: "primary" | "accentPink" | "accentBlue";
  items: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  summary: string;
  tags?: string[];
  type?: "work" | "education";
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  credentialId: string;
  credentialUrl?: string;
  badgeColor: "primary" | "accentPink" | "accentBlue";
  image: string;
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  detail: string;
  year: string;
  image: string;
}

export interface RecordItem {
  title: string;
  meta: string;
  note: string;
  url?: string;
}

export interface DownloadDocument {
  name: string;
  files: { lang: "id" | "en"; label: string; href: string }[];
}

export interface PortfolioData {
  meta: {
    owner: string;
    initials: string;
    role: string;
    tagline: string;
    language: string;
    style: string;
  };
  navbar: {
    logo: string;
    links: { label: string; href: string }[];
    downloadLabel: string;
  };
  hero: {
    headingLines: string[];
    disciplines: { label: string; color: "primary" | "accentPink" | "accentBlue" }[];
    typewriterSequence: (string | number)[];
    cta: { text: string; href: string; variant: "primary" | "outline" }[];
    photo: {
      src: string;
      alt: string;
      label: string;
      circularText: string;
      stickerText: string;
      badgeText: string;
    };
  };
  marquee1: string[];
  about: {
    heading: { label: string; text: string };
    photo: {
      src: string;
      alt: string;
      quoteText: string;
    };
    badges: string[];
    paragraphs: string[];
    stats: { value: number; suffix: string; label: string; color: "primary" | "accentPink" | "accentBlue"; href?: string }[];
  };
  projects: {
    heading: { label: string; text: string };
    pageLabel: string;
    totalLabel: string;
    categoryLabels: {
      web: string;
      mobile: string;
      expert: string;
    };
    prevButton: string;
    nextButton: string;
    caseStudyButton: string;
    demoButton: string;
    codeButton: string;
    modal: {
      title: string;
      problem: string;
      role: string;
      process: string;
      tools: string;
      result: string;
      visitLive: string;
      viewGithub: string;
      close: string;
    };
    items: ProjectItem[];
  };
  marquee2: string[];
  skills: {
    heading: { label: string; text: string };
    groups: SkillGroup[];
  };
  experience: {
    heading: { label: string; text: string };
    workLabel?: string;
    educationLabel?: string;
    allLabel?: string;
    statusBadge?: string;
    statusTitle?: string;
    statusOrg?: string;
    statusSummary?: string;
    statusTags?: string[];
    items: TimelineItem[];
  };
  achievements: {
    heading: { label: string; text: string };
    description: string;
    viewButton: string;
    awards: AwardItem[];
    publicationsLabel: string;
    publications: RecordItem[];
    copyrightsLabel: string;
    copyrights: RecordItem[];
  };
  certificates: {
    heading: { label: string; text: string };
    description: string;
    verifyButton: string;
    previewButton: string;
    items: CertificateItem[];
  };
  downloads: {
    heading: { label: string; text: string };
    prompt: string;
    items: (DownloadDocument & {
      title: string;
      description: string;
      icon: "file-text" | "folder";
      color: "primary" | "accentPink";
      button: string;
    })[];
    note: string;
  };
  contact: {
    headingPart1: string;
    headingHighlight: string;
    headingPart2: string;
    email: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      nameRequired: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailRequired: string;
      emailInvalid: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageRequired: string;
      messageMin: string;
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successMessage: string;
      resetButton: string;
      draftNotice: string;
      mailtoFallback: string;
    };
    directLabel: string;
    copyButton: string;
    copiedButton: string;
    socials: { label: string; url: string }[];
  };
  footer: {
    left: string;
    center: string;
    right: string;
  };
}

// -------------------------------------------------------------
// BAHASA INDONESIA (ID)
// -------------------------------------------------------------
export const portfolioDataId: PortfolioData = {
  meta: {
    owner: "Muhammad Rifky Saputra Scania",
    initials: "RF.",
    role: "Software Engineer — Web, Mobile & Multi-Platform",
    tagline: "Merancang perangkat lunak Web, Mobile (Android), dan sistem Multi-Platform.",
    language: "id",
    style: "neo-brutalism",
  },

  navbar: {
    logo: "RF.",
    links: [
      { label: "Proyek", href: "#projects" },
      { label: "Tentang", href: "#about" },
      { label: "Skill", href: "#skills" },
      { label: "Pengalaman", href: "#experience" },
      { label: "Prestasi", href: "#achievements" },
      { label: "Kontak", href: "#contact" },
    ],
    downloadLabel: "DOWNLOAD",
  },

  hero: {
    headingLines: ["HALO, SAYA", "RIFKY", "SOFTWARE ENG."],
    disciplines: [
      { label: "WEB APPLICATIONS", color: "primary" },
      { label: "MOBILE (ANDROID)", color: "accentPink" },
      { label: "MULTI-PLATFORM", color: "accentBlue" },
    ],
    typewriterSequence: [
      "Software Engineer.",
      1800,
      "Membangun aplikasi Web performa tinggi.",
      1800,
      "Mengembangkan aplikasi Mobile Android dengan Flutter.",
      1800,
      "Merancang solusi Multi-Platform yang skalabel.",
      1800,
    ],
    cta: [
      { text: "LIHAT PROYEK", href: "#projects", variant: "primary" },
      { text: "HUBUNGI SAYA", href: "#contact", variant: "outline" },
    ],
    photo: {
      src: "/images/muhammad-rifky-saputra-scania.webp",
      alt: "Foto Muhammad Rifky Saputra Scania",
      label: "FIG. 01 — RIFKY",
      circularText: "• DESAIN • KODE • KARYA • INOVASI ",
      stickerText: "OPEN TO WORK",
      badgeText: "★ VERIFIED DEV ★",
    },
  },

  marquee1: [
    "SOFTWARE ENGINEER",
    "✱",
    "WEB APPLICATIONS",
    "✱",
    "MOBILE ANDROID",
    "✱",
    "FLUTTER & DART",
    "✱",
    "MULTI-PLATFORM",
    "✱",
    "NEXT.JS & REACT",
    "✱",
    "TAILWIND CSS",
    "✱",
    "CLEAN ARCHITECTURE",
    "✱",
  ],

  about: {
    heading: { label: "01 / TENTANG SAYA", text: "KODE & PERSPEKTIF." },
    photo: {
      src: "/images/muhammad-rifky-saputra-scania-developer.webp",
      alt: "Muhammad Rifky sedang bekerja di laptop",
      quoteText: 'I hate when people said "It works on my machine"',
    },
    badges: [
      "SOFTWARE ENGINEERING",
      "FLUTTER & ANDROID",
      "MULTI-PLATFORM",
    ],
    paragraphs: [
      "Halo! Saya Muhammad Rifky Saputra Scania, mahasiswa Teknik Informatika semester 7 di Universitas Muslim Indonesia dengan IPK 4,00. Saya membangun aplikasi web dan mobile dengan Next.js, TypeScript, Laravel, dan Flutter.",
      "Saya pernah magang sebagai backend developer dan kini memimpin Departemen Riset dan Teknologi UKM PERISAI UMI. Di luar pengembangan aplikasi, saya mendalami machine learning dan deep learning, termasuk riset deteksi malware untuk tugas akhir saya."
    ],
    stats: [
      {
        value: 30,
        suffix: "+",
        label: "Repositori GitHub",
        color: "primary",
        href: "https://github.com/Justrifkyy?tab=repositories"
      },
      {
        value: 4,
        suffix: ",00",
        label: "IPK Kuliah",
        color: "accentPink",
        href: "#experience"
      },
      {
        value: 2,
        suffix: "",
        label: "Publikasi Ilmiah",
        color: "accentBlue",
        href: "#achievements"
      }
    ],
  },

  projects: {
    heading: { label: "02 / KARYA", text: "PROYEK PILIHAN" },
    pageLabel: "BAGIAN",
    totalLabel: "TOTAL PROYEK",
    categoryLabels: {
      web: "01 / WEB DEVELOPMENT",
      mobile: "02 / MOBILE & MULTI-PLATFORM",
      expert: "03 / SISTEM PAKAR"
    },
    prevButton: "SEBELUMNYA",
    nextButton: "SELANJUTNYA",
    caseStudyButton: "STUDI KASUS",
    demoButton: "LIHAT DEMO",
    codeButton: "KODE SUMBER",
    modal: {
      title: "STUDI KASUS PROYEK",
      problem: "01 / MASALAH & TANTANGAN",
      role: "02 / PERAN REKAYASA",
      process: "03 / PROSES TEKNIS",
      tools: "04 / TOOLS & STACK",
      result: "05 / HASIL & DAMPAK",
      visitLive: "KUNJUNGI PROYEK LIVE",
      viewGithub: "GITHUB REPOSITORY",
      close: "TUTUP STUDI KASUS",
    },
    items: [
      {
        id: "perisai-umi",
        number: "01",
        title: "Sistem Informasi UKM PERISAI UMI",
        description: "Platform digital Pusat Pengembangan Riset Mahasiswa UMI: portal publik untuk profil, kegiatan, dan kompetisi, plus CMS internal untuk pengurus.",
        thumbnail: "/images/projects/perisai.webp",
        status: "LIVE",
        category: "web",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS",
          "Prisma",
          "Turso"
        ],
        rotation: "-1.2deg",
        caseStudy: {
          masalah: "Organisasi butuh satu kanal resmi yang kontennya bisa diperbarui pengurus sendiri setiap periode, tanpa menyentuh kode sumber.",
          peran: "Pengembang tunggal, dari rancangan sampai rilis.",
          proses: "Versi awal dibangun dengan Laravel dan tersedia di GitHub. Platform kemudian dibangun ulang dengan Next.js, Prisma, dan Turso, dengan portal publik dan CMS internal yang terpisah.",
          tools: "Next.js 16, React 19, TypeScript, Tailwind CSS, Prisma, Turso",
          hasil: "Aktif digunakan sebagai situs resmi di perisaiumi.web.id. Repo publik memuat versi awal berbasis Laravel.",
          liveUrl: "https://perisaiumi.web.id",
          repoUrl: "https://github.com/Justrifkyy/PerisaiUMI-Profile"
        }
      },
      {
        id: "sempat",
        number: "02",
        title: "SEMPAT — Monitoring Penjadwalan Kegiatan Mahasiswa",
        description: "Aplikasi web penjadwalan dan undangan kegiatan berbasis microservices, dengan notifikasi WhatsApp dan email lewat RabbitMQ.",
        thumbnail: "/images/projects/sempat.webp",
        status: "PUBLIC REPO",
        category: "web",
        tags: [
          "Next.js 15",
          "Node.js",
          "Express",
          "MySQL",
          "RabbitMQ",
          "Microservices"
        ],
        rotation: "1.2deg",
        caseStudy: {
          masalah: "Mengirim undangan dan pengingat ke banyak peserta sekaligus bisa membuat aplikasi lambat dan terbentur batas laju layanan pihak ketiga.",
          peran: "Mengerjakan seluruh kode aplikasi dalam tim riset kampus.",
          proses: "Memisahkan layanan auth, jadwal, kehadiran, dan notifikasi. Pengiriman didelegasikan ke antrean RabbitMQ, dipecah per kelompok, dan dibatasi dengan prefetch agar tetap di bawah rate limit.",
          tools: "Next.js 15, Node.js, Express, MySQL, RabbitMQ, WhatsApp Cloud API, JWT",
          hasil: "1.011 pesan WhatsApp terkirim 100% dalam uji terkontrol, sekitar 17 pesan per detik. Hak cipta tercatat di Kementerian Hukum (No. 001032575).",
          repoUrl: "https://github.com/Justrifkyy/event-scheduler-microservices"
        }
      },
      {
        id: "fashion-sale",
        number: "03",
        title: "Mandiri Global — Storefront Fashion",
        description: "Etalase e-commerce fashion satu toko bergaya neo-brutalist, lengkap dengan katalog dan antarmuka panel admin.",
        thumbnail: "/images/projects/fashion-sale.webp",
        status: "WIP",
        category: "web",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS"
        ],
        rotation: "-0.8deg",
        caseStudy: {
          masalah: "Toko fashion butuh etalase dengan identitas visual kuat dan katalog yang mudah dijelajahi, serta panel untuk mengelola produk dan pesanan.",
          peran: "Fullstack Developer.",
          proses: "Membangun halaman belanja dan antarmuka admin untuk produk, kategori, pesanan, dan konten, dengan logika perhitungan total pesanan yang terpisah dari UI.",
          tools: "Next.js 16, React 19, TypeScript, Tailwind CSS",
          hasil: "Demo storefront sudah online. Integrasi pembayaran Midtrans dan ongkir Biteship masih dalam rencana pengembangan.",
          liveUrl: "https://fashion-sale-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/fashionSale-System"
        }
      },
      {
        id: "manga-transactions",
        number: "04",
        title: "Sistem Transaksi Manga' Travel",
        description: "Aplikasi back-office untuk memantau mutasi saldo agen travel, mengimpor laporan Excel/CSV, dan mencetak struk.",
        thumbnail: "/images/projects/manga-transactions.webp",
        status: "PUBLIC REPO",
        category: "web",
        tags: [
          "Next.js 16",
          "TypeScript",
          "Prisma",
          "MySQL",
          "Zod",
          "Vitest"
        ],
        rotation: "1deg",
        caseStudy: {
          masalah: "Mutasi saldo, transaksi terkait satu pesanan, dan pencetakan struk perlu dikelola di satu tempat dengan perhitungan uang yang akurat.",
          peran: "Fullstack Developer.",
          proses: "Uang diproses sebagai BigInt agar bebas galat pembulatan. Transaksi bertanggal mundur memicu hitung ulang saldo secara atomik, dan impor memakai hash SHA-256 untuk mencegah data ganda.",
          tools: "Next.js 16, React 19, TypeScript, Tailwind CSS, Prisma, MySQL, Zod, Vitest",
          hasil: "Tersedia filter multi-kriteria, akses admin dan agen, audit log, serta cetak struk 58mm, 80mm, dan A4. Logika domain diuji dengan Vitest.",
          repoUrl: "https://github.com/Justrifkyy/mangaTravelInvoice-System"
        }
      },
      {
        id: "arjuna",
        number: "05",
        title: "ARJUNA — Skrining Sanitasi Transportasi",
        description: "Sistem mobile dan web untuk pemeriksaan sanitasi kapal dan pesawat di BBKK Makassar, Kementerian Kesehatan.",
        thumbnail: "/images/projects/arjuna.webp",
        status: "LIVE",
        category: "mobile",
        tags: [
          "Flutter",
          "Riverpod",
          "Next.js 16",
          "TypeScript",
          "Firebase",
          "Cloudflare R2"
        ],
        rotation: "-1.2deg",
        caseStudy: {
          masalah: "Pemeriksaan sanitasi kapal dan pesawat melibatkan deklarasi, bukti lapangan, verifikasi petugas, dan dokumen resmi yang perlu tersambung dalam satu alur.",
          peran: "Pengembang tunggal aplikasi mobile, portal web, dan API.",
          proses: "Checklist dinamis dibaca dari database sehingga formulir bisa berubah tanpa rilis ulang. Foto dilengkapi GPS, tanda tangan diverifikasi PIN, dan media privat diakses lewat presigned URL.",
          tools: "Flutter, Riverpod, Next.js 16, TypeScript, Firebase, Cloudflare R2",
          hasil: "Alur lengkap dari deklarasi sampai dokumen PDF, dengan akses 4 peran, template berversi, ekspor CSV/XLSX/PDF, dan log audit.",
          liveUrl: "https://bbkk-sanitation-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/BBKKSanitation-System"
        }
      },
      {
        id: "runway-finance",
        number: "06",
        title: "Runway Finance — Keuangan untuk Freelancer",
        description: "Aplikasi Android yang menjawab satu pertanyaan: berapa hari saya bisa bertahan dengan uang yang ada sekarang?",
        thumbnail: "/images/projects/runway-finance.webp",
        status: "PUBLIC REPO",
        category: "mobile",
        tags: [
          "Flutter",
          "Dart",
          "Android",
          "Riverpod",
          "Drift",
          "SQLite"
        ],
        rotation: "1.2deg",
        caseStudy: {
          masalah: "Pekerja berpendapatan tidak tetap sulit memakai aplikasi keuangan yang mengandalkan gaji bulanan.",
          peran: "Mobile Developer.",
          proses: "Logika bisnis ditulis dalam Dart murni yang terpisah dari UI. Saldo selalu diturunkan dari buku besar transaksi, dan data disimpan lokal dengan Drift (SQLite).",
          tools: "Flutter, Dart, Riverpod, Drift, SQLite, Google Drive API",
          hasil: "Fitur hitung runway, amplop anggaran, bantalan bulan depan, dan streak puasa jajan, dengan pencadangan ke Google Drive pengguna. Tampilan pada gambar memakai data contoh.",
          repoUrl: "https://github.com/Justrifkyy/FinanceManajement-System"
        }
      },
      {
        id: "shallot-expert",
        number: "07",
        title: "Sistem Pakar Penyakit Bawang Merah",
        description: "Sistem pakar web untuk mendiagnosis penyakit daun bawang merah dengan Forward Chaining dan Certainty Factor.",
        thumbnail: "/images/projects/shallot-expert.webp",
        status: "LIVE",
        category: "expert",
        tags: [
          "Laravel 12",
          "PHP",
          "MySQL",
          "Forward Chaining",
          "Certainty Factor"
        ],
        rotation: "-0.8deg",
        caseStudy: {
          masalah: "Gejala penyakit daun bawang merah sering mirip, sehingga petani sulit menentukan penyebabnya sejak dini.",
          peran: "Fullstack Developer.",
          proses: "Forward Chaining mencocokkan gejala dengan aturan pakar, lalu Certainty Factor menghitung tingkat keyakinan dari bobot pakar dan jawaban pengguna.",
          tools: "Laravel 12, PHP, MySQL, Forward Chaining, Certainty Factor",
          hasil: "Mencakup 6 penyakit, 13 gejala, dan 107 aturan. Petani bisa berkonsultasi tanpa login, dan admin mengelola basis pengetahuan lewat panel.",
          liveUrl: "https://shallot-expert-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/shallotExpert-system"
        }
      },
      {
        id: "mango-expert",
        number: "08",
        title: "Sistem Pakar Penyakit Mangga Harum Manis",
        description: "Sistem pakar web untuk mendiagnosis penyakit mangga Harum Manis dengan Forward Chaining dan Naive Bayes.",
        thumbnail: "/images/projects/mango-expert.webp",
        status: "LIVE",
        category: "expert",
        tags: [
          "Laravel 12",
          "PHP",
          "MySQL",
          "Forward Chaining",
          "Naive Bayes"
        ],
        rotation: "1deg",
        caseStudy: {
          masalah: "Petani perlu cara cepat mengenali penyakit mangga dari gejala yang terlihat di kebun.",
          peran: "Fullstack Developer.",
          proses: "Pengguna mencocokkan foto gejala lewat tanya jawab. Forward Chaining menelusuri aturan, lalu Naive Bayes menghitung probabilitas tiap penyakit.",
          tools: "Laravel 12, PHP, MySQL, Forward Chaining, Naive Bayes",
          hasil: "Menelusuri 85 aturan, terbuka tanpa login, dan dilengkapi panel admin untuk mengelola penyakit, gejala, aturan, dan nilai probabilitas.",
          liveUrl: "https://mango-disease-diagnosis-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/mangoDiseaseDiagnosis-System"
        }
      }
    ],
  },

  marquee2: [
    "TYPESCRIPT",
    "✱",
    "NEXT.JS 16",
    "✱",
    "FLUTTER & DART",
    "✱",
    "TAILWIND CSS V4",
    "✱",
    "ANDROID",
    "✱",
    "NODE.JS",
    "✱",
    "POSTGRESQL",
    "✱",
    "DOCKER",
    "✱",
    "CLEAN ARCHITECTURE",
    "✱",
  ],

  skills: {
    heading: { label: "03 / SENJATA", text: "SKILL & TOOLS" },
    groups: [
      {
        title: "WEB & BACKEND",
        color: "primary",
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Express",
          "PHP",
          "Laravel",
          "REST APIs",
          "WebSockets"
        ]
      },
      {
        title: "MOBILE & DATABASE",
        color: "accentPink",
        items: [
          "Flutter",
          "Dart",
          "Android",
          "PostgreSQL",
          "MySQL",
          "SQLite",
          "Turso",
          "Firebase Firestore",
          "Prisma ORM"
        ]
      },
      {
        title: "ARSITEKTUR & TOOLS",
        color: "accentBlue",
        items: [
          "Microservices",
          "Event-Driven Architecture",
          "Message Queues",
          "Serverless APIs",
          "RBAC",
          "Monorepo",
          "Git",
          "GitHub Actions",
          "Docker",
          "RabbitMQ",
          "Linux",
          "Figma"
        ]
      }
    ],
  },

  experience: {
    heading: { label: "04 / JEJAK", text: "PENGALAMAN & PENDIDIKAN" },
    workLabel: "PENGALAMAN KERJA & LAB",
    educationLabel: "PENDIDIKAN FORMAL",
    allLabel: "SEMUA",
    statusBadge: "STATUS • MAHASISWA AKTIF",
    statusTitle: "Terbuka untuk Kolaborasi",
    statusOrg: "Universitas Muslim Indonesia (UMI)",
    statusSummary: "Tersedia untuk proyek freelance dan peran full-time di bidang web, mobile, dan backend.",
    statusTags: ["Next.js","Laravel","Flutter","TypeScript"],
    items: [
      {
        period: "MARET 2026 — SEKARANG",
        title: "Kepala Departemen Riset dan Teknologi",
        org: "UKM PERISAI UMI",
        summary: "Memimpin program kerja dan inovasi teknologi organisasi. Sebelumnya menjadi Staf Ahli sejak Maret 2025: meneliti tren teknologi, mengisi sesi berbagi, dan mendukung kebutuhan teknis.",
        tags: [
          "Leadership",
          "Next.js",
          "Riset"
        ],
        type: "work"
      },
      {
        period: "JULI 2026 — AGUSTUS 2026",
        title: "Backend Developer (Magang KKP)",
        org: "Manga Travel",
        summary: "Merancang endpoint REST API untuk layanan pemesanan perjalanan, serta mengelola alur kerja database dan integrasi layanan pemesanan.",
        tags: [
          "Laravel",
          "REST API",
          "MySQL"
        ],
        type: "work"
      },
      {
        period: "JANUARI 2025 — SEKARANG",
        title: "Asisten Laboratorium Komputer",
        org: "Universitas Muslim Indonesia",
        summary: "Mendampingi praktikum pemrograman, jaringan komputer, dan konfigurasi perangkat keras. Membantu mahasiswa menelusuri error kode, memeriksa tugas, dan menyiapkan komputer lab.",
        tags: [
          "Pemrograman",
          "Jaringan",
          "Troubleshooting"
        ],
        type: "work"
      },
      {
        period: "2022",
        title: "IT Support (Praktik Kerja Lapangan)",
        org: "MD Komputer Maros",
        summary: "Menangani kerusakan hardware dan software, instalasi sistem operasi, perakitan PC, dan konfigurasi LAN.",
        tags: [
          "Hardware",
          "LAN",
          "Troubleshooting"
        ],
        type: "work"
      },
      {
        period: "2023 — SEKARANG",
        title: "S1 Teknik Informatika",
        org: "Universitas Muslim Indonesia",
        summary: "Semester 7 dengan IPK 4,00, diperkirakan lulus April 2027. Tugas akhir tentang deteksi malware statis dengan stacking ensemble dan SHAP.",
        tags: [
          "Machine Learning",
          "Software Engineering"
        ],
        type: "education"
      },
      {
        period: "2019 — 2022",
        title: "Teknik Komputer dan Jaringan (TKJ)",
        org: "SMK Kebangsaan Indonesia Maros",
        summary: "Mempelajari dasar rekayasa jaringan komputer dan pemrograman.",
        tags: [
          "Jaringan",
          "Troubleshooting"
        ],
        type: "education"
      }
    ],
  },

  achievements: {
    heading: {
      label: "05 / PRESTASI",
      text: "PENGHARGAAN & RISET"
    },
    description: "Kompetisi, publikasi ilmiah, dan hak cipta. Klik gambar untuk melihat sertifikat aslinya.",
    viewButton: "LIHAT SERTIFIKAT",
    publicationsLabel: "PUBLIKASI",
    copyrightsLabel: "HAK CIPTA PROGRAM KOMPUTER",
    awards: [
      {
        id: "siif-gold-prize",
        title: "Gold Prize & Special Prize",
        event: "Seoul International Invention Fair 2024",
        detail: "Candidate College, layanan mentoring beasiswa luar negeri berbasis AI. Special Prize dari Korea Institute of Patent Information (tim 7 orang).",
        year: "2024",
        image: "/images/certificates/siif-gold-prize.webp"
      },
      {
        id: "iicro-third-place",
        title: "Juara 3 Business Plan Competition",
        event: "Konferensi Internasional IICRO 2024",
        detail: "Diselenggarakan bersama International Islamic University Malaysia (tim 3 orang).",
        year: "2024",
        image: "/images/certificates/iicro-third-place.webp"
      },
      {
        id: "kmi-award-finalist",
        title: "Finalis KMI Award 2026",
        event: "KMI Expo XVII",
        detail: "Kategori Bisnis Digital Tahapan Awal untuk usaha Home Workers.",
        year: "2026",
        image: "/images/certificates/kmi-award-finalist.webp"
      },
      {
        id: "business-fair-finalist",
        title: "Finalis Business Plan Competition",
        event: "Business Fair 2024, Universitas Lampung",
        detail: "Untuk produk OrgansLearn (tim 3 orang).",
        year: "2024",
        image: "/images/certificates/business-fair-finalist.webp"
      },
      {
        id: "phac-harapan-1",
        title: "Juara Harapan 1 Video Edukasi",
        event: "Public Health Award Competition 2024",
        detail: "Kategori Video Edukasi Kesehatan pada rangkaian RAPIMNAS ISMKMI (tim 4 orang).",
        year: "2024",
        image: "/images/certificates/phac-harapan-1.webp"
      },
      {
        id: "eiconcit-presenter",
        title: "Presenter Konferensi",
        event: "The 6th EIConCIT 2024",
        detail: "East Indonesia Conference on Computer and Information Technology, Makassar.",
        year: "2024",
        image: "/images/certificates/eiconcit-presenter.webp"
      }
    ],
    publications: [
      {
        title: "Event-Driven Architecture for Real-Time Notification Systems in Student Environments: A Performance and Scalability Study Using the WhatsApp API",
        meta: "MATICS (Sinta 3), 18(1), 59–70, 2026",
        note: "Belluano, P. L. L., Majid, A., Fuad, M. N., & Scania, M. R. S.",
        url: "https://doi.org/10.18860/mat.v18i1.37878"
      },
      {
        title: "Stacking Ensemble of Gradient Boosting and Deep Tabular Networks with SHAP-Based Explainability for Static Malware Detection on EMBER 2018",
        meta: "Diterima, Jurnal Ilmiah Kursor, Universitas Trunojoyo Madura",
        note: "Penulis pertama (tugas akhir)"
      }
    ],
    copyrights: [
      {
        title: "SEMPAT — Sistem Monitoring Penjadwalan Terpadu Kegiatan Mahasiswa",
        meta: "No. 001032575 • 2025",
        note: "Tercatat di Kementerian Hukum"
      },
      {
        title: "KananTojeng Songko Guru",
        meta: "No. 000971984 • 2025",
        note: "Salah satu dari 6 pencipta"
      }
    ]
  },

  certificates: {
    heading: { label: "06 / LISENSI", text: "SERTIFIKASI & KOMPETENSI" },
    description: "Sertifikat kompetensi BNSP dan kelas Dicoding di bidang web, AI, dan data. Sertifikat Dicoding bisa diverifikasi langsung di situs resminya.",
    verifyButton: "VERIFIKASI RESMI",
    previewButton: "LIHAT SERTIFIKAT",
    items: [
      {
        id: "bnsp-junior-web-developer",
        title: "Junior Web Developer (Pengembang Web Pratama)",
        issuer: "BNSP / LSP BPPTIK",
        year: "2025",
        category: "Web",
        credentialId: "62010 2513 4 0010952 2025",
        badgeColor: "primary",
        image: "/images/certificates/bnsp-junior-web-developer.webp"
      },
      {
        id: "dicoding-llm",
        title: "Pengembangan Generative AI berbasis LLM",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "AI",
        credentialId: "L4PQ9OR47PO1",
        credentialUrl: "https://www.dicoding.com/certificates/L4PQ9OR47PO1",
        badgeColor: "accentPink",
        image: "/images/certificates/dicoding-llm.webp"
      },
      {
        id: "dicoding-deep-learning",
        title: "Belajar Fundamental Deep Learning",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "AI",
        credentialId: "JLX1VN0LGZ72",
        credentialUrl: "https://www.dicoding.com/certificates/JLX1VN0LGZ72",
        badgeColor: "accentBlue",
        image: "/images/certificates/dicoding-deep-learning.webp"
      },
      {
        id: "dicoding-python",
        title: "Memulai Pemrograman dengan Python",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "Python",
        credentialId: "JMZVOYQNOXN9",
        credentialUrl: "https://www.dicoding.com/certificates/JMZVOYQNOXN9",
        badgeColor: "primary",
        image: "/images/certificates/dicoding-python.webp"
      },
      {
        id: "dicoding-data-science",
        title: "Belajar Dasar Data Science",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "Data",
        credentialId: "JLX1VN0DGZ72",
        credentialUrl: "https://www.dicoding.com/certificates/JLX1VN0DGZ72",
        badgeColor: "accentPink",
        image: "/images/certificates/dicoding-data-science.webp"
      },
      {
        id: "dicoding-project-management",
        title: "Belajar Dasar Manajemen Proyek",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "Manajemen",
        credentialId: "EYX4QD19JPDL",
        credentialUrl: "https://www.dicoding.com/certificates/EYX4QD19JPDL",
        badgeColor: "accentBlue",
        image: "/images/certificates/dicoding-project-management.webp"
      }
    ],
  },

  downloads: {
    heading: {
      label: "07 / BAWA PULANG",
      text: "UNDUH CV & PORTOFOLIO"
    },
    prompt: "Pilih bahasa:",
    items: [
      {
        name: "CV",
        title: "CV",
        description: "Ringkasan pendidikan, pengalaman, dan keahlian saya, siap dibaca sistem ATS.",
        files: [
          { lang: "id", label: "Indonesia", href: "/files/CV_Muhammad_Rifky_Saputra_Scania_ID.pdf" },
          { lang: "en", label: "Inggris", href: "/files/CV_Muhammad_Rifky_Saputra_Scania_EN.pdf" }
        ],
        icon: "file-text",
        color: "primary",
        button: "DOWNLOAD CV"
      },
      {
        name: "Portofolio",
        title: "PORTOFOLIO",
        description: "Proyek, riset, dan penghargaan saya lengkap dengan gambar. PDF sekitar 6,6 MB.",
        files: [
          { lang: "id", label: "Indonesia", href: "/files/Portofolio_Muhammad_Rifky_Saputra_Scania_ID.pdf" },
          { lang: "en", label: "Inggris", href: "/files/Portfolio_Muhammad_Rifky_Saputra_Scania_EN.pdf" }
        ],
        icon: "folder",
        color: "accentPink",
        button: "DOWNLOAD PORTOFOLIO"
      }
    ],
    note: "Butuh informasi lain? Hubungi saya lewat email di bawah."
  },

  contact: {
    headingPart1: "MARI ",
    headingHighlight: "KERJA",
    headingPart2: " BARENG.",
    email: "rifky020504@gmail.com",
    form: {
      nameLabel: "NAMA LENGKAP *",
      namePlaceholder: "Masukkan nama Anda",
      nameRequired: "Nama tidak boleh kosong",
      emailLabel: "EMAIL AKTIF *",
      emailPlaceholder: "nama@domain.com",
      emailRequired: "Email tidak boleh kosong",
      emailInvalid: "Format email tidak valid",
      messageLabel: "PESAN / DETAIL PROYEK *",
      messagePlaceholder: "Ceritakan proyek atau ide yang ingin Anda diskusikan...",
      messageRequired: "Pesan tidak boleh kosong",
      messageMin: "Pesan minimal 10 karakter",
      submitButton: "KIRIM PESAN SEKARANG",
      submittingButton: "MENGIRIM PESAN...",
      successTitle: "★ PESAN BERHASIL TERKIRIM! ★",
      successMessage: "Terima kasih! Saya akan membalas pesan Anda sesegera mungkin.",
      resetButton: "KIRIM PESAN LAIN",
      draftNotice: "Pesan belum terkirim otomatis. Draft email sudah disiapkan di aplikasi email Anda, tinggal klik kirim. Jika tidak terbuka, gunakan tombol di bawah atau salin alamat email saya.",
      mailtoFallback: "ATAU BUKA DRAFT DI GMAIL / EMAIL CLIENT",
    },
    directLabel: "HUBUNGI LANGSUNG VIA EMAIL:",
    copyButton: "SALIN EMAIL",
    copiedButton: "EMAIL DISALIN!",
    socials: [
      { label: "GITHUB", url: "https://github.com/Justrifkyy" },
      { label: "LINKEDIN", url: "https://www.linkedin.com/in/muh-rifky-saputra-scania" },
      { label: "INSTAGRAM", url: "https://www.instagram.com/justrifkyy_" },
    ],
  },

  footer: {
    left: "© 2026 Muhammad Rifky Saputra Scania",
    center: "Dibuat dengan Next.js, Tailwind CSS & Semangat.",
    right: "↑ KE ATAS",
  },
};

// -------------------------------------------------------------
// ENGLISH (EN)
// -------------------------------------------------------------
export const portfolioDataEn: PortfolioData = {
  meta: {
    owner: "Muhammad Rifky Saputra Scania",
    initials: "RF.",
    role: "Software Engineer — Web, Mobile & Multi-Platform",
    tagline: "Engineering software across Web, Mobile (Android), and Multi-Platform systems.",
    language: "en",
    style: "neo-brutalism",
  },

  navbar: {
    logo: "RF.",
    links: [
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Achievements", href: "#achievements" },
      { label: "Contact", href: "#contact" },
    ],
    downloadLabel: "DOWNLOAD",
  },

  hero: {
    headingLines: ["HEY THERE, I'M", "RIFKY", "SOFTWARE ENG."],
    disciplines: [
      { label: "WEB APPLICATIONS", color: "primary" },
      { label: "MOBILE (ANDROID)", color: "accentPink" },
      { label: "MULTI-PLATFORM", color: "accentBlue" },
    ],
    typewriterSequence: [
      "Software Engineer.",
      1800,
      "Building high-performance Web apps.",
      1800,
      "Developing Android Mobile apps with Flutter.",
      1800,
      "Architecting resilient Multi-Platform systems.",
      1800,
    ],
    cta: [
      { text: "VIEW PROJECTS", href: "#projects", variant: "primary" },
      { text: "GET IN TOUCH", href: "#contact", variant: "outline" },
    ],
    photo: {
      src: "/images/muhammad-rifky-saputra-scania.webp",
      alt: "Muhammad Rifky Saputra Scania Photo",
      label: "FIG. 01 — RIFKY",
      circularText: "• DESIGN • CODE • CRAFT • INNOVATE ",
      stickerText: "OPEN TO WORK",
      badgeText: "★ VERIFIED DEV ★",
    },
  },

  marquee1: [
    "SOFTWARE ENGINEER",
    "✱",
    "WEB APPLICATIONS",
    "✱",
    "MOBILE ANDROID",
    "✱",
    "FLUTTER & DART",
    "✱",
    "MULTI-PLATFORM",
    "✱",
    "NEXT.JS & REACT",
    "✱",
    "TAILWIND CSS",
    "✱",
    "CLEAN ARCHITECTURE",
    "✱",
  ],

  about: {
    heading: { label: "01 / ABOUT ME", text: "CODE & PERSPECTIVES." },
    photo: {
      src: "/images/muhammad-rifky-saputra-scania-developer.webp",
      alt: "Muhammad Rifky coding on a laptop",
      quoteText: 'I hate when people said "It works on my machine"',
    },
    badges: [
      "SOFTWARE ENGINEERING",
      "FLUTTER & ANDROID",
      "MULTI-PLATFORM",
    ],
    paragraphs: [
      "Hi! I'm Muhammad Rifky Saputra Scania, a seventh-semester Informatics Engineering student at Universitas Muslim Indonesia with a 4.00 GPA. I build web and mobile applications with Next.js, TypeScript, Laravel, and Flutter.",
      "I completed a backend developer internship and now lead the Research and Technology Department at UKM PERISAI UMI. Beyond application development, I study machine learning and deep learning, including malware detection research for my thesis."
    ],
    stats: [
      {
        value: 30,
        suffix: "+",
        label: "GitHub Repositories",
        color: "primary",
        href: "https://github.com/Justrifkyy?tab=repositories"
      },
      {
        value: 4,
        suffix: ".00",
        label: "University GPA",
        color: "accentPink",
        href: "#experience"
      },
      {
        value: 2,
        suffix: "",
        label: "Research Papers",
        color: "accentBlue",
        href: "#achievements"
      }
    ],
  },

  projects: {
    heading: { label: "02 / WORK", text: "FEATURED PROJECTS" },
    pageLabel: "SECTION",
    totalLabel: "TOTAL PROJECTS",
    categoryLabels: {
      web: "01 / WEB DEVELOPMENT",
      mobile: "02 / MOBILE & MULTI-PLATFORM",
      expert: "03 / EXPERT SYSTEMS"
    },
    prevButton: "PREVIOUS",
    nextButton: "NEXT",
    caseStudyButton: "CASE STUDY",
    demoButton: "LIVE DEMO",
    codeButton: "SOURCE CODE",
    modal: {
      title: "PROJECT CASE STUDY",
      problem: "01 / PROBLEM & CHALLENGE",
      role: "02 / ENGINEERING ROLE",
      process: "03 / TECHNICAL PROCESS",
      tools: "04 / TOOLS & STACK",
      result: "05 / IMPACT & RESULTS",
      visitLive: "VISIT LIVE PROJECT",
      viewGithub: "GITHUB REPOSITORY",
      close: "CLOSE CASE STUDY",
    },
    items: [
      {
        id: "perisai-umi",
        number: "01",
        title: "UKM PERISAI UMI Information System",
        description: "Digital platform for UMI's student research development center: a public portal for its profile, activities, and competitions, plus an internal CMS for the committee.",
        thumbnail: "/images/projects/perisai.webp",
        status: "LIVE",
        category: "web",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS",
          "Prisma",
          "Turso"
        ],
        rotation: "-1.2deg",
        caseStudy: {
          masalah: "The organization needed one official channel whose content each new committee could update without touching source code.",
          peran: "Sole developer, from design to release.",
          proses: "The first version was built with Laravel and is available on GitHub. The platform was then rebuilt with Next.js, Prisma, and Turso, with separate public portal and internal CMS.",
          tools: "Next.js 16, React 19, TypeScript, Tailwind CSS, Prisma, Turso",
          hasil: "Live as the official site at perisaiumi.web.id. The public repository holds the earlier Laravel version.",
          liveUrl: "https://perisaiumi.web.id",
          repoUrl: "https://github.com/Justrifkyy/PerisaiUMI-Profile"
        }
      },
      {
        id: "sempat",
        number: "02",
        title: "SEMPAT — Student Activity Scheduling & Monitoring",
        description: "Microservices web app for event scheduling and invitations, with WhatsApp and email notifications through RabbitMQ.",
        thumbnail: "/images/projects/sempat.webp",
        status: "PUBLIC REPO",
        category: "web",
        tags: [
          "Next.js 15",
          "Node.js",
          "Express",
          "MySQL",
          "RabbitMQ",
          "Microservices"
        ],
        rotation: "1.2deg",
        caseStudy: {
          masalah: "Sending invitations and reminders to many participants at once can slow the app down and hit third-party rate limits.",
          peran: "Wrote all the application code within a campus research team.",
          proses: "Split auth, schedule, attendance, and notification into separate services. Delivery is delegated to a RabbitMQ queue, chunked, and throttled with prefetch to stay under rate limits.",
          tools: "Next.js 15, Node.js, Express, MySQL, RabbitMQ, WhatsApp Cloud API, JWT",
          hasil: "Delivered 100% of 1,011 WhatsApp messages in a controlled test, at about 17 per second. Copyright registered with Indonesia's Ministry of Law (No. 001032575).",
          repoUrl: "https://github.com/Justrifkyy/event-scheduler-microservices"
        }
      },
      {
        id: "fashion-sale",
        number: "03",
        title: "Mandiri Global — Fashion Storefront",
        description: "Neo-brutalist single-store fashion storefront with a product catalog and an admin panel interface.",
        thumbnail: "/images/projects/fashion-sale.webp",
        status: "WIP",
        category: "web",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS"
        ],
        rotation: "-0.8deg",
        caseStudy: {
          masalah: "A fashion store needed a storefront with a strong visual identity and an easy catalog, plus a panel to manage products and orders.",
          peran: "Fullstack Developer.",
          proses: "Built the shopping pages and admin interface for products, categories, orders, and content, keeping order-total logic separate from the UI.",
          tools: "Next.js 16, React 19, TypeScript, Tailwind CSS",
          hasil: "The storefront demo is online. Midtrans payments and Biteship shipping rates are planned next.",
          liveUrl: "https://fashion-sale-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/fashionSale-System"
        }
      },
      {
        id: "manga-transactions",
        number: "04",
        title: "Manga' Travel Transaction System",
        description: "Back-office app for tracking travel agent balances, importing Excel/CSV reports, and printing receipts.",
        thumbnail: "/images/projects/manga-transactions.webp",
        status: "PUBLIC REPO",
        category: "web",
        tags: [
          "Next.js 16",
          "TypeScript",
          "Prisma",
          "MySQL",
          "Zod",
          "Vitest"
        ],
        rotation: "1deg",
        caseStudy: {
          masalah: "Balance movements, transactions tied to one order, and receipt printing had to live in one place with exact money math.",
          peran: "Fullstack Developer.",
          proses: "Money is handled as BigInt to avoid rounding errors. Backdated entries trigger an atomic balance recalculation, and imports use SHA-256 hashes to prevent duplicates.",
          tools: "Next.js 16, React 19, TypeScript, Tailwind CSS, Prisma, MySQL, Zod, Vitest",
          hasil: "Includes multi-criteria filters, admin and agent access, audit logs, and 58mm, 80mm, and A4 receipts. Domain logic is tested with Vitest.",
          repoUrl: "https://github.com/Justrifkyy/mangaTravelInvoice-System"
        }
      },
      {
        id: "arjuna",
        number: "05",
        title: "ARJUNA — Transport Sanitation Screening",
        description: "Mobile and web system for ship and aircraft sanitation inspections at the Makassar health quarantine office, Ministry of Health.",
        thumbnail: "/images/projects/arjuna.webp",
        status: "LIVE",
        category: "mobile",
        tags: [
          "Flutter",
          "Riverpod",
          "Next.js 16",
          "TypeScript",
          "Firebase",
          "Cloudflare R2"
        ],
        rotation: "-1.2deg",
        caseStudy: {
          masalah: "Sanitation inspections involve declarations, field evidence, officer verification, and official documents that need to connect in one flow.",
          peran: "Sole developer of the mobile app, web portal, and API.",
          proses: "Checklists are read from the database, so forms can change without an app release. Photos carry GPS data, signatures are PIN-verified, and private media is served through presigned URLs.",
          tools: "Flutter, Riverpod, Next.js 16, TypeScript, Firebase, Cloudflare R2",
          hasil: "A complete flow from declaration to PDF document, with 4 access roles, versioned templates, CSV/XLSX/PDF exports, and audit logs.",
          liveUrl: "https://bbkk-sanitation-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/BBKKSanitation-System"
        }
      },
      {
        id: "runway-finance",
        number: "06",
        title: "Runway Finance — Money App for Freelancers",
        description: "Android app that answers one question: how many days can I last on the money I have now?",
        thumbnail: "/images/projects/runway-finance.webp",
        status: "PUBLIC REPO",
        category: "mobile",
        tags: [
          "Flutter",
          "Dart",
          "Android",
          "Riverpod",
          "Drift",
          "SQLite"
        ],
        rotation: "1.2deg",
        caseStudy: {
          masalah: "People with irregular income struggle with finance apps built around a monthly salary.",
          peran: "Mobile Developer.",
          proses: "Business logic is pure Dart, separate from the UI. Balances are always derived from the transaction ledger, and data is stored locally with Drift (SQLite).",
          tools: "Flutter, Dart, Riverpod, Drift, SQLite, Google Drive API",
          hasil: "Runway calculation, budget envelopes, a next-month buffer, and no-spend streaks, with backup to the user's own Google Drive. The image shows sample data.",
          repoUrl: "https://github.com/Justrifkyy/FinanceManajement-System"
        }
      },
      {
        id: "shallot-expert",
        number: "07",
        title: "Shallot Disease Expert System",
        description: "Web expert system for diagnosing shallot leaf diseases with Forward Chaining and Certainty Factor.",
        thumbnail: "/images/projects/shallot-expert.webp",
        status: "LIVE",
        category: "expert",
        tags: [
          "Laravel 12",
          "PHP",
          "MySQL",
          "Forward Chaining",
          "Certainty Factor"
        ],
        rotation: "-0.8deg",
        caseStudy: {
          masalah: "Shallot leaf disease symptoms often look alike, making early identification hard for farmers.",
          peran: "Fullstack Developer.",
          proses: "Forward Chaining matches symptoms to expert rules, then Certainty Factor computes confidence from expert weights and user answers.",
          tools: "Laravel 12, PHP, MySQL, Forward Chaining, Certainty Factor",
          hasil: "Covers 6 diseases, 13 symptoms, and 107 rules. Farmers can consult without logging in, and admins manage the knowledge base from a panel.",
          liveUrl: "https://shallot-expert-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/shallotExpert-system"
        }
      },
      {
        id: "mango-expert",
        number: "08",
        title: "Harum Manis Mango Disease Expert System",
        description: "Web expert system for diagnosing Harum Manis mango diseases with Forward Chaining and Naive Bayes.",
        thumbnail: "/images/projects/mango-expert.webp",
        status: "LIVE",
        category: "expert",
        tags: [
          "Laravel 12",
          "PHP",
          "MySQL",
          "Forward Chaining",
          "Naive Bayes"
        ],
        rotation: "1deg",
        caseStudy: {
          masalah: "Farmers need a quick way to recognize mango diseases from symptoms visible in the orchard.",
          peran: "Fullstack Developer.",
          proses: "Users match symptom photos through a guided Q&A. Forward Chaining walks the rules, then Naive Bayes computes the probability of each disease.",
          tools: "Laravel 12, PHP, MySQL, Forward Chaining, Naive Bayes",
          hasil: "Walks through 85 rules, is open without login, and includes an admin panel for diseases, symptoms, rules, and probabilities.",
          liveUrl: "https://mango-disease-diagnosis-system.vercel.app",
          repoUrl: "https://github.com/Justrifkyy/mangoDiseaseDiagnosis-System"
        }
      }
    ],
  },

  marquee2: [
    "TYPESCRIPT",
    "✱",
    "NEXT.JS 16",
    "✱",
    "FLUTTER & DART",
    "✱",
    "TAILWIND CSS V4",
    "✱",
    "ANDROID",
    "✱",
    "NODE.JS",
    "✱",
    "POSTGRESQL",
    "✱",
    "DOCKER",
    "✱",
    "CLEAN ARCHITECTURE",
    "✱",
  ],

  skills: {
    heading: { label: "03 / ARSENAL", text: "SKILLS & TOOLS" },
    groups: [
      {
        title: "WEB & BACKEND",
        color: "primary",
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Express",
          "PHP",
          "Laravel",
          "REST APIs",
          "WebSockets"
        ]
      },
      {
        title: "MOBILE & DATABASES",
        color: "accentPink",
        items: [
          "Flutter",
          "Dart",
          "Android",
          "PostgreSQL",
          "MySQL",
          "SQLite",
          "Turso",
          "Firebase Firestore",
          "Prisma ORM"
        ]
      },
      {
        title: "ARCHITECTURE & TOOLS",
        color: "accentBlue",
        items: [
          "Microservices",
          "Event-Driven Architecture",
          "Message Queues",
          "Serverless APIs",
          "RBAC",
          "Monorepo",
          "Git",
          "GitHub Actions",
          "Docker",
          "RabbitMQ",
          "Linux",
          "Figma"
        ]
      }
    ],
  },

  experience: {
    heading: { label: "04 / TIMELINE", text: "EXPERIENCE & EDUCATION" },
    workLabel: "WORK & EXPERIENCE",
    educationLabel: "FORMAL EDUCATION",
    allLabel: "ALL",
    statusBadge: "STATUS • ACTIVE STUDENT",
    statusTitle: "Open to Collaboration",
    statusOrg: "Universitas Muslim Indonesia (UMI)",
    statusSummary: "Available for freelance projects and full-time roles in web, mobile, and backend development.",
    statusTags: ["Next.js","Laravel","Flutter","TypeScript"],
    items: [
      {
        period: "MAR 2026 — PRESENT",
        title: "Head of Research and Technology Department",
        org: "UKM PERISAI UMI",
        summary: "Lead the department's programs and technology initiatives. Previously Expert Staff from March 2025: researched technology trends, ran knowledge-sharing sessions, and supported technical needs.",
        tags: [
          "Leadership",
          "Next.js",
          "Research"
        ],
        type: "work"
      },
      {
        period: "JUL 2026 — AUG 2026",
        title: "Backend Developer Intern",
        org: "Manga Travel",
        summary: "Designed REST API endpoints for travel booking services, and managed database workflows and booking service integrations.",
        tags: [
          "Laravel",
          "REST API",
          "MySQL"
        ],
        type: "work"
      },
      {
        period: "JAN 2025 — PRESENT",
        title: "Computer Laboratory Assistant",
        org: "Universitas Muslim Indonesia",
        summary: "Support lab sessions in programming, computer networking, and hardware configuration. Help students debug code, review assignments, and prepare lab computers.",
        tags: [
          "Programming",
          "Networking",
          "Troubleshooting"
        ],
        type: "work"
      },
      {
        period: "2022",
        title: "IT Support Intern",
        org: "MD Komputer Maros",
        summary: "Handled hardware and software troubleshooting, operating system installation, PC assembly, and LAN configuration.",
        tags: [
          "Hardware",
          "LAN",
          "Troubleshooting"
        ],
        type: "work"
      },
      {
        period: "2023 — PRESENT",
        title: "Bachelor's in Informatics Engineering",
        org: "Universitas Muslim Indonesia",
        summary: "Seventh semester, GPA 4.00/4.00, expected to graduate in April 2027. Thesis on static malware detection with a stacking ensemble and SHAP.",
        tags: [
          "Machine Learning",
          "Software Engineering"
        ],
        type: "education"
      },
      {
        period: "2019 — 2022",
        title: "Computer and Network Engineering (TKJ)",
        org: "SMK Kebangsaan Indonesia Maros",
        summary: "Studied the fundamentals of computer networking and programming.",
        tags: [
          "Networking",
          "Troubleshooting"
        ],
        type: "education"
      }
    ],
  },

  achievements: {
    heading: {
      label: "05 / ACHIEVEMENTS",
      text: "AWARDS & RESEARCH"
    },
    description: "Competitions, research papers, and registered copyrights. Click an image to see the original certificate.",
    viewButton: "VIEW CERTIFICATE",
    publicationsLabel: "PUBLICATIONS",
    copyrightsLabel: "SOFTWARE COPYRIGHTS",
    awards: [
      {
        id: "siif-gold-prize",
        title: "Gold Prize & Special Prize",
        event: "Seoul International Invention Fair 2024",
        detail: "Candidate College, an AI-based mentoring service for overseas scholarships. Special Prize from the Korea Institute of Patent Information (team of 7).",
        year: "2024",
        image: "/images/certificates/siif-gold-prize.webp"
      },
      {
        id: "iicro-third-place",
        title: "3rd Place, Business Plan Competition",
        event: "IICRO 2024 International Conference",
        detail: "Held with International Islamic University Malaysia (team of 3).",
        year: "2024",
        image: "/images/certificates/iicro-third-place.webp"
      },
      {
        id: "kmi-award-finalist",
        title: "Finalist, KMI Award 2026",
        event: "KMI Expo XVII",
        detail: "Digital Business (Early Stage) category, for the Home Workers venture.",
        year: "2026",
        image: "/images/certificates/kmi-award-finalist.webp"
      },
      {
        id: "business-fair-finalist",
        title: "Finalist, Business Plan Competition",
        event: "Business Fair 2024, Universitas Lampung",
        detail: "For the OrgansLearn product (team of 3).",
        year: "2024",
        image: "/images/certificates/business-fair-finalist.webp"
      },
      {
        id: "phac-harapan-1",
        title: "Honorable Mention, Educational Video",
        event: "Public Health Award Competition 2024",
        detail: "Juara Harapan 1 in the Health Education Video category, at the ISMKMI national meeting (team of 4).",
        year: "2024",
        image: "/images/certificates/phac-harapan-1.webp"
      },
      {
        id: "eiconcit-presenter",
        title: "Conference Presenter",
        event: "The 6th EIConCIT 2024",
        detail: "East Indonesia Conference on Computer and Information Technology, Makassar.",
        year: "2024",
        image: "/images/certificates/eiconcit-presenter.webp"
      }
    ],
    publications: [
      {
        title: "Event-Driven Architecture for Real-Time Notification Systems in Student Environments: A Performance and Scalability Study Using the WhatsApp API",
        meta: "MATICS (Sinta 3), 18(1), 59–70, 2026",
        note: "Belluano, P. L. L., Majid, A., Fuad, M. N., & Scania, M. R. S.",
        url: "https://doi.org/10.18860/mat.v18i1.37878"
      },
      {
        title: "Stacking Ensemble of Gradient Boosting and Deep Tabular Networks with SHAP-Based Explainability for Static Malware Detection on EMBER 2018",
        meta: "Accepted, Jurnal Ilmiah Kursor, Trunojoyo University",
        note: "First author (undergraduate thesis)"
      }
    ],
    copyrights: [
      {
        title: "SEMPAT — Integrated Student Activity Scheduling and Monitoring System",
        meta: "No. 001032575 • 2025",
        note: "Registered with Indonesia's Ministry of Law"
      },
      {
        title: "KananTojeng Songko Guru",
        meta: "No. 000971984 • 2025",
        note: "One of 6 co-creators"
      }
    ]
  },

  certificates: {
    heading: { label: "06 / CREDENTIALS", text: "CERTIFICATIONS & BADGES" },
    description: "BNSP competency certificate and Dicoding courses in web, AI, and data. Dicoding certificates can be verified on the official site.",
    verifyButton: "OFFICIAL VERIFICATION",
    previewButton: "VIEW CERTIFICATE",
    items: [
      {
        id: "bnsp-junior-web-developer",
        title: "Junior Web Developer",
        issuer: "BNSP / LSP BPPTIK",
        year: "2025",
        category: "Web",
        credentialId: "62010 2513 4 0010952 2025",
        badgeColor: "primary",
        image: "/images/certificates/bnsp-junior-web-developer.webp"
      },
      {
        id: "dicoding-llm",
        title: "LLM-based Generative AI Development",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "AI",
        credentialId: "L4PQ9OR47PO1",
        credentialUrl: "https://www.dicoding.com/certificates/L4PQ9OR47PO1",
        badgeColor: "accentPink",
        image: "/images/certificates/dicoding-llm.webp"
      },
      {
        id: "dicoding-deep-learning",
        title: "Deep Learning Fundamentals",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "AI",
        credentialId: "JLX1VN0LGZ72",
        credentialUrl: "https://www.dicoding.com/certificates/JLX1VN0LGZ72",
        badgeColor: "accentBlue",
        image: "/images/certificates/dicoding-deep-learning.webp"
      },
      {
        id: "dicoding-python",
        title: "Getting Started with Python",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "Python",
        credentialId: "JMZVOYQNOXN9",
        credentialUrl: "https://www.dicoding.com/certificates/JMZVOYQNOXN9",
        badgeColor: "primary",
        image: "/images/certificates/dicoding-python.webp"
      },
      {
        id: "dicoding-data-science",
        title: "Data Science Basics",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "Data",
        credentialId: "JLX1VN0DGZ72",
        credentialUrl: "https://www.dicoding.com/certificates/JLX1VN0DGZ72",
        badgeColor: "accentPink",
        image: "/images/certificates/dicoding-data-science.webp"
      },
      {
        id: "dicoding-project-management",
        title: "Project Management Basics",
        issuer: "Dicoding Indonesia",
        year: "2026",
        category: "Management",
        credentialId: "EYX4QD19JPDL",
        credentialUrl: "https://www.dicoding.com/certificates/EYX4QD19JPDL",
        badgeColor: "accentBlue",
        image: "/images/certificates/dicoding-project-management.webp"
      }
    ],
  },

  downloads: {
    heading: {
      label: "07 / TAKEAWAY",
      text: "DOWNLOAD CV & PORTFOLIO"
    },
    prompt: "Choose a language:",
    items: [
      {
        name: "CV",
        title: "CV",
        description: "A summary of my education, experience, and skills, ready for ATS screening.",
        files: [
          { lang: "id", label: "Indonesian", href: "/files/CV_Muhammad_Rifky_Saputra_Scania_ID.pdf" },
          { lang: "en", label: "English", href: "/files/CV_Muhammad_Rifky_Saputra_Scania_EN.pdf" }
        ],
        icon: "file-text",
        color: "primary",
        button: "DOWNLOAD CV"
      },
      {
        name: "Portfolio",
        title: "PORTFOLIO",
        description: "My projects, research, and awards with visuals. PDF, about 6.6 MB.",
        files: [
          { lang: "id", label: "Indonesian", href: "/files/Portofolio_Muhammad_Rifky_Saputra_Scania_ID.pdf" },
          { lang: "en", label: "English", href: "/files/Portfolio_Muhammad_Rifky_Saputra_Scania_EN.pdf" }
        ],
        icon: "folder",
        color: "accentPink",
        button: "DOWNLOAD PORTFOLIO"
      }
    ],
    note: "Need anything else? Reach me by email below."
  },

  contact: {
    headingPart1: "LET'S ",
    headingHighlight: "BUILD",
    headingPart2: " TOGETHER.",
    email: "rifky020504@gmail.com",
    form: {
      nameLabel: "FULL NAME *",
      namePlaceholder: "Enter your full name",
      nameRequired: "Full name is required",
      emailLabel: "ACTIVE EMAIL *",
      emailPlaceholder: "name@domain.com",
      emailRequired: "Email address is required",
      emailInvalid: "Invalid email format",
      messageLabel: "MESSAGE / PROJECT DETAILS *",
      messagePlaceholder: "Tell me about your project, ideas, or engineering goals...",
      messageRequired: "Message cannot be empty",
      messageMin: "Message must be at least 10 characters",
      submitButton: "SEND MESSAGE NOW",
      submittingButton: "SENDING MESSAGE...",
      successTitle: "★ MESSAGE SENT SUCCESSFULLY! ★",
      successMessage: "Thank you! I will get back to you as soon as possible.",
      resetButton: "SEND ANOTHER MESSAGE",
      draftNotice: "Your message was not sent automatically. A draft is ready in your email app, just press send. If it did not open, use the button below or copy my email address.",
      mailtoFallback: "OR OPEN DRAFT IN GMAIL / EMAIL APP",
    },
    directLabel: "REACH OUT DIRECTLY VIA EMAIL:",
    copyButton: "COPY EMAIL",
    copiedButton: "EMAIL COPIED!",
    socials: [
      { label: "GITHUB", url: "https://github.com/Justrifkyy" },
      { label: "LINKEDIN", url: "https://www.linkedin.com/in/muh-rifky-saputra-scania" },
      { label: "INSTAGRAM", url: "https://www.instagram.com/justrifkyy_" },
    ],
  },

  footer: {
    left: "© 2026 Muhammad Rifky Saputra Scania",
    center: "Built with Next.js, Tailwind CSS & Dedication.",
    right: "↑ BACK TO TOP",
  },
};

// Default export for backward compatibility
export const portfolioData = portfolioDataId;

export function getPortfolioData(lang: "id" | "en"): PortfolioData {
  return lang === "en" ? portfolioDataEn : portfolioDataId;
}
