import { getBlogPostBySlug } from "@/lib/blog";
import {
  DEFAULT_LOCALE,
  SITE_URL,
  getLocaleAlternates,
  normalizeLocale,
} from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { getProjectBySlug } from "@/lib/projects";
import { getSafeMediaUrl, isVideoMediaUrl } from "@/lib/utils";

const SITE_NAME = "Muhamad Bagus Pradita Kalifatullah";
const DEFAULT_OG_IMAGE_PATH = "/og-cover.png";
const DEFAULT_OG_IMAGE_WIDTH = 1200;
const DEFAULT_OG_IMAGE_HEIGHT = 630;
const DEFAULT_OG_IMAGE_ALT =
  "Muhamad Bagus Pradita Kalifatullah | Full-Stack Web Developer Yogyakarta";
const BASE_KEYWORDS = [
  "Muhamad Bagus Pradita Kalifatullah",
  "Bagus Pradita",
  "Full-Stack Web Developer Yogyakarta",
  "Developer Yogyakarta",
  "Web Developer Yogyakarta",
  "Laravel",
  "Next.js",
  "Express.js",
  "React",
  "MySQL",
  "REST API",
];

function toAbsoluteMediaUrl(mediaUrl) {
  const safeUrl = getSafeMediaUrl(mediaUrl);
  if (!safeUrl) {
    return null;
  }
  return safeUrl.startsWith("/") ? `${SITE_URL}${safeUrl}` : safeUrl;
}

const DEFAULT_OG_IMAGE = {
  url: toAbsoluteMediaUrl(DEFAULT_OG_IMAGE_PATH),
  width: DEFAULT_OG_IMAGE_WIDTH,
  height: DEFAULT_OG_IMAGE_HEIGHT,
  alt: DEFAULT_OG_IMAGE_ALT,
};

function buildKeywords(extraKeywords = []) {
  const result = [];
  const seen = new Set();

  for (const candidate of [...BASE_KEYWORDS, ...extraKeywords]) {
    if (typeof candidate !== "string") {
      continue;
    }
    const trimmed = candidate.trim();
    if (!trimmed) {
      continue;
    }
    const key = trimmed.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    result.push(trimmed);
  }

  return result;
}

export function buildPageMetadata(pageKey, path, locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const metadataDict = getUiDictionary(activeLocale).metadata;
  const pageMeta = metadataDict?.[pageKey] ?? metadataDict.home;
  const alternates = getLocaleAlternates(path, activeLocale);
  const ogTitle = pageMeta.openGraph?.title ?? pageMeta.title;
  const ogDescription = pageMeta.openGraph?.description ?? pageMeta.description;
  const ogLocale =
    pageMeta.openGraph?.locale ?? (activeLocale === "id" ? "id_ID" : "en_US");

  return {
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: buildKeywords(),
    alternates,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: alternates.canonical,
      siteName: SITE_NAME,
      locale: ogLocale,
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: pageMeta.twitter?.title ?? ogTitle,
      description: pageMeta.twitter?.description ?? ogDescription,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildProjectMetadata(slug, locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);
  const detailMeta = getUiDictionary(activeLocale).metadata.projectDetail;
  const project = getProjectBySlug(slug, content.projects);

  if (!project) {
    return {
      title: detailMeta.notFoundTitle,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const alternates = getLocaleAlternates(
    `/projects/${project.slug}`,
    activeLocale
  );
  const ogLocale =
    detailMeta.locale ?? (activeLocale === "id" ? "id_ID" : "en_US");
  const ogTitle = `${project.title} | ${detailMeta.ogTitleSuffix}`;
  const safeProjectMedia = getSafeMediaUrl(project.media_url);
  const ogImage =
    safeProjectMedia && !isVideoMediaUrl(safeProjectMedia)
      ? {
          url: toAbsoluteMediaUrl(safeProjectMedia),
          alt: project.title,
        }
      : DEFAULT_OG_IMAGE;
  const techStack = Array.isArray(project.tech_stack) ? project.tech_stack : [];

  return {
    title: `${project.title} | ${detailMeta.titleSuffix}`,
    description: project.description,
    keywords: buildKeywords(techStack),
    alternates,
    openGraph: {
      title: ogTitle,
      description: project.description,
      url: alternates.canonical,
      siteName: SITE_NAME,
      locale: ogLocale,
      type: "article",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: project.description,
      images: [ogImage],
    },
  };
}

export function buildBlogPostMetadata(slug, locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const detailMeta = getUiDictionary(activeLocale).metadata.blogDetail;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: detailMeta.notFoundTitle,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const alternates = getLocaleAlternates(`/blog/${post.slug}`, activeLocale);
  const ogLocale =
    detailMeta.locale ?? (activeLocale === "id" ? "id_ID" : "en_US");
  const description =
    post.summary?.[activeLocale] ?? post.summary?.[DEFAULT_LOCALE] ?? "";
  const ogTitle = `${post.title} | ${detailMeta.ogTitleSuffix}`;
  const safeCoverImage = getSafeMediaUrl(post.cover_image);
  const ogImage =
    safeCoverImage && !isVideoMediaUrl(safeCoverImage)
      ? {
          url: toAbsoluteMediaUrl(safeCoverImage),
          alt: post.cover_alt || post.title,
        }
      : DEFAULT_OG_IMAGE;
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const authors = Array.isArray(post.authors)
    ? post.authors.filter((author) => typeof author === "string" && author.trim())
    : [];

  return {
    title: `${post.title} | ${detailMeta.titleSuffix}`,
    description,
    keywords: buildKeywords(tags),
    alternates,
    openGraph: {
      title: ogTitle,
      description,
      url: alternates.canonical,
      siteName: SITE_NAME,
      locale: ogLocale,
      type: "article",
      ...(post.date_published ? { publishedTime: post.date_published } : {}),
      ...(authors.length > 0 ? { authors } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}