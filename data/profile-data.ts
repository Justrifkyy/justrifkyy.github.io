import type { Language } from "@/lib/site";

export const person = {
  name: "Muhammad Rifky Saputra Scania",
  nickname: "Rifky",
  givenName: "Muhammad Rifky",
  familyName: "Saputra Scania",
  alternateNames: [
    "Rifky",
    "Muhammad Rifky",
    "Muh Rifky Saputra Scania",
    "Rifky Scania",
    "Scania, M. R. S.",
    "Justrifkyy",
  ],
  email: "rifky020504@gmail.com",
  jobTitles: ["Full Stack Developer", "Software Engineer"],
  photo: "/images/muhammad-rifky-saputra-scania.webp",
  workPhoto: "/images/muhammad-rifky-saputra-scania-developer.webp",
  sameAs: [
    "https://github.com/Justrifkyy",
    "https://www.linkedin.com/in/muh-rifky-saputra-scania",
    "https://www.instagram.com/justrifkyy_",
  ],
} as const;

interface ProfileContent {
  homeTitle: string;
  homeDescription: string;
  title: string;
  heading: string;
  description: string;
  summary: string;
  bio: string[];
  factsHeading: string;
  facts: { label: string; value: string }[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  projectsTitle: string;
  projectsHeading: string;
  projectsDescription: string;
  scholarship: string;
  ui: {
    home: string;
    profile: string;
    projects: string;
    allProjects: string;
    otherProjects: string;
    contact: string;
    aboutAuthor: string;
    updated: string;
  };
}

export const profileContent: Record<Language, ProfileContent> = {
  id: {
    homeTitle: "Muhammad Rifky Saputra Scania (Rifky) | Full Stack Developer Makassar",
    homeDescription:
      "Portofolio Rifky, nama lengkap Muhammad Rifky Saputra Scania: full stack developer dari Makassar dan mahasiswa Teknik Informatika UMI. Lihat proyek web, mobile, riset, dan CV.",
    title: "Siapa Muhammad Rifky Saputra Scania? Profil Rifky",
    heading: "Muhammad Rifky Saputra Scania",
    description:
      "Profil Muhammad Rifky Saputra Scania (Rifky), full stack developer dari Makassar: pendidikan, pengalaman, keahlian, proyek, publikasi ilmiah, dan penghargaan.",
    summary:
      "Muhammad Rifky Saputra Scania, akrab disapa Rifky dan dikenal di GitHub sebagai Justrifkyy, adalah full stack developer dari Makassar, Indonesia. Ia mahasiswa tingkat akhir Teknik Informatika di Universitas Muslim Indonesia (UMI) dengan IPK 4,00.",
    bio: [
      "Rifky mengerjakan aplikasi web dan mobile dari database, REST API, sampai tampilannya, terutama dengan Next.js, Node.js, Laravel, dan Flutter. Tiga aplikasinya antara lain ARJUNA, sistem pemeriksaan sanitasi kapal dan pesawat untuk BBKK Makassar; SEMPAT, sistem jadwal kegiatan mahasiswa; dan portal UKM PERISAI UMI.",
      "Ia memimpin Departemen Riset dan Teknologi UKM PERISAI UMI, menjadi backend developer di Fakultas Ilmu Komputer UMI, dan bertugas sebagai asisten laboratorium komputer. Sebelumnya ia magang sebagai backend developer di Manga Travel.",
      "Di bidang riset, Rifky ikut menulis artikel tentang event-driven architecture di jurnal MATICS (2026). Tugas akhirnya tentang deteksi malware statis dengan stacking ensemble dan SHAP diterima di Jurnal Ilmiah Kursor, dengan Rifky sebagai penulis pertama.",
      "Bersama timnya, ia meraih Gold Prize dan Special Prize di Seoul International Invention Fair 2024. Ia juga penerima Djarum Beasiswa Plus (Beswan Djarum 41).",
    ],
    factsHeading: "Fakta singkat",
    facts: [
      { label: "Nama lengkap", value: "Muhammad Rifky Saputra Scania" },
      { label: "Panggilan", value: "Rifky" },
      { label: "Username", value: "Justrifkyy (GitHub), justrifkyy_ (Instagram)" },
      { label: "Profesi", value: "Full stack developer, software engineer" },
      { label: "Domisili", value: "Makassar, Indonesia" },
      { label: "Pendidikan", value: "S1 Teknik Informatika, Universitas Muslim Indonesia (2023, perkiraan lulus April 2027)" },
      { label: "Sertifikasi", value: "Junior Web Developer, BNSP (2025)" },
      { label: "Beasiswa", value: "Djarum Beasiswa Plus, Beswan Djarum 41" },
    ],
    faqHeading: "Pertanyaan tentang Rifky",
    faq: [
      {
        question: "Siapa itu Muhammad Rifky Saputra Scania?",
        answer:
          "Muhammad Rifky Saputra Scania (Rifky) adalah full stack developer dari Makassar dan mahasiswa tingkat akhir Teknik Informatika Universitas Muslim Indonesia. Ia membangun aplikasi web dan mobile serta memimpin Departemen Riset dan Teknologi UKM PERISAI UMI.",
      },
      {
        question: "Apakah Rifky dan Justrifkyy orang yang sama?",
        answer:
          "Ya. Justrifkyy adalah username GitHub milik Muhammad Rifky Saputra Scania. Di Instagram ia memakai justrifkyy_.",
      },
      {
        question: "Apa keahlian Rifky?",
        answer:
          "Keahlian utamanya adalah Next.js, React, TypeScript, Node.js, Laravel, dan Flutter, dengan database MySQL, PostgreSQL, dan Firebase. Ia juga berpengalaman dengan microservices, RabbitMQ, Docker, dan GitHub Actions.",
      },
      {
        question: "Proyek apa saja yang pernah dibuat Rifky?",
        answer:
          "Di antaranya ARJUNA (pemeriksaan sanitasi kapal dan pesawat untuk BBKK Makassar), SEMPAT (penjadwalan kegiatan mahasiswa berbasis microservices), portal UKM PERISAI UMI, aplikasi Android Runway Finance, serta sistem pakar penyakit bawang merah dan mangga.",
      },
      {
        question: "Apa publikasi ilmiah Rifky?",
        answer:
          "Ia penulis keempat artikel Event-Driven Architecture for Real-Time Notification Systems in Student Environments di MATICS Vol. 18 No. 1 (2026), dan penulis pertama artikel deteksi malware statis pada EMBER 2018 yang diterima di Jurnal Ilmiah Kursor.",
      },
      {
        question: "Penghargaan apa yang pernah diraih Rifky?",
        answer:
          "Bersama tim, ia meraih Gold Prize dan Special Prize di Seoul International Invention Fair 2024 serta Juara 3 Business Plan Competition IICRO 2024. Ia juga finalis KMI Award 2026 bersama tim Home Workers.",
      },
      {
        question: "Bagaimana cara menghubungi Rifky?",
        answer:
          "Lewat email rifky020504@gmail.com atau LinkedIn di linkedin.com/in/muh-rifky-saputra-scania. Rifky terbuka untuk kerja full stack, magang, dan proyek freelance.",
      },
    ],
    projectsTitle: "Proyek Rifky: Aplikasi Web, Mobile, dan Sistem Pakar",
    projectsHeading: "Proyek Rifky",
    projectsDescription:
      "Kumpulan proyek Muhammad Rifky Saputra Scania: aplikasi web, mobile Flutter, microservices, dan sistem pakar, lengkap dengan studi kasus dan kode sumber.",
    scholarship: "Penerima Djarum Beasiswa Plus (Beswan Djarum 41)",
    ui: {
      home: "Beranda",
      profile: "Profil Rifky",
      projects: "Proyek",
      allProjects: "Semua proyek",
      otherProjects: "Proyek lainnya",
      contact: "Hubungi saya",
      aboutAuthor: "Dibuat oleh",
      updated: "Diperbarui",
    },
  },
  en: {
    homeTitle: "Muhammad Rifky Saputra Scania (Rifky) | Full Stack Developer",
    homeDescription:
      "Portfolio of Rifky, full name Muhammad Rifky Saputra Scania: a full stack developer from Makassar, Indonesia. See web and mobile projects, research, awards, and CV.",
    title: "Who Is Muhammad Rifky Saputra Scania? Rifky's Profile",
    heading: "Muhammad Rifky Saputra Scania",
    description:
      "Profile of Muhammad Rifky Saputra Scania (Rifky), a full stack developer from Makassar, Indonesia: education, experience, skills, projects, publications, and awards.",
    summary:
      "Muhammad Rifky Saputra Scania, who goes by Rifky and is known on GitHub as Justrifkyy, is a full stack developer from Makassar, Indonesia. Rifky is a final-year Informatics Engineering student at Universitas Muslim Indonesia (UMI) with a 4.00 GPA.",
    bio: [
      "Rifky builds web and mobile applications from the database and REST API through to the interface, mostly with Next.js, Node.js, Laravel, and Flutter. Rifky's work includes ARJUNA, a ship and aircraft sanitation inspection system for the Makassar health quarantine office; SEMPAT, a student event scheduling system; and the UKM PERISAI UMI portal.",
      "Rifky leads the Research and Technology Department at UKM PERISAI UMI, works as a backend developer at the UMI Faculty of Computer Science, and serves as a computer laboratory assistant. An earlier role was a backend developer internship at Manga Travel.",
      "In research, Rifky co-authored an article on event-driven architecture in the MATICS journal (2026). A thesis paper on static malware detection with a stacking ensemble and SHAP, with Rifky as first author, has been accepted by Jurnal Ilmiah Kursor.",
      "With a team of seven, Rifky won a Gold Prize and a Special Prize at the Seoul International Invention Fair 2024. Rifky is also a Djarum Beasiswa Plus scholarship awardee (Beswan Djarum 41).",
    ],
    factsHeading: "Quick facts",
    facts: [
      { label: "Full name", value: "Muhammad Rifky Saputra Scania" },
      { label: "Goes by", value: "Rifky" },
      { label: "Usernames", value: "Justrifkyy (GitHub), justrifkyy_ (Instagram)" },
      { label: "Occupation", value: "Full stack developer, software engineer" },
      { label: "Location", value: "Makassar, Indonesia" },
      { label: "Education", value: "Bachelor of Informatics Engineering, Universitas Muslim Indonesia (since 2023, expected April 2027)" },
      { label: "Certification", value: "Junior Web Developer, BNSP (2025)" },
      { label: "Scholarship", value: "Djarum Beasiswa Plus, Beswan Djarum 41" },
    ],
    faqHeading: "Questions about Rifky",
    faq: [
      {
        question: "Who is Muhammad Rifky Saputra Scania?",
        answer:
          "Muhammad Rifky Saputra Scania (Rifky) is a full stack developer from Makassar, Indonesia, and a final-year Informatics Engineering student at Universitas Muslim Indonesia. Rifky builds web and mobile applications and leads the Research and Technology Department at UKM PERISAI UMI.",
      },
      {
        question: "Are Rifky and Justrifkyy the same person?",
        answer:
          "Yes. Justrifkyy is the GitHub username of Muhammad Rifky Saputra Scania. The Instagram username is justrifkyy_.",
      },
      {
        question: "What are Rifky's skills?",
        answer:
          "The main ones are Next.js, React, TypeScript, Node.js, Laravel, and Flutter, with MySQL, PostgreSQL, and Firebase databases. Rifky also works with microservices, RabbitMQ, Docker, and GitHub Actions.",
      },
      {
        question: "What projects has Rifky built?",
        answer:
          "They include ARJUNA (ship and aircraft sanitation inspections for the Makassar health quarantine office), SEMPAT (microservices-based student event scheduling), the UKM PERISAI UMI portal, the Runway Finance Android app, and expert systems for shallot and mango diseases.",
      },
      {
        question: "What has Rifky published?",
        answer:
          "Rifky is the fourth author of Event-Driven Architecture for Real-Time Notification Systems in Student Environments in MATICS Vol. 18 No. 1 (2026), and the first author of a paper on static malware detection on EMBER 2018 accepted by Jurnal Ilmiah Kursor.",
      },
      {
        question: "What awards has Rifky won?",
        answer:
          "As part of a team, Rifky won a Gold Prize and a Special Prize at the Seoul International Invention Fair 2024 and 3rd place in the IICRO 2024 Business Plan Competition. Rifky was also a KMI Award 2026 finalist with the Home Workers team.",
      },
      {
        question: "How can I contact Rifky?",
        answer:
          "By email at rifky020504@gmail.com or on LinkedIn at linkedin.com/in/muh-rifky-saputra-scania. Rifky is open to full stack roles, internships, and freelance work.",
      },
    ],
    projectsTitle: "Rifky's Projects: Web, Mobile, and Expert Systems",
    projectsHeading: "Rifky's projects",
    projectsDescription:
      "Projects by Muhammad Rifky Saputra Scania: web apps, Flutter mobile apps, microservices, and expert systems, with case studies and source code.",
    scholarship: "Djarum Beasiswa Plus scholarship awardee (Beswan Djarum 41)",
    ui: {
      home: "Home",
      profile: "About Rifky",
      projects: "Projects",
      allProjects: "All projects",
      otherProjects: "Other projects",
      contact: "Get in touch",
      aboutAuthor: "Built by",
      updated: "Updated",
    },
  },
};
