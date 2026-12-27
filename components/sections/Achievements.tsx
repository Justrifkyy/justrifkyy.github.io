"use client";

import React from "react";
import Image from "next/image";
import { Award, BookOpen, Copyright, ZoomIn } from "lucide-react";
import { RecordItem } from "@/data/portfolio-data";
import { useLanguage } from "@/components/providers/LanguageProvider";

export const Achievements: React.FC = () => {
  const { t } = useLanguage();
  const a = t.achievements;

  return (
    <section id="achievements" className="relative py-20 md:py-24 bg-paper border-b-4 border-ink">
      <div className="w-full max-w-[1320px] mx-auto px-4 md:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-widest bg-primary text-ink px-3 py-1 border-3 border-ink shadow-brutal-sm inline-block mb-3">
              {a.heading.label}
            </span>
            <h2 className="font-display font-extrabold uppercase text-clamp-h2 tracking-tight text-ink">
              {a.heading.text}
            </h2>
          </div>
          <p className="font-body text-sm md:text-base text-ink/80 max-w-md font-medium">
            {a.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {a.awards.map((award) => (
            <article
              key={award.id}
              className="border-4 border-ink bg-paper p-5 shadow-brutal-sm hover:shadow-brutal-md hover:-translate-y-1 transition-all duration-150"
            >
              <a
                href={award.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${a.viewButton}: ${award.title}`}
                className="group/img relative block aspect-[16/10] overflow-hidden border-3 border-ink bg-muted mb-4"
                data-cursor="link"
              >
                <Image
                  src={award.image}
                  alt={award.title}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <span className="absolute bottom-2 right-2 font-mono font-bold text-[10px] uppercase px-2 py-1 bg-primary text-ink border-2 border-ink inline-flex items-center gap-1">
                  <ZoomIn className="w-3 h-3 stroke-[2.5]" />
                  {a.viewButton}
                </span>
              </a>
              <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs font-bold text-ink/70">
                <Award className="w-4 h-4 stroke-[2.5] text-ink" />
                <span>{award.year}</span>
              </div>
              <h3 className="font-display font-black text-lg uppercase text-ink leading-snug mb-1">
                {award.title}
              </h3>
              <p className="font-mono font-bold text-xs text-ink/80 mb-2">{award.event}</p>
              <p className="font-body text-sm text-ink/80 leading-relaxed">{award.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <RecordList
            label={a.publicationsLabel}
            items={a.publications}
            headerClass="bg-accent-blue text-paper"
            icon={<BookOpen className="w-5 h-5 stroke-[2.5]" />}
          />
          <RecordList
            label={a.copyrightsLabel}
            items={a.copyrights}
            headerClass="bg-accent-pink text-ink"
            icon={<Copyright className="w-5 h-5 stroke-[2.5]" />}
          />
        </div>
      </div>
    </section>
  );
};

interface RecordListProps {
  label: string;
  items: RecordItem[];
  headerClass: string;
  icon: React.ReactNode;
}

const RecordList: React.FC<RecordListProps> = ({ label, items, headerClass, icon }) => (
  <div className="border-4 border-ink bg-paper shadow-brutal-md">
    <h3
      className={`p-4 border-b-4 border-ink font-display font-black text-lg uppercase flex items-center gap-2 ${headerClass}`}
    >
      {icon}
      {label}
    </h3>
    <ul className="divide-y-3 divide-ink">
      {items.map((item) => (
        <li key={item.title} className="p-5">
          <p className="font-display font-bold text-base text-ink leading-snug mb-2">
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-4 hover:bg-primary"
                data-cursor="link"
              >
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </p>
          <p className="font-mono font-bold text-xs text-ink/80">{item.meta}</p>
          <p className="font-body text-sm text-ink/70 mt-1">{item.note}</p>
        </li>
      ))}
    </ul>
  </div>
);
