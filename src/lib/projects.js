import { defaultContent } from "@/lib/default-content";
import { getSafeHttpUrl } from "@/lib/utils";

export function getPublishedProjects(projects = defaultContent.projects) {
  const list = Array.isArray(projects) ? projects : defaultContent.projects;
  return list.filter((project) => project?.is_published !== false);
}

export function getProjectBySlug(slug, projects = defaultContent.projects) {
  if (typeof slug !== "string" || !slug.trim()) {
    return null;
  }
  const normalized = slug.trim().toLowerCase();
  return (
    getPublishedProjects(projects).find(
      (project) => typeof project?.slug === "string" && project.slug.toLowerCase() === normalized
    ) ?? null
  );
}

export function resolveRepoLinks(project) {
  if (Array.isArray(project?.repos) && project.repos.length > 0) {
    return project.repos
      .map((repo) => {
        const safeUrl = getSafeHttpUrl(repo?.url);
        if (!safeUrl) return null;
        return {
          label:
            typeof repo?.label === "string" && repo.label.trim()
              ? repo.label.trim()
              : "Code",
          url: safeUrl,
        };
      })
      .filter(Boolean);
  }

  const backendUrl = getSafeHttpUrl(project?.github_backend_url);
  const frontendUrl = getSafeHttpUrl(project?.github_frontend_url);
  if (backendUrl || frontendUrl) {
    return [
      backendUrl ? { label: "Backend", url: backendUrl } : null,
      frontendUrl ? { label: "Frontend", url: frontendUrl } : null,
    ].filter(Boolean);
  }

  const singleUrl = getSafeHttpUrl(project?.github_url);
  return singleUrl ? [{ label: "Code", url: singleUrl }] : [];
}

export function resolveDemoLink(project) {
  const url = getSafeHttpUrl(project?.demo_url);
  if (!url) return null;
  const label =
    typeof project?.demo_label === "string" && project.demo_label.trim()
      ? project.demo_label.trim()
      : "Demo";
  return { label, url };
}
