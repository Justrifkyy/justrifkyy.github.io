import type { Language } from "@/lib/site";

export interface Article {
  title: string;
  journal: string;
  issn?: string;
  volume: string;
  issue: string;
  pages: string;
  date: string;
  url: string;
  /** Only DOIs that resolve on doi.org. */
  doi?: string;
  /** Authors in published order, without Rifky. */
  coAuthors: string[];
  /** Rifky's place in the author list, when the journal metadata states it. */
  position?: number;
}

/** Published articles, newest first. Details come from the journals and Crossref. */
export const articles: Article[] = [
  {
    title:
      "Pengaruh Media Hologram Fan 3D terhadap Pengetahuan, Minat, dan Ketertarikan Siswa pada Pembelajaran Tata Surya di SD Negeri Pampang",
    journal: "Jurnal Pengabdian Masyarakat - Teknologi Digital Indonesia",
    volume: "5",
    issue: "2",
    pages: "246",
    date: "2026-10-20",
    url: "https://ejournal.akakom.ac.id/index.php/JPM/article/view/2632",
    doi: "10.26798/jpm.v5i2.2632",
    coAuthors: [
      "Nahwa Kaka Saputra Anggareksa",
      "Ni’matun Nayiroh",
      "Nur Wahidah M. Rum",
      "Syabil Gema Syuhada",
      "Lilis Nur Hayati",
    ],
    position: 2,
  },
  {
    title:
      "Event-Driven Architecture for Real-Time Notification Systems in Student Environments: A Performance and Scalability Study Using the WhatsApp API",
    journal: "MATICS: Jurnal Ilmu Komputer dan Teknologi Informasi",
    issn: "2477-2550",
    volume: "18",
    issue: "1",
    pages: "59–70",
    date: "2026-03-28",
    url: "https://ejournal.uin-malang.ac.id/index.php/saintek/article/view/37878",
    doi: "10.18860/mat.v18i1.37878",
    coAuthors: ["Poetri Lestari Lokapitasari Belluano", "Abd. Majid", "Muhammad Nur Fuad"],
    position: 4,
  },
  {
    title: "Deteksi Dini Penyakit Lepra Berbasis Sistem Pakar Certainty Factor",
    journal: "Jurnal Teknik Informasi dan Komputer (Tekinkom)",
    issn: "2621-3079",
    volume: "8",
    issue: "2",
    pages: "767–773",
    date: "2025-12-31",
    url: "https://www.jurnal.murnisadar.ac.id/index.php?journal=Tekinkom&page=article&op=view&path%5B%5D=1906",
    coAuthors: ["Lilis Nur Hayati", "Irawati", "Hasriwiani Habo Abbas", "Muh. Ilyas"],
    position: 4,
  },
  {
    title:
      "Pemberdayaan Pengrajin Kana Tojeng Melalui Pemasaran E-Commerce Produk Anyaman Serat Lontara Songko Guru Desa Bontokassi",
    journal: "JPM (Jurnal Pemberdayaan Masyarakat)",
    issn: "2541-1977",
    volume: "10",
    issue: "2",
    pages: "257–265",
    date: "2025-11-30",
    url: "https://ejournal.unikama.ac.id/index.php/jpm/article/view/12742",
    doi: "10.21067/jpm.v10i2.12742",
    coAuthors: [
      "Lilis Nur Hayati",
      "Dolly Indra",
      "Asdar Djamereng",
      "Wahyu Kadri Rahmat Suat",
      "Dewi Ernita Rahma",
    ],
    position: 5,
  },
  {
    title:
      "Meningkatkan Daya Saing Pengrajin Anyaman Lontara Kana Tojeng Melalui Edukasi Penggunaan Media Sosial di Desa Bontokassi",
    journal: "Jurnal Pengabdian Masyarakat - Teknologi Digital Indonesia",
    volume: "4",
    issue: "2",
    pages: "158",
    date: "2025-10-27",
    url: "https://ejournal.akakom.ac.id/index.php/JPM/article/view/2113",
    doi: "10.26798/jpm.v4i2.2113",
    // Crossref lists duplicated names and omits Rifky, so the position is unknown.
    coAuthors: ["Lilis Nur Hayati", "Dolly Indra", "Asdar Djamereng"],
  },
  {
    title: "Pelatihan Kreatifitas Digital Menggunakan Canva Bagi Anggota Karang Taruna Parangloe",
    journal: "JPM (Jurnal Pemberdayaan Masyarakat)",
    issn: "2541-1977",
    volume: "9",
    issue: "2",
    pages: "123–130",
    date: "2024-11-29",
    url: "https://ejournal.unikama.ac.id/index.php/jpm/article/view/10601",
    coAuthors: [
      "Dolly Indra",
      "Lilis Nur Hayati",
      "Muhammad Haerdiansyah Syahnur",
      "Wahyu Kadri Rahmat Suat",
    ],
    position: 5,
  },
];

const ordinals: Record<Language, Record<number, string>> = {
  id: { 2: "kedua", 4: "keempat", 5: "kelima" },
  en: { 2: "Second", 4: "Fourth", 5: "Fifth" },
};

function authorNote(article: Article, lang: Language) {
  const lead = article.coAuthors[0];
  if (!article.position) {
    return lang === "id" ? `${lead} dkk. Rifky anggota tim penulis` : `${lead} et al. Rifky is a co-author`;
  }
  const ordinal = ordinals[lang][article.position];
  return lang === "id" ? `${lead} dkk. Rifky penulis ${ordinal}` : `${lead} et al. ${ordinal} author: Rifky`;
}

/** Articles in the shape used by the achievements section. */
export const publicationRecords = (lang: Language) =>
  articles.map((article) => ({
    title: article.title,
    meta: `${article.journal}, ${article.volume}(${article.issue}), ${article.pages}, ${article.date.slice(0, 4)}`,
    note: authorNote(article, lang),
    url: article.url,
  }));
