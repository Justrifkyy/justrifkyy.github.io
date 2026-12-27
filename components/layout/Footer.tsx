"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { BrutalistButton } from "../ui/BrutalistButton";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { profileContent } from "@/data/profile-data";
import { getPath, getProjectPath } from "@/lib/site";
import { BrandLogo } from "../ui/BrandLogo";

export const Footer: React.FC = () => {
  const { t, lang } = useLanguage();
  const { ui } = profileContent[lang];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-paper border-t-4 border-ink py-10">
      {/* Links to every page, so visitors and crawlers can reach them all */}
      <nav
        aria-label={lang === "id" ? "Navigasi footer" : "Footer navigation"}
        className="w-full max-w-[1320px] mx-auto px-4 md:px-8 mb-10 pb-8 border-b-3 border-ink"
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 font-body text-sm">
          {[
            { label: ui.profile, href: getPath(lang, "profile") },
            { label: ui.allProjects, href: getPath(lang, "projects") },
            ...t.projects.items.map((project) => ({
              label: project.title,
              href: getProjectPath(lang, project.id),
            })),
          ].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="underline underline-offset-4 hover:bg-primary" data-cursor="link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="w-full max-w-[1320px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand Logo & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <BrandLogo size="sm" withTag={false} />
          <span className="hidden sm:inline font-mono text-ink/40">|</span>
          <span className="font-mono font-bold text-xs md:text-sm uppercase text-ink">
            {t.footer.left}
          </span>
        </div>

        {/* Center: Tech note */}
        <div className="font-mono text-xs md:text-sm text-ink/80 text-center">
          {t.footer.center}
        </div>

        {/* Right: Scroll to top */}
        <div>
          <BrutalistButton
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            icon={<ArrowUp className="w-4 h-4 stroke-[3]" />}
          >
            {t.footer.right}
          </BrutalistButton>
        </div>

      </div>
    </footer>
  );
};
