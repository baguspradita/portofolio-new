import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getSafeHttpUrl } from "@/lib/utils";

export const FALLBACK_LINK_LABELS = {
  id: {
    code: "Kode",
    backend: "Backend",
    frontend: "Frontend",
    demo: "Demo",
  },
  en: {
    code: "Code",
    backend: "Backend",
    frontend: "Frontend",
    demo: "Demo",
  },
};

function resolveFallbackLabels(localeOrFallbackLabels = DEFAULT_LOCALE) {
  if (
    localeOrFallbackLabels &&
    typeof localeOrFallbackLabels === "object" &&
    !Array.isArray(localeOrFallbackLabels)
  ) {
    const defaults = FALLBACK_LINK_LABELS[DEFAULT_LOCALE];
    return {
      code: localeOrFallbackLabels.code || defaults.code,
      backend: localeOrFallbackLabels.backend || defaults.backend,
      frontend: localeOrFallbackLabels.frontend || defaults.frontend,
      demo: localeOrFallbackLabels.demo || defaults.demo,
    };
  }

  const locale = normalizeLocale(localeOrFallbackLabels);
  return FALLBACK_LINK_LABELS[locale] ?? FALLBACK_LINK_LABELS[DEFAULT_LOCALE];
}

export function getPublishedProjects(projects = []) {
  const list = Array.isArray(projects) ? projects : [];
  return list.filter((project) => project?.is_published !== false);
}

export function getProjectBySlug(slug, projects = []) {
  if (typeof slug !== "string" || !slug.trim()) {
    return null;
  }
  const normalized = slug.trim().toLowerCase();
  return (
    getPublishedProjects(projects).find(
      (project) =>
        typeof project?.slug === "string" &&
        project.slug.toLowerCase() === normalized
    ) ?? null
  );
}

export function resolveRepoLinks(project, localeOrFallbackLabels = DEFAULT_LOCALE) {
  const fallbackLabels = resolveFallbackLabels(localeOrFallbackLabels);

  if (Array.isArray(project?.repos) && project.repos.length > 0) {
    return project.repos
      .map((repo) => {
        const safeUrl = getSafeHttpUrl(repo?.url);
        if (!safeUrl) return null;
        return {
          label:
            typeof repo?.label === "string" && repo.label.trim()
              ? repo.label.trim()
              : fallbackLabels.code,
          url: safeUrl,
        };
      })
      .filter(Boolean);
  }

  const backendUrl = getSafeHttpUrl(project?.github_backend_url);
  const frontendUrl = getSafeHttpUrl(project?.github_frontend_url);
  if (backendUrl || frontendUrl) {
    return [
      backendUrl ? { label: fallbackLabels.backend, url: backendUrl } : null,
      frontendUrl ? { label: fallbackLabels.frontend, url: frontendUrl } : null,
    ].filter(Boolean);
  }

  const singleUrl = getSafeHttpUrl(project?.github_url);
  return singleUrl ? [{ label: fallbackLabels.code, url: singleUrl }] : [];
}

export function resolveDemoLink(project, localeOrFallbackLabels = DEFAULT_LOCALE) {
  const url = getSafeHttpUrl(project?.demo_url);
  if (!url) return null;
  const fallbackLabels = resolveFallbackLabels(localeOrFallbackLabels);
  const label =
    typeof project?.demo_label === "string" && project.demo_label.trim()
      ? project.demo_label.trim()
      : fallbackLabels.demo;
  return { label, url };
}
