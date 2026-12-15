import {
  DEFAULT_LOCALE,
  getLocaleAlternates,
  normalizeLocale,
} from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { getProjectBySlug } from "@/lib/projects";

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
    alternates,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: alternates.canonical,
      locale: ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: pageMeta.twitter?.title ?? ogTitle,
      description: pageMeta.twitter?.description ?? ogDescription,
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

  return {
    title: `${project.title} | ${detailMeta.titleSuffix}`,
    description: project.description,
    alternates,
    openGraph: {
      title: ogTitle,
      description: project.description,
      url: alternates.canonical,
      locale: ogLocale,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: ogTitle,
      description: project.description,
    },
  };
}