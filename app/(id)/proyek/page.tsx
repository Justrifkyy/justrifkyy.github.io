import { ProjectsPage } from "@/components/pages/ProjectsPage";
import { projectsMetadata } from "@/lib/metadata";

export const metadata = projectsMetadata("id");

export default function Page() {
  return <ProjectsPage lang="id" />;
}
