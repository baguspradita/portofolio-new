import { defaultContent } from "@/lib/default-content";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { contentId } from "@/lib/i18n/content-id";

function mergeProject(project, overlay) {
  const baseRepos = Array.isArray(project.repos)
    ? project.repos.map((repo) => ({ ...repo }))
    : undefined;

  if (!overlay) {
    return {
      ...project,
      highlights: Array.isArray(project.highlights)
        ? [...project.highlights]
        : undefined,
      tech_stack: Array.isArray(project.tech_stack)
        ? [...project.tech_stack]
        : [],
      ...(baseRepos ? { repos: baseRepos } : {}),
    };
  }

  const { repoLabels, ...translatableFields } = overlay;
  const mergedRepos = baseRepos
    ? baseRepos.map((repo, idx) => {
        const translatedLabel = Array.isArray(repoLabels)
          ? repoLabels[idx]
          : repoLabels && typeof repoLabels === "object"
            ? repoLabels[repo.label]
            : undefined;
        return {
          label:
            typeof translatedLabel === "string" && translatedLabel.trim()
              ? translatedLabel
              : repo.label,
          url: repo.url,
        };
      })
    : undefined;

  return {
    ...project,
    ...translatableFields,
    id: project.id,
    slug: project.slug,
    project_type: project.project_type,
    tech_stack: Array.isArray(project.tech_stack)
      ? [...project.tech_stack]
      : [],
    ...(mergedRepos ? { repos: mergedRepos } : {}),
    ...(Object.prototype.hasOwnProperty.call(project, "github_url")
      ? { github_url: project.github_url }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(project, "github_backend_url")
      ? { github_backend_url: project.github_backend_url }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(project, "github_frontend_url")
      ? { github_frontend_url: project.github_frontend_url }
      : {}),
    demo_url: project.demo_url,
    media_url: project.media_url,
    is_published: project.is_published,
    sort_order: project.sort_order,
    highlights: Array.isArray(translatableFields.highlights)
      ? [...translatableFields.highlights]
      : Array.isArray(project.highlights)
        ? [...project.highlights]
        : undefined,
  };
}

function mergeExperience(item, overlay) {
  const baseSummary = Array.isArray(item.summary) ? [...item.summary] : undefined;
  const baseTags = Array.isArray(item.tags) ? [...item.tags] : undefined;
  const baseRelated = Array.isArray(item.relatedProjects)
    ? item.relatedProjects.map((proj) => ({ ...proj }))
    : undefined;

  if (!overlay) {
    return {
      ...item,
      ...(baseSummary ? { summary: baseSummary } : {}),
      ...(baseTags ? { tags: baseTags } : {}),
      ...(baseRelated ? { relatedProjects: baseRelated } : {}),
    };
  }

  return {
    ...item,
    ...overlay,
    id: item.id,
    is_placeholder: item.is_placeholder,
    ...(Object.prototype.hasOwnProperty.call(item, "is_current")
      ? { is_current: item.is_current }
      : {}),
    summary: Array.isArray(overlay.summary)
      ? [...overlay.summary]
      : baseSummary,
    tags: Array.isArray(overlay.tags) ? [...overlay.tags] : baseTags,
    ...(baseRelated ? { relatedProjects: baseRelated } : {}),
  };
}

export function getLocalizedContent(locale = DEFAULT_LOCALE) {
  if (normalizeLocale(locale) === "en") {
    return defaultContent;
  }

  return {
    profile: {
      ...defaultContent.profile,
      ...contentId.profile,
      id: defaultContent.profile.id,
      brand_handle: defaultContent.profile.brand_handle,
      full_name: defaultContent.profile.full_name,
      display_name: defaultContent.profile.display_name,
      is_available: defaultContent.profile.is_available,
      contact_email: defaultContent.profile.contact_email,
      location: defaultContent.profile.location,
      cv_url: defaultContent.profile.cv_url,
      avatar_url: defaultContent.profile.avatar_url,
    },
    focusAreas: defaultContent.focusAreas.map((area) => {
      const overlay = contentId.focusAreas[area.id];
      return {
        ...area,
        ...(overlay ?? {}),
        id: area.id,
        icon_key: area.icon_key,
        sort_order: area.sort_order,
      };
    }),
    skillCategories: defaultContent.skillCategories.map((category) => {
      const overlay = contentId.skillCategories[category.id];
      return {
        ...category,
        ...(overlay ?? {}),
        id: category.id,
        icon_key: category.icon_key,
        sort_order: category.sort_order,
        skills: Array.isArray(category.skills)
          ? category.skills.map((skill) => ({ ...skill }))
          : [],
      };
    }),
    projects: defaultContent.projects.map((project) =>
      mergeProject(project, contentId.projects[project.slug])
    ),
    socialLinks: defaultContent.socialLinks.map((social) => ({ ...social })),
    workExperiences: defaultContent.workExperiences.map((item) =>
      mergeExperience(item, contentId.workExperiences[item.id])
    ),
    otherExperiences: defaultContent.otherExperiences.map((item) =>
      mergeExperience(item, contentId.otherExperiences[item.id])
    ),
    educationHistory: defaultContent.educationHistory.map((edu) => {
      const overlay = contentId.educationHistory[edu.id];
      return {
        ...edu,
        ...(overlay ?? {}),
        id: edu.id,
        is_placeholder: edu.is_placeholder,
        ...(Object.prototype.hasOwnProperty.call(edu, "is_current")
          ? { is_current: edu.is_current }
          : {}),
      };
    }),
    awardsAndCertifications: defaultContent.awardsAndCertifications.map(
      (cert) => {
        const overlay = contentId.awardsAndCertifications[cert.id];
        return {
          ...cert,
          ...(overlay ?? {}),
          id: cert.id,
          ...(Object.prototype.hasOwnProperty.call(cert, "credential_id")
            ? { credential_id: cert.credential_id }
            : {}),
          certificate_url: cert.certificate_url,
          is_placeholder: cert.is_placeholder,
        };
      }
    ),
  };
}