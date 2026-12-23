import { getPublishedBlogPosts } from "@/lib/blog";
import {
  DEFAULT_LOCALE,
  SITE_URL,
  localizePath,
  normalizeLocale,
} from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { getPublishedProjects, resolveRepoLinks } from "@/lib/projects";
import { getSafeHttpUrl, getSafeMediaUrl, isVideoMediaUrl } from "@/lib/utils";

const SCHEMA_CONTEXT = "https://schema.org";
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const DEFAULT_AVATAR_URL = `${SITE_URL}/assets/bagus.webp`;
const DEFAULT_OG_IMAGE_URL = `${SITE_URL}/og-cover.png`;
const WEBSITE_NAME = "Muhamad Bagus Pradita Kalifatullah | Portfolio";
const JOB_TITLE = "Full-Stack Web Developer";
const UNIVERSITY_NAME_PATTERN =
  /\b(universitas|university|college|institut|institute)\b/i;

function toSchemaLanguage(locale) {
  return normalizeLocale(locale) === "en" ? "en-US" : "id-ID";
}

function toLocalizedAbsoluteUrl(path = "/", locale = DEFAULT_LOCALE) {
  const localized = localizePath(path, locale);
  const [pathname] = localized.split(/[?#]/);
  const cleanPath =
    pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`;
  return `${SITE_URL}${cleanPath}`;
}

function toAbsoluteAssetUrl(mediaUrl) {
  const safeUrl = getSafeMediaUrl(mediaUrl);
  if (!safeUrl) {
    return null;
  }
  return safeUrl.startsWith("/") ? `${SITE_URL}${safeUrl}` : safeUrl;
}

function extractUniqueSkills(skillCategories = []) {
  const result = [];
  const seen = new Set();

  for (const category of skillCategories) {
    const skills = Array.isArray(category?.skills) ? category.skills : [];
    for (const skill of skills) {
      const rawName = typeof skill === "string" ? skill : skill?.name;
      if (typeof rawName !== "string") {
        continue;
      }
      const trimmed = rawName.trim();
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
  }

  return result;
}

function extractAlumniOf(educationHistory = []) {
  const result = [];
  const seen = new Set();

  for (const entry of educationHistory) {
    const institution =
      typeof entry?.institution === "string" ? entry.institution.trim() : "";
    if (!institution) {
      continue;
    }
    const key = institution.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    result.push({
      "@type": UNIVERSITY_NAME_PATTERN.test(institution)
        ? "CollegeOrUniversity"
        : "EducationalOrganization",
      name: institution,
    });
  }

  return result;
}

function extractSameAs(socialLinks = []) {
  const result = [];
  const seen = new Set();

  for (const social of socialLinks) {
    const safeUrl = getSafeHttpUrl(social?.url);
    if (!safeUrl || seen.has(safeUrl)) {
      continue;
    }
    seen.add(safeUrl);
    result.push(safeUrl);
  }

  return result;
}

function createBreadcrumbNode(items = [], locale = DEFAULT_LOCALE, id) {
  const activeLocale = normalizeLocale(locale);
  const itemListElement = items
    .filter(
      (entry) =>
        entry &&
        typeof entry.name === "string" &&
        entry.name.trim() &&
        typeof entry.path === "string"
    )
    .map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name.trim(),
      item: toLocalizedAbsoluteUrl(entry.path, activeLocale),
    }));

  return {
    ...(id ? { "@id": id } : {}),
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

function buildSectionPageSchema({ pageKey, path, pageType, navKey, locale }) {
  const activeLocale = normalizeLocale(locale);
  const canonical = toLocalizedAbsoluteUrl(path, activeLocale);
  const dict = getUiDictionary(activeLocale);
  const pageMeta = dict.metadata[pageKey];
  const navLinks = dict.navbar.links;
  const breadcrumbId = `${canonical}#breadcrumb`;

  const webPage = {
    "@type": pageType,
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: pageMeta.title,
    description: pageMeta.description,
    inLanguage: toSchemaLanguage(activeLocale),
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: { "@id": breadcrumbId },
  };

  const breadcrumb = createBreadcrumbNode(
    [
      { name: navLinks.home, path: "/" },
      { name: navLinks[navKey], path },
    ],
    activeLocale,
    breadcrumbId
  );

  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [webPage, breadcrumb],
  };
}

export function buildSiteGraphSchema(locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const { profile, skillCategories, socialLinks, educationHistory } =
    getLocalizedContent(activeLocale);
  const homeUrl = toLocalizedAbsoluteUrl("/", DEFAULT_LOCALE);
  const sameAs = extractSameAs(socialLinks);
  const alumniOf = extractAlumniOf(educationHistory);
  const knowsAbout = extractUniqueSkills(skillCategories);
  const alternateName = ["Bagus Pradita", profile.brand_handle].filter(
    (name, index, list) =>
      typeof name === "string" && name.trim() && list.indexOf(name) === index
  );

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.full_name,
    alternateName,
    url: homeUrl,
    image: toAbsoluteAssetUrl(profile.avatar_url) ?? DEFAULT_AVATAR_URL,
    jobTitle: JOB_TITLE,
    description: profile.hero_description,
    email: profile.contact_email
      ? `mailto:${profile.contact_email}`
      : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressRegion: "DI Yogyakarta",
      addressCountry: "ID",
    },
    homeLocation: {
      "@type": "Place",
      name: profile.location || "Yogyakarta, Indonesia",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(alumniOf.length > 0 ? { alumniOf } : {}),
    ...(knowsAbout.length > 0 ? { knowsAbout } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: homeUrl,
    name: WEBSITE_NAME,
    inLanguage: ["id-ID", "en-US"],
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };

  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [person, website],
  };
}

