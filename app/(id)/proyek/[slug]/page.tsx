import { ProjectPage } from "@/components/pages/ProjectPage";
import { projectMetadata, projectParams } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps) {
  return projectMetadata("id", (await params).slug);
}

export default async function Page({ params }: PageProps) {
  return <ProjectPage lang="id" id={(await params).slug} />;
}
