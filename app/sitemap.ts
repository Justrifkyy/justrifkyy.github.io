import type { MetadataRoute } from "next";
import { person } from "@/data/profile-data";
import { portfolioDataId } from "@/data/portfolio-data";
import { absoluteUrl, getPath, getProjectPath, languages, lastUpdated, type Language } from "@/lib/site";

export const dynamic = "force-static";

function entries(pathFor: (lang: Language) => string, images: string[] = []): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      id: absoluteUrl(pathFor("id")),
      en: absoluteUrl(pathFor("en")),
      "x-default": absoluteUrl(pathFor("id")),
    },
  };
  return languages.map((lang) => ({
    url: absoluteUrl(pathFor(lang)),
    lastModified: lastUpdated,
    alternates,
    images: images.map(absoluteUrl),
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entries((lang) => getPath(lang, "home"), [person.photo, person.workPhoto]),
    ...entries((lang) => getPath(lang, "profile"), [person.photo]),
    ...entries((lang) => getPath(lang, "projects")),
    ...portfolioDataId.projects.items.flatMap((project) =>
      entries((lang) => getProjectPath(lang, project.id), [project.thumbnail])
    ),
  ];
}
