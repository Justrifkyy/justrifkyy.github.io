import type { Metadata } from "next";
import { person, profileContent } from "@/data/profile-data";
import { getPortfolioData } from "@/data/portfolio-data";
import {
  absoluteUrl,
  getLanguagePaths,
  getPath,
  getProjectPath,
  siteUrl,
  type Language,
} from "@/lib/site";

/** Public Search Console code. A new domain needs its own code. */
const googleVerification =
  process.env.GOOGLE_SITE_VERIFICATION || "UC2Uxh3OyDaJI8hrdTPNqm9HYe9Q8f1ps-Rb8aX3Xlg";

interface PageMetadataInput {
  lang: Language;
  path: string;
  title: string;
  description: string;
  image: string;
  type?: "profile" | "website" | "article";
}

function buildMetadata({ lang, path, title, description, image, type = "website" }: PageMetadataInput): Metadata {
  const alternates = getLanguagePaths(path);
  const url = absoluteUrl(path);
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  const shared = {
    title,
    description,
    url,
    siteName: person.name,
    locale: lang === "id" ? "id_ID" : "en_US",
    alternateLocale: lang === "id" ? ["en_US"] : ["id_ID"],
    images,
  };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: person.name,
    authors: [{ name: person.name, url: absoluteUrl(getPath(lang, "profile")) }],
    creator: person.name,
    publisher: person.name,
    alternates: {
      canonical: url,
      languages: {
        id: absoluteUrl(alternates.id),
        en: absoluteUrl(alternates.en),
        "x-default": absoluteUrl(alternates.id),
      },
    },
    openGraph:
      type === "profile"
        ? {
            ...shared,
            type,
            firstName: person.givenName,
            lastName: person.familyName,
            username: "Justrifkyy",
          }
        : type === "article"
          ? { ...shared, type, authors: [absoluteUrl(getPath(lang, "profile"))] }
          : { ...shared, type },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    verification: {
      google: googleVerification,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    icons: {
      icon: [{ url: "/logo-icon.svg", type: "image/svg+xml" }],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.json",
  };
}

export const homeMetadata = (lang: Language) =>
  buildMetadata({
    lang,
    path: getPath(lang, "home"),
    title: profileContent[lang].homeTitle,
    description: profileContent[lang].homeDescription,
    image: `/images/og/home-${lang}.jpg`,
  });

export const profileMetadata = (lang: Language) =>
  buildMetadata({
    lang,
    path: getPath(lang, "profile"),
    title: profileContent[lang].title,
    description: profileContent[lang].description,
    image: `/images/og/home-${lang}.jpg`,
    type: "profile",
  });

export const projectsMetadata = (lang: Language) =>
  buildMetadata({
    lang,
    path: getPath(lang, "projects"),
    title: profileContent[lang].projectsTitle,
    description: profileContent[lang].projectsDescription,
    image: `/images/og/home-${lang}.jpg`,
  });

export function projectMetadata(lang: Language, id: string): Metadata {
  const project = getPortfolioData(lang).projects.items.find((item) => item.id === id);
  if (!project) return {};
  return buildMetadata({
    lang,
    path: getProjectPath(lang, id),
    title: `${project.title} | Rifky`,
    description: project.description,
    image: `/images/og/${id}-${lang}.jpg`,
    type: "article",
  });
}

export const projectParams = () =>
  getPortfolioData("id").projects.items.map((project) => ({ slug: project.id }));
