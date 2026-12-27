export type Language = "id" | "en";
export type PageKey = "home" | "profile" | "projects";

/** Canonical address. Set NEXT_PUBLIC_SITE_URL when moving to a custom domain. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://justrifkyy-github-io.vercel.app"
).replace(/\/+$/, "");

/** Update when the content changes; used by the sitemap and structured data. */
export const lastUpdated = "2026-12-28";

export const languages: Language[] = ["id", "en"];

const paths: Record<Language, Record<PageKey, string>> = {
  id: { home: "/", profile: "/tentang", projects: "/proyek" },
  en: { home: "/en", profile: "/en/about", projects: "/en/projects" },
};

export const getPath = (lang: Language, page: PageKey) => paths[lang][page];

export const getProjectPath = (lang: Language, id: string) => `${paths[lang].projects}/${id}`;

export const absoluteUrl = (path: string) => (path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`);

/** Finds the same page in both languages; unknown pages fall back to the home pages. */
export function getLanguagePaths(pathname: string): Record<Language, string> {
  const current = pathname.replace(/\/+$/, "") || "/";
  for (const lang of languages) {
    for (const page of ["home", "profile", "projects"] as const) {
      if (current === paths[lang][page]) return { id: paths.id[page], en: paths.en[page] };
    }
    const prefix = `${paths[lang].projects}/`;
    if (current.startsWith(prefix)) {
      const id = current.slice(prefix.length);
      return { id: getProjectPath("id", id), en: getProjectPath("en", id) };
    }
  }
  return { id: paths.id.home, en: paths.en.home };
}