export function buildBreadcrumbList(items = [], locale = DEFAULT_LOCALE) {
  return {
    "@context": SCHEMA_CONTEXT,
    ...createBreadcrumbNode(items, locale),
  };
}

export function buildHomePageSchema(locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const canonical = toLocalizedAbsoluteUrl("/", activeLocale);
  const homeMeta = getUiDictionary(activeLocale).metadata.home;

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ProfilePage",
    "@id": `${canonical}#profilepage`,
    url: canonical,
    name: homeMeta.title,
    description: homeMeta.description,
    inLanguage: toSchemaLanguage(activeLocale),
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function buildProjectsPageSchema(locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const canonical = toLocalizedAbsoluteUrl("/projects", activeLocale);
  const dict = getUiDictionary(activeLocale);
  const projectsMeta = dict.metadata.projects;
  const navLinks = dict.navbar.links;
  const projects = getPublishedProjects(
    getLocalizedContent(activeLocale).projects
  ).filter((project) => typeof project?.slug === "string" && project.slug.trim());
  const itemListId = `${canonical}#itemlist`;
  const breadcrumbId = `${canonical}#breadcrumb`;

  const collectionPage = {
    "@type": "CollectionPage",
    "@id": `${canonical}#collectionpage`,
    url: canonical,
    name: projectsMeta.title,
    description: projectsMeta.description,
    inLanguage: toSchemaLanguage(activeLocale),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": itemListId },
    breadcrumb: { "@id": breadcrumbId },
  };

  const itemList = {
    "@type": "ItemList",
    "@id": itemListId,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: toLocalizedAbsoluteUrl(
        `/projects/${project.slug.trim()}`,
        activeLocale
      ),
    })),
  };

  const breadcrumb = createBreadcrumbNode(
    [
      { name: navLinks.home, path: "/" },
      { name: navLinks.projects, path: "/projects" },
    ],
    activeLocale,
    breadcrumbId
  );

  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [collectionPage, itemList, breadcrumb],
  };
}

