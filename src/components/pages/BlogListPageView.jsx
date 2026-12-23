import BlogCatalog from "@/components/BlogCatalog";
import JsonLd from "@/components/JsonLd";
import { formatBlogDate, getPublishedBlogPosts } from "@/lib/blog";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { buildBlogPageSchema } from "@/lib/i18n/schema";
import { getUiDictionary } from "@/lib/i18n/ui";

const MAX_LIST_TAGS = 6;

export default function BlogListPageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const dict = getUiDictionary(activeLocale);
  const blogUi = dict.blog;

  const catalogUi = {
    eyebrow: blogUi.eyebrow,
    heading: blogUi.heading,
    description: blogUi.description,
    filterAriaLabel: blogUi.filterAriaLabel,
    allFilterLabel: blogUi.allFilterLabel,
    typeLabels: blogUi.typeLabels,
    originalLanguageShort: blogUi.originalLanguageShort,
    readingTimeTemplate: blogUi.readingTimeTemplate,
    readSummaryCta: blogUi.readSummaryCta,
    readArticleCta: blogUi.readArticleCta,
    readJournalCta: blogUi.readJournalCta,
    topicsLabel: blogUi.topicsLabel,
    emptyMessage: blogUi.emptyMessage,
    resetFilterLabel: blogUi.resetFilterLabel,
  };

  const serializedPosts = getPublishedBlogPosts().map((post) => ({
    id: post.id,
    slug: post.slug,
    type: post.type,
    original_language: post.original_language,
    title: post.title,
    date_published: post.date_published,
    formattedDate: formatBlogDate(post.date_published, activeLocale),
    reading_minutes: post.reading_minutes,
    journal: post.journal
      ? {
          name: post.journal.name,
          volume: post.journal.volume,
          issue: post.journal.issue,
          pages: post.journal.pages,
          year: post.journal.year,
        }
      : null,
    doi: post.doi,
    external_url: post.external_url,
    summary:
      post.summary?.[activeLocale] ?? post.summary?.[DEFAULT_LOCALE] ?? "",
    tags: Array.isArray(post.tags) ? post.tags.slice(0, MAX_LIST_TAGS) : [],
  }));

  return (
    <main id="main-content" className="route-enter flex-1">
      <JsonLd data={buildBlogPageSchema(activeLocale)} />
      <BlogCatalog
        posts={serializedPosts}
        ui={catalogUi}
        navLoadingLabel={dict.navbar.loadingPage}
        locale={activeLocale}
      />
    </main>
  );
}