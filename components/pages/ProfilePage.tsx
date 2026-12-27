import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { BrutalistButton } from "@/components/ui/BrutalistButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPortfolioData } from "@/data/portfolio-data";
import { person, profileContent } from "@/data/profile-data";
import { profileSchema } from "@/lib/schema";
import { getPath, getProjectPath, lastUpdated, type Language } from "@/lib/site";

const headingClass = "font-display font-extrabold text-2xl md:text-4xl uppercase tracking-tight mb-6";

export const ProfilePage = ({ lang }: { lang: Language }) => {
  const content = profileContent[lang];
  const data = getPortfolioData(lang);
  const updated = new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(lastUpdated)
  );

  return (
    <PageShell crumbs={[{ name: content.ui.home, path: getPath(lang, "home") }, { name: content.ui.profile }]}>
      <JsonLd data={profileSchema(lang)} />

      <article className="space-y-16">
        <header className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-10 items-start">
          <div>
            <h1 className="font-display font-extrabold uppercase tracking-tight text-4xl md:text-6xl leading-[0.95] mb-6">
              {content.heading}
            </h1>
            <p className="font-body text-lg md:text-xl leading-relaxed font-medium mb-6">{content.summary}</p>
            <div className="flex flex-wrap gap-4">
              <BrutalistButton href={`${getPath(lang, "home")}#contact`} size="sm">
                {content.ui.contact}
              </BrutalistButton>
              <BrutalistButton href={getPath(lang, "projects")} variant="outline" size="sm">
                {content.ui.allProjects}
              </BrutalistButton>
            </div>
          </div>
          <Image
            src={person.photo}
            alt={`${person.name} (Rifky), full stack developer`}
            width={800}
            height={1200}
            priority
            className="w-full max-w-[280px] aspect-[4/5] object-cover border-4 border-ink shadow-brutal-md"
          />
        </header>

        <section className="space-y-4 font-body text-base md:text-lg leading-relaxed max-w-[70ch]">
          {content.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section>
          <h2 className={headingClass}>{content.factsHeading}</h2>
          <dl className="border-4 border-ink shadow-brutal-md divide-y-3 divide-ink">
            {content.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-6 p-4">
                <dt className="font-mono font-bold text-sm">{fact.label}</dt>
                <dd className="font-body">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={headingClass}>{data.experience.heading.text}</h2>
          <ul className="space-y-6">
            {data.experience.items.map((item) => (
              <li key={`${item.title}-${item.org}`} className="border-l-8 border-primary pl-5">
                <h3 className="font-display font-bold text-xl">
                  {item.title}, {item.org}
                </h3>
                <p className="font-mono text-xs font-bold my-1">{item.period}</p>
                <p className="font-body leading-relaxed max-w-[70ch]">{item.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={headingClass}>{content.ui.projects}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {data.projects.items.map((project) => (
              <li key={project.id}>
                <Link
                  href={getProjectPath(lang, project.id)}
                  className="font-display font-bold text-lg underline decoration-2 underline-offset-4 hover:bg-primary"
                >
                  {project.title}
                </Link>
                <p className="font-body text-sm mt-1">{project.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={headingClass}>{data.achievements.heading.text}</h2>
          <ul className="space-y-3 font-body list-disc pl-5">
            {data.achievements.awards.map((award) => (
              <li key={award.id}>
                <strong>{award.title}</strong>, {award.event}. {award.detail}
              </li>
            ))}
            <li>{content.scholarship}</li>
            {data.achievements.publications.map((item) => (
              <li key={item.title}>
                {item.url ? (
                  <a href={item.url} className="underline underline-offset-4 hover:bg-primary">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
                . {item.meta}. {item.note}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={headingClass}>{content.faqHeading}</h2>
          <div className="space-y-6 max-w-[70ch]">
            {content.faq.map((item) => (
              <div key={item.question}>
                <h3 className="font-display font-bold text-xl mb-1">{item.question}</h3>
                <p className="font-body leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="font-mono text-sm space-y-3">
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            {data.contact.socials.map((social) => (
              <a
                key={social.url}
                href={social.url}
                rel="me noopener noreferrer"
                target="_blank"
                className="font-bold underline underline-offset-4 hover:bg-primary"
              >
                {social.label}
              </a>
            ))}
            <a href={`mailto:${person.email}`} className="font-bold underline underline-offset-4 hover:bg-primary">
              {person.email}
            </a>
          </p>
          <p>
            {content.ui.updated}: <time dateTime={lastUpdated}>{updated}</time>
          </p>
        </footer>
      </article>
    </PageShell>
  );
};
