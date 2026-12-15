import ProjectsPageView from "@/components/pages/ProjectsPageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("projects", "/projects", "id");

export default function ProjectsPage() {
  return <ProjectsPageView locale="id" />;
}
