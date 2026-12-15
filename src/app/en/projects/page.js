import ProjectsPageView from "@/components/pages/ProjectsPageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("projects", "/projects", "en");

export default function EnProjectsPage() {
  return <ProjectsPageView locale="en" />;
}