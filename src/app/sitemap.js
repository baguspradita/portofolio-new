import { getPublishedBlogPosts } from "@/lib/blog";
import { defaultContent } from "@/lib/default-content";
import { SUPPORTED_LOCALES, getLocaleAlternates } from "@/lib/i18n/config";
import { getPublishedProjects } from "@/lib/projects";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/projects", priority: 0.9 },
  { path: "/experience", priority: 0.8 },
  { path: "/blog", priority: 0.9 },
  { path: "/contact", priority: 0.7 },
];
const PROJECT_DETAIL_PRIORITY = 0.8;
const BLOG_POST_PRIORITY = 0.8;
const DEFAULT_CHANGE_FREQUENCY = "monthly";

export default function sitemap() {
  const publishedProjects = getPublishedProjects(
    defaultContent.projects
  ).filter((project) => typeof project?.slug === "string" && project.slug.trim());

  const projectRoutes = publishedProjects.map((project) => ({
    path: `/projects/${project.slug.trim()}`,
    priority: PROJECT_DETAIL_PRIORITY,
  }));

  const publishedBlogPosts = getPublishedBlogPosts().filter(
    (post) => typeof post?.slug === "string" && post.slug.trim()
  );

  const blogRoutes = publishedBlogPosts.map((post) => ({
    path: `/blog/${post.slug.trim()}`,
    priority: BLOG_POST_PRIORITY,
    lastModified: post.date_published,
  }));

  const allRoutes = [...STATIC_ROUTES, ...projectRoutes, ...blogRoutes];

  return allRoutes.flatMap(({ path, priority, lastModified }) =>
    SUPPORTED_LOCALES.map((locale) => {
      const alternates = getLocaleAlternates(path, locale);
      return {
        url: alternates.canonical,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: DEFAULT_CHANGE_FREQUENCY,
        priority,
        alternates: {
          languages: alternates.languages,
        },
      };
    })
  );
}
