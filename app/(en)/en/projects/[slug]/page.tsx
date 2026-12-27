import { ProjectPage } from "@/components/pages/ProjectPage";
import { projectMetadata, projectParams } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps) {
  return projectMetadata("en", (await params).slug);
}

export default async function Page({ params }: PageProps) {
  return <ProjectPage lang="en" id={(await params).slug} />;
}