export function buildProjectDetailSchema(project, locale = DEFAULT_LOCALE) {
  if (!project || typeof project.slug !== "string" || !project.slug.trim()) {
    return null;
  }

  const activeLocale = normalizeLocale(locale);
  const dict = getUiDictionary(activeLocale);
  const navLinks = dict.navbar.links;
  const slug = project.slug.trim();
  const canonical = toLocalizedAbsoluteUrl(`/projects/${slug}`, activeLocale);
  const safeMediaUrl = getSafeMediaUrl(project.media_url);
  const imageUrl =
    safeMediaUrl && !isVideoMediaUrl(safeMediaUrl)
      ? toAbsoluteAssetUrl(safeMediaUrl) ?? DEFAULT_OG_IMAGE_URL
      : DEFAULT_OG_IMAGE_URL;
  const repoUrls = resolveRepoLinks(
    project,
    dict.projects.fallbackLabels
  ).map((repo) => repo.url);
  const techStack = Array.isArray(project.tech_stack)
    ? project.tech_stack.filter(
        (item) => typeof item === "string" && item.trim()
      )
    : [];

  const codeEntity = {
    "@type": ["SoftwareSourceCode", "CreativeWork"],
    "@id": `${canonical}#project`,
    name: project.title,
    description: project.description,
    url: canonical,
    inLanguage: toSchemaLanguage(activeLocale),
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    image: imageUrl,
    ...(techStack.length > 0 ? { programmingLanguage: techStack } : {}),
    ...(repoUrls.length === 1
      ? { codeRepository: repoUrls[0] }
      : repoUrls.length > 1
        ? { codeRepository: repoUrls }
        : {}),
  };

  const breadcrumb = createBreadcrumbNode(
    [
      { name: navLinks.home, path: "/" },
      { name: navLinks.projects, path: "/projects" },
      { name: project.title, path: `/projects/${slug}` },
    ],
    activeLocale,
    `${canonical}#breadcrumb`
  );

  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [codeEntity, breadcrumb],
  };
}

export function buildExperiencePageSchema(locale = DEFAULT_LOCALE) {
  return buildSectionPageSchema({
    pageKey: "experience",
    path: "/experience",
    pageType: "ProfilePage",
    navKey: "experience",
    locale,
  });
}

export function buildContactPageSchema(locale = DEFAULT_LOCALE) {
  return buildSectionPageSchema({
    pageKey: "contact",
    path: "/contact",
    pageType: "ContactPage",
    navKey: "contact",
    locale,
  });
}

function resolvePostImageUrl(post) {
  const safeCover = getSafeMediaUrl(post?.cover_image);
  if (safeCover && !isVideoMediaUrl(safeCover)) {
    return toAbsoluteAssetUrl(safeCover) ?? DEFAULT_OG_IMAGE_URL;
  }
  return DEFAULT_OG_IMAGE_URL;
}

function buildPostAuthorNodes(post, activeLocale) {
  const ownerName = getLocalizedContent(activeLocale)
    .profile.full_name.trim()
    .toLowerCase();
  const rawAuthors = Array.isArray(post?.authors) ? post.authors : [];

  const authors = rawAuthors
    .filter((name) => typeof name === "string" && name.trim())
    .map((name) => {
      const trimmed = name.trim();
      if (trimmed.toLowerCase() === ownerName) {
        return { "@id": PERSON_ID };
      }

      const affiliationName =
        typeof post?.affiliation === "string" ? post.affiliation.trim() : "";

      return {
        "@type": "Person",
        name: trimmed,
        ...(affiliationName
          ? {
              affiliation: {
                "@type": UNIVERSITY_NAME_PATTERN.test(affiliationName)
                  ? "CollegeOrUniversity"
                  : "Organization",
                name: affiliationName,
              },
            }
          : {}),
      };
    });

  return authors.length > 0 ? authors : [{ "@id": PERSON_ID }];
}

function extractUniqueSafeUrls(urls = []) {
  const result = [];
  const seen = new Set();

  for (const candidate of urls) {
    const safeUrl = getSafeHttpUrl(candidate);
    if (!safeUrl || seen.has(safeUrl)) {
      continue;
    }
    seen.add(safeUrl);
    result.push(safeUrl);
  }

  return result;
}

