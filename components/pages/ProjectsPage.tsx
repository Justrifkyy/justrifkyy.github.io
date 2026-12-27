import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPortfolioData } from "@/data/portfolio-data";
import { profileContent } from "@/data/profile-data";
import { projectsSchema } from "@/lib/schema";
import { getPath, getProjectPath, type Language } from "@/lib/site";

export const ProjectsPage = ({ lang }: { lang: Language }) => {
  const content = profileContent[lang];

  return (
    <PageShell crumbs={[{ name: content.ui.home, path: getPath(lang, "home") }, { name: content.ui.projects }]}>
      <JsonLd data={projectsSchema(lang)} />
      <h1 className="font-display font-extrabold uppercase tracking-tight text-4xl md:text-6xl leading-[0.95] mb-6">
        {content.projectsHeading}
      </h1>
      <p className="font-body text-lg leading-relaxed max-w-[65ch] mb-12">{content.projectsDescription}</p>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {getPortfolioData(lang).projects.items.map((project) => (
          <li key={project.id} className="border-4 border-ink shadow-brutal-md">
            <Link href={getProjectPath(lang, project.id)} className="group block h-full" data-cursor="project">
              <Image
                src={project.thumbnail}
                alt={project.title}
                width={960}
                height={600}
                className="w-full aspect-[16/10] object-cover object-top border-b-4 border-ink"
              />
              <div className="p-5">
                <h2 className="font-display font-black text-xl uppercase leading-tight mb-2 group-hover:underline decoration-4 underline-offset-4">
                  {project.title}
                </h2>
                <p className="font-body text-base">{project.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
};
