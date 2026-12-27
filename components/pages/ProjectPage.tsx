import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { BrutalistButton } from "@/components/ui/BrutalistButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPortfolioData } from "@/data/portfolio-data";
import { person, profileContent } from "@/data/profile-data";
import { projectSchema } from "@/lib/schema";
import { getPath, getProjectPath, type Language } from "@/lib/site";

const withoutNumber = (label: string) => label.split(" / ").slice(1).join(" / ") || label;

export const ProjectPage = ({ lang, id }: { lang: Language; id: string }) => {
  const content = profileContent[lang];
  const { items, modal } = getPortfolioData(lang).projects;
  const project = items.find((item) => item.id === id);
  if (!project) notFound();

  const study = project.caseStudy;
  const sections = [
    { heading: modal.problem, text: study.masalah },
    { heading: modal.role, text: study.peran },
    { heading: modal.process, text: study.proses },
    { heading: modal.tools, text: study.tools },
    { heading: modal.result, text: study.hasil },
  ];

  return (
    <PageShell
      crumbs={[
        { name: content.ui.home, path: getPath(lang, "home") },
        { name: content.ui.projects, path: getPath(lang, "projects") },
        { name: project.title },
      ]}
    >
      <JsonLd data={projectSchema(lang, project)} />
      <article>
        <h1 className="font-display font-extrabold uppercase tracking-tight text-3xl md:text-5xl leading-none mb-5">
          {project.title}
        </h1>
        <p className="font-body text-lg md:text-xl leading-relaxed max-w-[65ch] mb-4">{project.description}</p>
        <p className="font-mono text-sm mb-8">
          {content.ui.aboutAuthor}{" "}
          <Link
            href={getPath(lang, "profile")}
            rel="author"
            className="font-bold underline underline-offset-4 hover:bg-primary"
          >
            {person.name}
          </Link>
        </p>

        <Image
          src={project.thumbnail}
          alt={project.title}
          width={1280}
          height={800}
          priority
          className="w-full aspect-[16/10] object-cover object-top border-4 border-ink shadow-brutal-md mb-12"
        />

        <div className="space-y-8 max-w-[70ch]">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display font-bold text-xl uppercase mb-2">{withoutNumber(section.heading)}</h2>
              <p className="font-body text-base md:text-lg leading-relaxed">{section.text}</p>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mt-10">
          {study.liveUrl && (
            <BrutalistButton href={study.liveUrl} target="_blank" rel="noopener noreferrer">
              {modal.visitLive}
            </BrutalistButton>
          )}
          {study.repoUrl && (
            <BrutalistButton href={study.repoUrl} target="_blank" rel="noopener noreferrer" variant="outline">
              {modal.viewGithub}
            </BrutalistButton>
          )}
        </div>
      </article>

      <aside className="mt-16 pt-10 border-t-4 border-ink">
        <h2 className="font-display font-extrabold text-2xl uppercase mb-5">{content.ui.otherProjects}</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 font-body">
          {items
            .filter((item) => item.id !== id)
            .map((item) => (
              <li key={item.id}>
                <Link
                  href={getProjectPath(lang, item.id)}
                  className="font-medium underline underline-offset-4 hover:bg-primary"
                >
                  {item.title}
                </Link>
              </li>
            ))}
        </ul>
      </aside>
    </PageShell>
  );
};