export function buildBlogPageSchema(locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const canonical = toLocalizedAbsoluteUrl("/blog", activeLocale);
  const dict = getUiDictionary(activeLocale);
  const blogMeta = dict.metadata.blog;
  const navLinks = dict.navbar.links;
  const posts = getPublishedBlogPosts().filter(
    (post) => typeof post?.slug === "string" && post.slug.trim()
  );
  const breadcrumbId = `${canonical}#breadcrumb`;

  const blogNode = {
    "@type": "Blog",
    "@id": `${canonical}#blog`,
    url: canonical,
    name: blogMeta.title,
    description: blogMeta.description,
    inLanguage: toSchemaLanguage(activeLocale),
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: { "@id": breadcrumbId },
    blogPost: posts.map((post) => {
      const slug = post.slug.trim();
      const postUrl = toLocalizedAbsoluteUrl(`/blog/${slug}`, activeLocale);
      const isJournal = post.type === "journal";
      const summary =
        post.summary?.[activeLocale] ?? post.summary?.[DEFAULT_LOCALE] ?? "";

      return {
        "@type": isJournal ? "ScholarlyArticle" : "BlogPosting",
        "@id": `${postUrl}#${isJournal ? "article" : "post"}`,
        headline: post.title,
        description: summary,
        url: postUrl,
        inLanguage: post.original_language === "en" ? "en" : "id",
        ...(post.date_published ? { datePublished: post.date_published } : {}),
        image: resolvePostImageUrl(post),
      };
    }),
  };

  const breadcrumb = createBreadcrumbNode(
    [
      { name: navLinks.home, path: "/" },
      { name: navLinks.blog, path: "/blog" },
    ],
    activeLocale,
    breadcrumbId
  );

  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [blogNode, breadcrumb],
  };
}

export function buildBlogPostSchema(post, locale = DEFAULT_LOCALE) {
  if (!post || typeof post.slug !== "string" || !post.slug.trim()) {
    return null;
  }

  const activeLocale = normalizeLocale(locale);
  const dict = getUiDictionary(activeLocale);
  const navLinks = dict.navbar.links;
  const slug = post.slug.trim();
  const canonical = toLocalizedAbsoluteUrl(`/blog/${slug}`, activeLocale);
  const imageUrl = resolvePostImageUrl(post);
  const description =
    post.summary?.[activeLocale] ?? post.summary?.[DEFAULT_LOCALE] ?? "";
  const inLanguage = post.original_language === "en" ? "en" : "id";
  const authors = buildPostAuthorNodes(post, activeLocale);
  const keywords = Array.isArray(post.tags)
    ? post.tags.filter((item) => typeof item === "string" && item.trim())
    : [];

  const breadcrumb = createBreadcrumbNode(
    [
      { name: navLinks.home, path: "/" },
      { name: navLinks.blog, path: "/blog" },
      { name: post.title, path: `/blog/${slug}` },
    ],
    activeLocale,
    `${canonical}#breadcrumb`
  );

  if (post.type === "journal") {
    const journal = post.journal;
    const sameAs = extractUniqueSafeUrls([post.external_url, post.doi_url]);
    const licenseUrl =
      getSafeHttpUrl(journal?.license_url) ?? journal?.license ?? undefined;
    const isPartOf = journal?.name
      ? {
          "@type": "PublicationIssue",
          ...(journal.issue ? { issueNumber: String(journal.issue) } : {}),
          ...(post.issue_date ? { datePublished: post.issue_date } : {}),
          isPartOf: {
            "@type": "Periodical",
            name: journal.name,
            ...(journal.issn ? { issn: journal.issn } : {}),
          },
        }
      : undefined;

    const scholarlyArticle = {
      "@type": "ScholarlyArticle",
      "@id": `${canonical}#article`,
      headline: post.title,
      description,
      ...(post.abstract_original ? { abstract: post.abstract_original } : {}),
      inLanguage,
      ...(post.date_published ? { datePublished: post.date_published } : {}),
      author: authors,
      ...(isPartOf ? { isPartOf } : {}),
      ...(journal?.pages ? { pagination: String(journal.pages) } : {}),
      ...(licenseUrl ? { license: licenseUrl } : {}),
      ...(sameAs.length > 0 ? { sameAs } : {}),
      url: canonical,
      image: imageUrl,
      ...(keywords.length > 0 ? { keywords } : {}),
    };

    return {
      "@context": SCHEMA_CONTEXT,
      "@graph": [scholarlyArticle, breadcrumb],
    };
  }

  const blogPosting = {
    "@type": "BlogPosting",
    "@id": `${canonical}#post`,
    headline: post.title,
    description,
    inLanguage,
    ...(post.date_published ? { datePublished: post.date_published } : {}),
    author: authors,
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: canonical,
    url: canonical,
    image: imageUrl,
    ...(keywords.length > 0 ? { keywords } : {}),
  };

  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [blogPosting, breadcrumb],
  };
}
