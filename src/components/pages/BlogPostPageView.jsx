import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCodeBlock from "@/components/BlogCodeBlock";
import CitationCopyButton from "@/components/CitationCopyButton";
import JsonLd from "@/components/JsonLd";
import { PendingLinkContent } from "@/components/LinkPendingIndicator";
import ProjectImage from "@/components/ProjectImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBlogDate, getPublishedBlogPosts } from "@/lib/blog";
import {
  DEFAULT_LOCALE,
  localizePath,
  normalizeLocale,
} from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { buildBlogPostSchema } from "@/lib/i18n/schema";
import { formatTemplate, getUiDictionary } from "@/lib/i18n/ui";
import { getProjectBySlug } from "@/lib/projects";
import { getSafeHttpUrl, getSafeMediaUrl, isVideoMediaUrl } from "@/lib/utils";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const INLINE_CODE_SPLIT_PATTERN = /(`[^`]+`)/g;

function renderInlineCode(text) {
  if (typeof text !== "string" || !text.includes("`")) {
    return text;
  }

  return text.split(INLINE_CODE_SPLIT_PATTERN).map((segment, index) => {
    if (segment.length >= 2 && segment.startsWith("`") && segment.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded-[3px] border border-border bg-muted/50 px-1 py-0.5 font-mono text-[0.875em] text-foreground [overflow-wrap:anywhere]"
        >
          {segment.slice(1, -1)}
        </code>
      );
    }
    return segment;
  });
}

function renderArticleBlock(block, blockIndex, codeBlockUi) {
  if (!block || typeof block !== "object") {
    return null;
  }

  switch (block.type) {
    case "paragraph":
      return typeof block.text === "string" && block.text.trim() ? (
        <p
          key={blockIndex}
          className="text-sm sm:text-base text-muted-foreground leading-relaxed [overflow-wrap:anywhere]"
        >
          {renderInlineCode(block.text)}
        </p>
      ) : null;

    case "subheading":
      return typeof block.text === "string" && block.text.trim() ? (
        <h3
          key={blockIndex}
          className="text-base sm:text-lg font-semibold tracking-tight text-foreground pt-2"
        >
          {block.text}
        </h3>
      ) : null;

    case "list": {
      const items = Array.isArray(block.items)
        ? block.items.filter((item) => typeof item === "string" && item.trim())
        : [];
      if (items.length === 0) {
        return null;
      }
      const ListTag = block.ordered ? "ol" : "ul";
      const listStyle = block.ordered ? "list-decimal" : "list-disc";
      return (
        <ListTag
          key={blockIndex}
          className={`${listStyle} pl-5 space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed`}
        >
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="[overflow-wrap:anywhere]">
              {renderInlineCode(item)}
            </li>
          ))}
        </ListTag>
      );
    }

    case "code":
      return (
        <BlogCodeBlock
          key={blockIndex}
          code={block.code}
          filename={block.filename}
          language={block.language}
          copyLabel={codeBlockUi.copyLabel}
          copiedLabel={codeBlockUi.copiedLabel}
          copyFailedLabel={codeBlockUi.copyFailedLabel}
        />
      );

    case "callout":
      return typeof block.text === "string" && block.text.trim() ? (
        <aside
          key={blockIndex}
          className="rounded-r-md border-l-2 border-primary/70 border-y border-r border-y-border border-r-border bg-muted/30 px-4 py-3.5 space-y-1.5 min-w-0"
        >
          {typeof block.title === "string" && block.title.trim() ? (
            <p className="font-mono text-xs font-medium text-primary">
              {block.title}
            </p>
          ) : null}
          <p className="text-sm text-muted-foreground leading-relaxed [overflow-wrap:anywhere]">
            {renderInlineCode(block.text)}
          </p>
        </aside>
      ) : null;

    default:
      return null;
  }
}

function formatVolumeIssue(journal) {
  if (!journal || typeof journal !== "object") {
    return "";
  }
  const volumePart =
    journal.volume && journal.issue
      ? `Vol. ${journal.volume} No. ${journal.issue}`
      : journal.volume
        ? `Vol. ${journal.volume}`
        : journal.issue
          ? `No. ${journal.issue}`
          : "";
  const yearPart = journal.year ? `(${journal.year})` : "";
  return [volumePart, yearPart].filter(Boolean).join(" ");
}

