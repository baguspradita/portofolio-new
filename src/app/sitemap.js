import { defaultContent } from "@/lib/default-content";
import { SUPPORTED_LOCALES, getLocaleAlternates } from "@/lib/i18n/config";
import { getPublishedProjects } from "@/lib/projects";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/projects", priority: 0.9 },
  { path: "/experience", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
];
const PROJECT_DETAIL_PRIORITY = 0.8;
const DEFAULT_CHANGE_FREQUENCY = "monthly";

export default function sitemap() {
  const publishedProjects = getPublishedProjects(
    defaultContent.projects
  ).filter((project) => typeof project?.slug === "string" && project.slug.trim());

  const projectRoutes = publishedProjects.map((project) => ({
    path: `/projects/${project.slug.trim()}`,
    priority: PROJECT_DETAIL_PRIORITY,
  }));

  const allRoutes = [...STATIC_ROUTES, ...projectRoutes];

  return allRoutes.flatMap(({ path, priority }) =>
    SUPPORTED_LOCALES.map((locale) => {
      const alternates = getLocaleAlternates(path, locale);
      return {
        url: alternates.canonical,
        changeFrequency: DEFAULT_CHANGE_FREQUENCY,
        priority,
        alternates: {
          languages: alternates.languages,
        },
      };
    })
  );
}
