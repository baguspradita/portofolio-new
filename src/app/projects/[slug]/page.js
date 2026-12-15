import ProjectDetailPageView from "@/components/pages/ProjectDetailPageView";
import { getLocalizedContent } from "@/lib/i18n/content";
import { buildProjectMetadata } from "@/lib/i18n/metadata";
import { getPublishedProjects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects(getLocalizedContent("id").projects)
    .filter((project) => typeof project?.slug === "string" && project.slug)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildProjectMetadata(slug, "id");
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  return <ProjectDetailPageView slug={slug} locale="id" />;
}
