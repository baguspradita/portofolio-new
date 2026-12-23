"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PendingLinkContent } from "@/components/LinkPendingIndicator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_LOCALE,
  localizePath,
  normalizeLocale,
} from "@/lib/i18n/config";
import { formatTemplate, getSafeHttpUrl } from "@/lib/utils";
import { ArrowRight, ExternalLink } from "lucide-react";

const ALL_FILTER_KEY = "all";
const MAX_VISIBLE_TAGS = 6;
const POST_TYPE_ORDER = ["journal", "article"];
const EMPTY_TYPE_LABELS = {};
const EMPTY_LANG_LABELS = {};

function buildJournalVenueLine(journal) {
  if (!journal || typeof journal !== "object") {
    return "";
  }

  const parts = [];
  if (typeof journal.name === "string" && journal.name.trim()) {
    parts.push(journal.name.trim());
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
  const volumeYear = [volumePart, yearPart].filter(Boolean).join(" ");
  if (volumeYear) {
    parts.push(volumeYear);
  }

  if (typeof journal.pages === "string" && journal.pages.trim()) {
    parts.push(`pp. ${journal.pages.trim()}`);
  }

  return parts.join(" · ");
}

export default function BlogCatalog({
  posts = [],
  ui,
  navLoadingLabel,
  locale = DEFAULT_LOCALE,
}) {
  const activeLocale = normalizeLocale(locale);
  const catalogUi = ui ?? {};
  const allFilterLabel = catalogUi.allFilterLabel ?? "All";
  const typeLabels = catalogUi.typeLabels ?? EMPTY_TYPE_LABELS;
  const languageShortLabels =
    catalogUi.originalLanguageShort ?? EMPTY_LANG_LABELS;
  const postItems = useMemo(
    () => (Array.isArray(posts) ? posts : []),
    [posts]
  );
  const [activeFilter, setActiveFilter] = useState(ALL_FILTER_KEY);

  const filterOptions = useMemo(() => {
    const counts = new Map();
    for (const post of postItems) {
      const typeKey = typeof post?.type === "string" ? post.type.trim() : "";
      if (!typeKey) {
        continue;
      }
      counts.set(typeKey, (counts.get(typeKey) ?? 0) + 1);
    }

    if (counts.size < 2) {
      return [];
    }

    const orderedTypes = [...counts.keys()].sort((first, second) => {
      const rankA = POST_TYPE_ORDER.indexOf(first);
      const rankB = POST_TYPE_ORDER.indexOf(second);
      const safeRankA = rankA >= 0 ? rankA : Number.MAX_SAFE_INTEGER;
      const safeRankB = rankB >= 0 ? rankB : Number.MAX_SAFE_INTEGER;
      if (safeRankA !== safeRankB) {
        return safeRankA - safeRankB;
      }
      return first.localeCompare(second);
    });

    return [
      {
        key: ALL_FILTER_KEY,
        label: allFilterLabel,
        count: postItems.length,
      },
      ...orderedTypes.map((typeKey) => ({
        key: typeKey,
        label: typeLabels[typeKey] ?? typeKey,
        count: counts.get(typeKey) ?? 0,
      })),
    ];
  }, [postItems, allFilterLabel, typeLabels]);

  const effectiveFilter =
    filterOptions.length > 0 ? activeFilter : ALL_FILTER_KEY;

  const filteredPosts = useMemo(() => {
    if (effectiveFilter === ALL_FILTER_KEY) {
      return postItems;
    }
    return postItems.filter((post) => post?.type === effectiveFilter);
  }, [postItems, effectiveFilter]);

  return (
    <section className="pt-24 pb-16 sm:pt-28 sm:pb-24 md:pt-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="font-mono text-xs font-medium text-primary">
            {catalogUi.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            {catalogUi.heading}
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            {catalogUi.description}
          </p>
        </div>

        {filterOptions.length >= 2 && (
          <div
            role="group"
            aria-label={catalogUi.filterAriaLabel}
            className="flex flex-wrap items-center gap-2 border-t border-border py-4"
          >
            {filterOptions.map((option) => {
              const isActive = effectiveFilter === option.key;
              return (
                <Button
                  key={option.key}
                  type="button"
                  size="sm"
                  variant={isActive ? "default" : "outline"}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className="font-mono text-xs"
                >
                  <span>{option.label}</span>
                  <span
                    className={
                      isActive ? "opacity-80" : "text-muted-foreground"
                    }
                  >
                    ({option.count})
                  </span>
                </Button>
              );
            })}
          </div>
        )}

        {filteredPosts.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-8 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              {catalogUi.emptyMessage}
            </p>
            {effectiveFilter !== ALL_FILTER_KEY && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveFilter(ALL_FILTER_KEY)}
              >
                {catalogUi.resetFilterLabel}
              </Button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-border border-y border-border">
            {filteredPosts.map((post, idx) => {
              const postHref = localizePath(`/blog/${post.slug}`, activeLocale);
              const typeLabel = typeLabels[post.type] ?? post.type;
              const langShort =
                languageShortLabels[post.original_language] ??
                (typeof post.original_language === "string"
                  ? post.original_language.toUpperCase()
                  : "");
              const readingTime =
                Number.isFinite(post.reading_minutes) &&
                post.reading_minutes > 0 &&
                catalogUi.readingTimeTemplate
                  ? formatTemplate(catalogUi.readingTimeTemplate, {
                      minutes: post.reading_minutes,
                    })
                  : "";
              const venueLine = buildJournalVenueLine(post.journal);
              const summaryText =
                typeof post.summary === "string"
                  ? post.summary
                  : (post.summary?.[activeLocale] ?? "");
              const visibleTags = Array.isArray(post.tags)
                ? post.tags.slice(0, MAX_VISIBLE_TAGS)
                : [];
              const safeExternalUrl = getSafeHttpUrl(post.external_url);

              return (
                <article
                  key={post.id ?? `${post.slug ?? "post"}-${idx}`}
                  className="py-8 space-y-4 min-w-0"
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-muted-foreground">
                    {typeLabel ? (
                      <span className="font-mono font-medium text-primary">
                        {typeLabel}
                      </span>
                    ) : null}
                    {langShort ? (
                      <span className="inline-flex items-center rounded-[3px] border border-border px-1.5 py-0.5 font-mono text-[11px] font-medium leading-none text-foreground">
                        {langShort}
                      </span>
                    ) : null}
                    {post.formattedDate ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <time dateTime={post.date_published || undefined}>
                          {post.formattedDate}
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

                  <div className="space-y-2 min-w-0">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-foreground">
                      <Link
                        href={postHref}
                        lang={post.original_language || undefined}
                        className="hover:text-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    {(venueLine || post.doi) && (
                      <p className="text-sm text-muted-foreground leading-relaxed [overflow-wrap:anywhere]">
                        {venueLine ? <span>{venueLine}</span> : null}
                        {venueLine && post.doi ? (
                          <span aria-hidden="true"> · </span>
                        ) : null}
                        {post.doi ? (
                          <span className="font-mono text-xs">
                            DOI: {post.doi}
                          </span>
                        ) : null}
                      </p>
                    )}
                  </div>

                  {summaryText ? (
                    <p className="max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {summaryText}
                    </p>
                  ) : null}

                  {visibleTags.length > 0 && (
                    <ul
                      aria-label={catalogUi.topicsLabel}
                      className="flex flex-wrap gap-1.5"
                    >
                      {visibleTags.map((tag, tagIdx) => (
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
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <Button size="sm" asChild>
                      <Link href={postHref}>
                        <PendingLinkContent
                          mode="overlay"
                          delayClass="delay-150"
                          pendingLabel={navLoadingLabel}
                        >
                          <span>
                            {post.type === "journal"
                              ? catalogUi.readSummaryCta
                              : (catalogUi.readArticleCta ??
                                catalogUi.readSummaryCta)}
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </PendingLinkContent>
                      </Link>
                    </Button>
                    {safeExternalUrl ? (
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={safeExternalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{catalogUi.readJournalCta}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}