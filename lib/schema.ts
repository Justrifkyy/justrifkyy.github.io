import { person, profileContent } from "@/data/profile-data";
import { getPortfolioData, type ProjectItem } from "@/data/portfolio-data";
import { absoluteUrl, getPath, getProjectPath, lastUpdated, siteUrl, type Language } from "@/lib/site";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const umi = {
  "@type": "CollegeOrUniversity",
  name: "Universitas Muslim Indonesia",
  url: "https://umi.ac.id",
};

function personNode(lang: Language) {
  const data = getPortfolioData(lang);
  const content = profileContent[lang];

  return {
    "@type": "Person",
    "@id": personId,
    name: person.name,
    givenName: person.givenName,
    familyName: person.familyName,
    alternateName: person.alternateNames,
    url: absoluteUrl(getPath("id", "home")),
    mainEntityOfPage: absoluteUrl(getPath(lang, "profile")),
    image: [absoluteUrl(person.photo), absoluteUrl(person.workPhoto)],
    description: content.summary,
    jobTitle: person.jobTitles,
    email: `mailto:${person.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Makassar",
      addressRegion: "Sulawesi Selatan",
      addressCountry: "ID",
    },
    affiliation: umi,
    alumniOf: { "@type": "HighSchool", name: "SMK Kebangsaan Indonesia Maros" },
    memberOf: {
      "@type": "Organization",
      name: "UKM PERISAI UMI",
      url: "https://perisaiumi.web.id",
    },
    worksFor: {
      "@type": "Organization",
      name: "Fakultas Ilmu Komputer, Universitas Muslim Indonesia",
    },
    knowsAbout: data.skills.groups.flatMap((group) => group.items),
    award: [
      ...data.achievements.awards
        .filter((award) => award.id !== "eiconcit-presenter")
        .map((award) => `${award.title}, ${award.event}`),
      content.scholarship,
    ],
    hasCredential: data.certificates.items.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item.title,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: item.issuer },
      ...(item.credentialUrl ? { url: item.credentialUrl } : {}),
    })),
    sameAs: person.sameAs,
  };
}

const websiteNode = {
  "@type": "WebSite",
  "@id": websiteId,
  url: absoluteUrl("/"),
  name: person.name,
  alternateName: ["Rifky", "Justrifkyy"],
  inLanguage: ["id", "en"],
  publisher: { "@id": personId },
};

const breadcrumbNode = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export function homeSchema(lang: Language) {
  const url = absoluteUrl(getPath(lang, "home"));
  return graph(personNode(lang), websiteNode, {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: profileContent[lang].homeTitle,
    description: profileContent[lang].homeDescription,
    inLanguage: lang,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    dateModified: lastUpdated,
  });
}

export function profileSchema(lang: Language) {
  const content = profileContent[lang];
  const url = absoluteUrl(getPath(lang, "profile"));
  const articles = getPortfolioData(lang).achievements.publications;

  return graph(
    personNode(lang),
    websiteNode,
    {
      "@type": "ProfilePage",
      "@id": `${url}#webpage`,
      url,
      name: content.title,
      description: content.description,
      inLanguage: lang,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      dateModified: lastUpdated,
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: lang,
      mainEntity: content.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    ...articles
      .filter((article) => article.url)
      .map((article) => ({
        "@type": "ScholarlyArticle",
        headline: article.title,
        name: article.title,
        url: article.url,
        sameAs: article.url,
        datePublished: "2026",
        isPartOf: { "@type": "Periodical", name: "MATICS" },
        contributor: { "@id": personId },
      })),
    breadcrumbNode([
      { name: content.ui.home, path: getPath(lang, "home") },
      { name: content.ui.profile, path: getPath(lang, "profile") },
    ])
  );
}

export function projectsSchema(lang: Language) {
  const content = profileContent[lang];
  const url = absoluteUrl(getPath(lang, "projects"));

  return graph(
    personNode(lang),
    websiteNode,
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: content.projectsTitle,
      description: content.projectsDescription,
      inLanguage: lang,
      isPartOf: { "@id": websiteId },
      author: { "@id": personId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: getPortfolioData(lang).projects.items.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: absoluteUrl(getProjectPath(lang, project.id)),
        })),
      },
    },
    breadcrumbNode([
      { name: content.ui.home, path: getPath(lang, "home") },
      { name: content.ui.projects, path: getPath(lang, "projects") },
    ])
  );
}

export function projectSchema(lang: Language, project: ProjectItem) {
  const content = profileContent[lang];
  const path = getProjectPath(lang, project.id);
  const { liveUrl, repoUrl } = project.caseStudy;

  return graph(
    personNode(lang),
    websiteNode,
    {
      "@type": repoUrl ? "SoftwareSourceCode" : "CreativeWork",
      "@id": `${absoluteUrl(path)}#project`,
      name: project.title,
      description: project.description,
      url: absoluteUrl(path),
      image: absoluteUrl(project.thumbnail),
      inLanguage: lang,
      keywords: project.tags.join(", "),
      author: { "@id": personId },
      ...(repoUrl ? { codeRepository: repoUrl } : {}),
      ...(liveUrl ? { sameAs: liveUrl } : {}),
    },
    breadcrumbNode([
      { name: content.ui.home, path: getPath(lang, "home") },
      { name: content.ui.projects, path: getPath(lang, "projects") },
      { name: project.title, path },
    ])
  );
}
