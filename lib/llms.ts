import { person, profileContent } from "@/data/profile-data";
import { portfolioDataEn as data } from "@/data/portfolio-data";
import { absoluteUrl, getPath, getProjectPath, lastUpdated } from "@/lib/site";

const content = profileContent.en;
const lines = (items: string[]) => items.join("\n");

const header = `# ${person.name} (Rifky)

> ${content.summary}

Last updated: ${lastUpdated}

- Also known as: ${person.alternateNames.join("; ")}
- Email: ${person.email}
- Website: ${absoluteUrl("/")}
${lines(person.sameAs.map((url) => `- Profile: ${url}`))}`;

const experience = `## Experience and education

- **Backend Developer**, Faculty of Computer Science, Universitas Muslim Indonesia
${lines(data.experience.items.map((item) => `- **${item.title}**, ${item.org} (${item.period}): ${item.summary}`))}`;

const awards = `## Awards and scholarship

${lines(data.achievements.awards.map((item) => `- **${item.title}**, ${item.event}: ${item.detail}`))}
- ${content.scholarship}`;

const research = `## Publications

${lines(data.achievements.publications.map((item) => `- ${item.title}. ${item.meta}. ${item.note}${item.url ? ` ${item.url}` : ""}`))}

## Software copyrights

${lines(data.achievements.copyrights.map((item) => `- ${item.title} (${item.meta}). ${item.note}`))}`;

/** Short index: who Rifky is and where to read more. */
export const llmsIndex = `${header}

## Pages

- [Profile and FAQ (English)](${absoluteUrl(getPath("en", "profile"))}): ${content.description}
- [Profil dan tanya jawab (Bahasa Indonesia)](${absoluteUrl(getPath("id", "profile"))}): ${profileContent.id.description}
- [Portfolio home (English)](${absoluteUrl(getPath("en", "home"))}): ${content.homeDescription}
- [All projects](${absoluteUrl(getPath("en", "projects"))}): ${content.projectsDescription}

## Projects

${lines(data.projects.items.map((item) => `- [${item.title}](${absoluteUrl(getProjectPath("en", item.id))}): ${item.description}`))}

## Documents

${lines(data.downloads.items.flatMap((doc) => doc.files.map((file) => `- [${doc.name}, ${file.label} (PDF)](${absoluteUrl(file.href)})`)))}

## Optional

- [Full text version](${absoluteUrl("/llms-full.txt")}): the complete profile in one file
`;

/** Everything on the site in one Markdown file. */
export const llmsFull = `${header}

## About

${content.bio.join("\n\n")}

## Quick facts

${lines(content.facts.map((fact) => `- ${fact.label}: ${fact.value}`))}

${experience}

## Skills

${lines(data.skills.groups.map((group) => `- ${group.title}: ${group.items.join(", ")}`))}

## Projects

${data.projects.items
  .map((item) => {
    const study = item.caseStudy;
    return lines([
      `### ${item.title}`,
      "",
      item.description,
      "",
      `- Page: ${absoluteUrl(getProjectPath("en", item.id))}`,
      `- Status: ${item.status}`,
      `- Problem: ${study.masalah}`,
      `- Role: ${study.peran}`,
      `- Process: ${study.proses}`,
      `- Tools: ${study.tools}`,
      `- Result: ${study.hasil}`,
      ...(study.liveUrl ? [`- Live: ${study.liveUrl}`] : []),
      ...(study.repoUrl ? [`- Repository: ${study.repoUrl}`] : []),
    ]);
  })
  .join("\n\n")}

${awards}

${research}

## Certifications

${lines(data.certificates.items.map((item) => `- ${item.title}, ${item.issuer} (${item.year})${item.credentialUrl ? `: ${item.credentialUrl}` : ""}`))}

## FAQ

${content.faq.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## Ringkasan (Bahasa Indonesia)

${profileContent.id.summary}

${profileContent.id.bio.join("\n\n")}
`;
