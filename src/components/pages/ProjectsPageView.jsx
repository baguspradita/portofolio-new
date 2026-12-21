import JsonLd from "@/components/JsonLd";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { buildProjectsPageSchema } from "@/lib/i18n/schema";
import { getUiDictionary } from "@/lib/i18n/ui";
import { getPublishedProjects } from "@/lib/projects";

export default function ProjectsPageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);
  const dict = getUiDictionary(activeLocale);
  const projects = getPublishedProjects(content.projects);

  return (
    <main id="main-content" className="route-enter">
      <JsonLd data={buildProjectsPageSchema(activeLocale)} />
      <ProjectsCatalog
        projects={projects}
        locale={activeLocale}
        ui={dict.projectsCatalog}
        cardUi={dict.projectCard}
        fallbackLabels={dict.projects.fallbackLabels}
        navLoadingLabel={dict.navbar.loadingPage}
      />
    </main>
  );
}