import { defaultContent } from "@/lib/default-content";
import {
  createPublicClient,
  getSupabaseConfig,
  requireAdmin,
} from "@/lib/supabase/server";

function groupSkillsByCategory(categories, skills) {
  const skillsByCategory = new Map();

  for (const skill of skills) {
    const existing = skillsByCategory.get(skill.category_id);
    if (existing) {
      existing.push(skill);
    } else {
      skillsByCategory.set(skill.category_id, [skill]);
    }
  }

  return categories.map((category) => ({
    ...category,
    skills: skillsByCategory.get(category.id) ?? [],
  }));
}

async function fetchPortfolioTables(supabase, { onlyPublishedProjects }) {
  let projectsQuery = supabase
    .from("projects")
    .select(
      "id, title, project_type, description, tech_stack, github_url, github_backend_url, github_frontend_url, demo_url, is_published, sort_order, created_at, updated_at"
    )
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (onlyPublishedProjects) {
    projectsQuery = projectsQuery.eq("is_published", true);
  }

  const [
    profileResult,
    focusAreasResult,
    categoriesResult,
    skillsResult,
    projectsResult,
    socialLinksResult,
  ] = await Promise.all([
    supabase.from("site_profile").select("*").eq("id", 1).maybeSingle(),
    supabase
      .from("focus_areas")
      .select("id, title, description, icon_key, sort_order, created_at, updated_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("skill_categories")
      .select("id, title, icon_key, sort_order, created_at, updated_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("skills")
      .select("id, category_id, name, sort_order, created_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    projectsQuery,
    supabase
      .from("social_links")
      .select("id, label, url, icon_key, sort_order, created_at, updated_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  const queryErrors = [
    profileResult.error,
    focusAreasResult.error,
    categoriesResult.error,
    skillsResult.error,
    projectsResult.error,
    socialLinksResult.error,
  ].filter(Boolean);

  if (queryErrors.length > 0) {
    throw new Error(queryErrors.map((err) => err.message).join("; "));
  }

  const skillCategories = groupSkillsByCategory(
    categoriesResult.data ?? [],
    skillsResult.data ?? []
  );

  return {
    profile: profileResult.data ?? null,
    focusAreas: focusAreasResult.data ?? [],
    skillCategories,
    projects: projectsResult.data ?? [],
    socialLinks: socialLinksResult.data ?? [],
  };
}

export async function getLandingPageContent() {
  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return defaultContent;
  }

  const supabase = createPublicClient();
  if (!supabase) {
    return defaultContent;
  }

  try {
    const content = await fetchPortfolioTables(supabase, {
      onlyPublishedProjects: true,
    });

    return {
      profile: content.profile ?? defaultContent.profile,
      focusAreas: content.focusAreas,
      skillCategories: content.skillCategories,
      projects: content.projects,
      socialLinks: content.socialLinks,
    };
  } catch {
    return defaultContent;
  }
}

export async function getAdminAllContent() {
  const { supabase } = await requireAdmin();
  return fetchPortfolioTables(supabase, {
    onlyPublishedProjects: false,
  });
}

export async function getAdminOverview() {
  const content = await getAdminAllContent();
  const publishedProjectsCount = content.projects.filter(
    (project) => project.is_published
  ).length;
  const skillsCount = content.skillCategories.reduce(
    (total, category) => total + category.skills.length,
    0
  );

  return {
    hasProfile: Boolean(content.profile),
    brandHandle: content.profile?.brand_handle ?? "",
    isAvailable: Boolean(content.profile?.is_available),
    availabilityText: content.profile?.availability_text ?? "",
    updatedAt: content.profile?.updated_at ?? null,
    focusAreasCount: content.focusAreas.length,
    skillCategoriesCount: content.skillCategories.length,
    skillsCount,
    projectsTotalCount: content.projects.length,
    projectsPublishedCount: publishedProjectsCount,
    projectsDraftCount: content.projects.length - publishedProjectsCount,
    socialLinksCount: content.socialLinks.length,
  };
}