export default function BlogPostPageView({ slug, locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const uiDictionary = getUiDictionary(activeLocale);
  const ui = uiDictionary.blog;
  const navLoadingLabel = uiDictionary.navbar.loadingPage;
  const publishedPosts = getPublishedBlogPosts();
  const normalizedSlug =
    typeof slug === "string" ? slug.trim().toLowerCase() : "";
  const currentIndex = publishedPosts.findIndex(
    (entry) =>
      typeof entry?.slug === "string" &&
      entry.slug.toLowerCase() === normalizedSlug
  );
  const post = currentIndex >= 0 ? publishedPosts[currentIndex] : null;

  if (!post) {
    notFound();
  }

  const content = getLocalizedContent(activeLocale);
  const relatedProject = post.related_project_slug
    ? getProjectBySlug(post.related_project_slug, content.projects)
    : null;

  const typeLabel = ui.typeLabels?.[post.type] ?? post.type;
  const originalLanguageText =
    ui.originalLanguageLabel?.[post.original_language] ?? "";
  const originalLanguageShort =
    ui.originalLanguageShort?.[post.original_language] ?? "";
  const formattedDate = formatBlogDate(post.date_published, activeLocale);
  const readingTime =
    Number.isFinite(post.reading_minutes) && post.reading_minutes > 0
      ? formatTemplate(ui.readingTimeTemplate, {
          minutes: post.reading_minutes,
        })
      : "";
  const summaryText =
    post.summary?.[activeLocale] ?? post.summary?.[DEFAULT_LOCALE] ?? "";
  const keyFindings = Array.isArray(post.key_findings?.[activeLocale])
    ? post.key_findings[activeLocale]
    : Array.isArray(post.key_findings?.[DEFAULT_LOCALE])
      ? post.key_findings[DEFAULT_LOCALE]
      : [];
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const authors = Array.isArray(post.authors)
    ? post.authors.filter((author) => typeof author === "string" && author.trim())
    : [];

  const safeExternalUrl = getSafeHttpUrl(post.external_url);
  const safeDoiUrl = getSafeHttpUrl(post.doi_url);
  const safeLicenseUrl = getSafeHttpUrl(post.journal?.license_url);
  const safeCoverImage = getSafeMediaUrl(post.cover_image);
  const showCoverImage =
    Boolean(safeCoverImage) && !isVideoMediaUrl(safeCoverImage);
  const volumeIssueText = formatVolumeIssue(post.journal);

  const isJournal = post.type === "journal";
  const introductionParagraphs = Array.isArray(post.introduction)
    ? post.introduction.filter(
        (text) => typeof text === "string" && text.trim()
      )
    : [];
  const sections = Array.isArray(post.sections)
    ? post.sections.filter(
        (section) =>
          section &&
          typeof section.id === "string" &&
          section.id.trim() &&
          Array.isArray(section.blocks)
      )
    : [];
  const hasSections = sections.length > 0;
  const showToc = sections.length >= 3;
  const references = Array.isArray(post.references)
    ? post.references.filter(
        (ref) => ref && typeof ref.title === "string" && ref.title.trim()
      )
    : [];
  const originalLanguageName =
    ui.languageNames?.[post.original_language] ?? originalLanguageShort;
  const codeBlockUi = {
    copyLabel: ui.copyCodeLabel,
    copiedLabel: ui.codeCopiedLabel,
    copyFailedLabel: ui.codeCopyFailedLabel,
  };
  const showOriginalLanguageNote =
    post.type === "article" &&
    Boolean(post.original_language) &&
    post.original_language !== activeLocale &&
    Boolean(ui.articleOriginalLanguageNote);

  const citationUi = {
    copyCitation: ui.copyCitation,
    copyingCitation: ui.copyingCitation,
    copiedCitation: ui.copiedCitation,
    copyFailedCitation: ui.copyFailedCitation,
    copyAriaLabel: ui.copyAriaLabel,
    copiedAriaLabel: ui.copiedAriaLabel,
    copyErrorAriaLabel: ui.copyErrorAriaLabel,
    copiedAnnouncement: ui.copiedAnnouncement,
    copyErrorAnnouncement: ui.copyErrorAnnouncement,
  };

  const prevPost = currentIndex > 0 ? publishedPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < publishedPosts.length - 1
      ? publishedPosts[currentIndex + 1]
      : null;

  return (
    <main
      id="main-content"
      className="route-enter pt-24 pb-16 sm:pt-28 sm:pb-24 md:pt-32"
    >
      <JsonLd data={buildBlogPostSchema(post, activeLocale)} />
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href={localizePath("/blog", activeLocale)}
            className="inline-flex items-center gap-2 min-h-[44px] md:min-h-9 text-sm font-medium text-muted-foreground hover:text-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <PendingLinkContent
              mode="overlay"
              delayClass="delay-150"
              pendingLabel={navLoadingLabel}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{ui.backToAllPosts}</span>
            </PendingLinkContent>
          </Link>
        </div>

        <header className="space-y-5 pb-8 border-b border-border">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-muted-foreground">
            {typeLabel ? (
              <span className="font-mono font-medium text-primary">
                {typeLabel}
              </span>
            ) : null}
            {originalLanguageText ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center rounded-[3px] border border-border px-1.5 py-0.5 font-mono text-[11px] font-medium leading-none text-foreground">
                  {originalLanguageText}
                </span>
              </>
            ) : null}
            {formattedDate ? (
              <>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date_published || undefined}>
                  {formattedDate}
                </time>
              </>
            ) : null}
            {readingTime ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{readingTime}</span>
              </>
            ) : null}
          </div>

          <h1
            lang={post.original_language || undefined}
            className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-foreground"
          >
            {post.title}
          </h1>

          {summaryText ? (
            <p className="max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed">
              {summaryText}
            </p>
          ) : null}

          {safeExternalUrl && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild>
                <a
                  href={safeExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.readJournalCta}</span>
                </a>
              </Button>
            </div>
          )}
        </header>

        {isJournal && ui.openJournalNote ? (
          <p className="mt-8 border-l-2 border-primary/70 pl-4 py-1 text-sm text-muted-foreground leading-relaxed max-w-3xl">
            {ui.openJournalNote}
          </p>
        ) : null}

        {showOriginalLanguageNote ? (
          <p className="mt-8 border-l-2 border-primary/70 pl-4 py-1 text-sm text-muted-foreground leading-relaxed max-w-3xl">
            {ui.articleOriginalLanguageNote}
          </p>
        ) : null}

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pt-8">
          <div className="lg:col-span-8 space-y-10 min-w-0">
            {showCoverImage ? (
              <ProjectImage
                src={safeCoverImage}
                alt={post.cover_alt || ui.coverAltFallback}
                width={1280}
                height={720}
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
                containerClassName="aspect-video h-auto w-full overflow-hidden rounded-lg border border-border bg-muted/40"
              />
            ) : null}

            {hasSections && introductionParagraphs.length > 0 && (
              <div
                lang={post.original_language || undefined}
                className="space-y-4 text-base sm:text-[17px] leading-relaxed text-foreground/90 max-w-none min-w-0"
              >
                {introductionParagraphs.map((paragraph, index) => (
                  <p key={`${index}-${paragraph.slice(0, 24)}`}>
                    {renderInlineCode(paragraph)}
                  </p>
                ))}
              </div>
            )}

            {keyFindings.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {ui.keyFindingsHeading}
                </h2>
                <ul className="divide-y divide-border border-y border-border">
                  {keyFindings.map((finding, index) => (
                    <li
                      key={`${index}-${finding.slice(0, 24)}`}
                      className="py-3.5 text-sm sm:text-base text-muted-foreground leading-relaxed flex items-start gap-3"
                    >
                      <span className="font-mono text-xs text-primary pt-1 shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">{renderInlineCode(finding)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {hasSections && showToc && (
              <nav
                aria-label={ui.tableOfContentsHeading}
                className="rounded-lg border border-border bg-card p-5 space-y-3"
              >
                <h2 className="font-mono text-xs font-medium text-primary">
                  {ui.tableOfContentsHeading}
                </h2>
                <ol className="space-y-1 text-sm">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex min-h-[44px] md:min-h-0 items-center gap-2.5 py-1 md:py-0.5 text-muted-foreground hover:text-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <span className="font-mono text-xs text-primary shrink-0">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 [overflow-wrap:anywhere]">
                          {section.heading || section.id}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {hasSections && (
              <div
                lang={post.original_language || undefined}
                className="space-y-10 min-w-0"
              >
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 space-y-4 min-w-0"
                  >
                    {section.heading ? (
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground pt-2">
                        {section.heading}
                      </h2>
                    ) : null}
                    {section.blocks.map((block, blockIndex) =>
                      renderArticleBlock(block, blockIndex, codeBlockUi)
                    )}
                  </section>
                ))}
              </div>
            )}

            {references.length > 0 && (
              <section className="space-y-4 border-t border-border pt-8">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {ui.referencesHeading}
                </h2>
                <ol className="list-decimal pl-5 space-y-2.5 text-sm text-muted-foreground leading-relaxed">
                  {references.map((ref, refIndex) => {
                    const safeRefUrl = getSafeHttpUrl(ref.url);
                    return (
                      <li
                        key={`${refIndex}-${ref.title.slice(0, 24)}`}
                        className="[overflow-wrap:anywhere]"
                      >
                        {safeRefUrl ? (
                          <a
                            href={safeRefUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 text-primary underline underline-offset-4 hover:text-primary/80 transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          >
                            <span>{ref.title}</span>
                            <ExternalLink
                              className="h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <span className="text-foreground">{ref.title}</span>
                        )}
                        {ref.publisher ? (
                          <span className="block text-xs text-muted-foreground mt-0.5">
                            {ref.publisher}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {post.abstract_original ? (
              <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    {ui.originalAbstractHeading}
                  </h2>
                  {originalLanguageShort ? (
                    <span className="inline-flex items-center rounded-[3px] border border-border px-1.5 py-0.5 font-mono text-[11px] font-medium leading-none text-muted-foreground">
                      {originalLanguageShort}
                    </span>
                  ) : null}
                </div>
                <div className="rounded-lg border border-border bg-card p-5 sm:p-6">
                  <p
                    lang={post.original_language || undefined}
                    className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                  >
                    {post.abstract_original}
                  </p>
                </div>
              </section>
            ) : null}

            {post.citation_apa ? (
              <section className="space-y-3">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {ui.citationHeading}
                </h2>
                <div className="rounded-lg border border-border bg-card p-5 sm:p-6 space-y-3">
                  <p
                    lang={post.original_language || undefined}
                    className="text-sm leading-relaxed text-foreground font-normal select-text [overflow-wrap:anywhere]"
                  >
                    {post.citation_apa}
                  </p>
                  <CitationCopyButton
                    citationText={post.citation_apa}
                    ui={citationUi}
                  />
                </div>
              </section>
            ) : null}
          </div>

          <aside className="lg:col-span-4 space-y-6 min-w-0">
            <section className="border-t border-border pt-4 space-y-4">
              <h2 className="font-mono text-xs font-medium text-primary">
                {isJournal ? ui.publicationInfoHeading : ui.articleInfoHeading}
              </h2>
              <dl className="divide-y divide-border text-sm">
                {authors.length > 0 && (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.authorsLabel}
                    </dt>
                    <dd className="text-foreground font-medium">
                      {authors.join(", ")}
                    </dd>
                  </div>
                )}

                {post.affiliation ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.affiliationLabel}
                    </dt>
                    <dd className="text-foreground">{post.affiliation}</dd>
                  </div>
                ) : null}

                {post.journal?.name ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.journalLabel}
                    </dt>
                    <dd className="text-foreground">{post.journal.name}</dd>
                  </div>
                ) : null}

                {volumeIssueText ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.volumeIssueLabel}
                    </dt>
                    <dd className="text-foreground">{volumeIssueText}</dd>
                  </div>
                ) : null}

                {post.journal?.pages ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.pagesLabel}
                    </dt>
                    <dd className="text-foreground">{post.journal.pages}</dd>
                  </div>
                ) : null}

                {formattedDate ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.publishedDateLabel}
                    </dt>
                    <dd className="text-foreground">
                      <time dateTime={post.date_published || undefined}>
                        {formattedDate}
                      </time>
                    </dd>
                  </div>
                ) : null}

                {!isJournal && originalLanguageName ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.languageLabel}
                    </dt>
                    <dd className="text-foreground">{originalLanguageName}</dd>
                  </div>
                ) : null}

                {post.journal?.issn ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.issnLabel}
                    </dt>
                    <dd className="font-mono text-xs text-foreground">
                      {post.journal.issn}
                    </dd>
                  </div>
                ) : null}

                {post.doi ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.doiLabel}
                    </dt>
                    <dd className="[overflow-wrap:anywhere]">
                      {safeDoiUrl ? (
                        <a
                          href={safeDoiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 font-mono text-xs text-primary underline underline-offset-4 hover:text-primary/80 transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <span>{post.doi}</span>
                          <ExternalLink
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-foreground">
                          {post.doi}
                        </span>
                      )}
                    </dd>
                  </div>
                ) : null}

                {post.journal?.license ? (
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.licenseLabel}
                    </dt>
                    <dd className="[overflow-wrap:anywhere]">
                      {safeLicenseUrl ? (
                        <a
                          href={safeLicenseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 text-xs text-primary underline underline-offset-4 hover:text-primary/80 transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <span>{post.journal.license}</span>
                        </a>
                      ) : (
                        <span className="text-xs text-foreground">
                          {post.journal.license}
                        </span>
                      )}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </section>

            {tags.length > 0 && (
              <section className="border-t border-border pt-4 space-y-3">
                <h2 className="font-mono text-xs font-medium text-primary">
                  {ui.topicsLabel}
                </h2>
                <ul className="flex flex-wrap gap-1.5">
                  {tags.map((tag, tagIdx) => (
                    <li key={`${tag}-${tagIdx}`}>
                      <Badge
                        variant="outline"
                        className="font-mono text-xs font-normal"
                      >
                        {tag}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {relatedProject ? (
              <section className="border-t border-border pt-4 space-y-3">
                <h2 className="font-mono text-xs font-medium text-primary">
                  {ui.relatedProjectHeading}
                </h2>
                <Link
                  href={localizePath(
                    `/projects/${relatedProject.slug}`,
                    activeLocale
                  )}
                  className="group block rounded-lg border border-border bg-card p-4 min-h-[44px] transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring space-y-1.5"
                >
                  {relatedProject.project_type ? (
                    <p className="font-mono text-xs text-muted-foreground">
                      {relatedProject.project_type}
                    </p>
                  ) : null}
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {relatedProject.title}
                  </p>
                  {relatedProject.description ? (
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {relatedProject.description}
                    </p>
                  ) : null}
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-primary">
                    <PendingLinkContent
                      mode="overlay"
                      delayClass="delay-150"
                      pendingLabel={navLoadingLabel}
                    >
                      <span>{ui.viewRelatedProject}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </PendingLinkContent>
                  </span>
                </Link>
              </section>
            ) : null}
          </aside>
        </div>

        {publishedPosts.length > 1 && (prevPost || nextPost) && (
          <nav
            aria-label={ui.otherPostsNavAriaLabel}
            className="mt-16 pt-8 border-t border-border grid sm:grid-cols-2 gap-4"
          >
            {prevPost ? (
              <Link
                href={localizePath(`/blog/${prevPost.slug}`, activeLocale)}
                className="group flex flex-col gap-1 rounded-md border border-border bg-card p-4 min-h-[44px] transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="inline-flex items-center font-mono text-xs text-muted-foreground">
                  <PendingLinkContent
                    mode="overlay"
                    delayClass="delay-150"
                    pendingLabel={navLoadingLabel}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ui.previousPost}</span>
                  </PendingLinkContent>
                </span>
                <span
                  lang={prevPost.original_language || undefined}
                  className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors"
                >
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextPost ? (
              <Link
                href={localizePath(`/blog/${nextPost.slug}`, activeLocale)}
                className="group flex flex-col items-end text-right gap-1 rounded-md border border-border bg-card p-4 min-h-[44px] transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="inline-flex items-center font-mono text-xs text-muted-foreground">
                  <PendingLinkContent
                    mode="overlay"
                    delayClass="delay-150"
                    pendingLabel={navLoadingLabel}
                  >
                    <span>{ui.nextPost}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </PendingLinkContent>
                </span>
                <span
                  lang={nextPost.original_language || undefined}
                  className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors"
                >
                  {nextPost.title}
                </span>
              </Link>
            ) : null}
          </nav>
        )}
      </article>
    </main>
  );
}