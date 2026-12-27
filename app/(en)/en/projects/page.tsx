import { ProjectsPage } from "@/components/pages/ProjectsPage";
import { projectsMetadata } from "@/lib/metadata";

export const metadata = projectsMetadata("en");

export default function Page() {
  return <ProjectsPage lang="en" />;
}
