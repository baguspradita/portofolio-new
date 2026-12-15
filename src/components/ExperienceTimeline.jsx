"use client";

import Link from "next/link";
import { useState } from "react";
import CertificatePreviewButton from "@/components/CertificatePreviewButton";
import { PendingLinkContent } from "@/components/LinkPendingIndicator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NAVBAR_LABELS } from "@/lib/i18n/chrome-labels";
import { DEFAULT_LOCALE, localizePath, normalizeLocale } from "@/lib/i18n/config";
import { getSafeHttpUrl, getSafeMediaUrl } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

const CURRENT_PERIOD_PATTERN = /\b(present|sekarang|saat ini)\b/i;

function isCurrentPeriod(item) {
  if (typeof item === "string") {
    return CURRENT_PERIOD_PATTERN.test(item);
  }
  return (
    Boolean(item?.is_current) ||
    (typeof item?.period === "string" && CURRENT_PERIOD_PATTERN.test(item.period))
  );
}

function TimelineSection({
  id,
  title,
  subtitle,
  items,
  emptyMessage,
  variant = "cards",
  withSpine = false,
  renderEntry,
}) {
  const list = Array.isArray(items) ? items : [];

  return (
    <section
      id={id}
      className="py-12 md:py-16 scroll-mt-20"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 min-w-0 lg:sticky lg:top-24 space-y-1.5">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="lg:col-span-8 min-w-0">
          {list.length === 0 ? (
            <p className="text-sm text-muted-foreground">{emptyMessage}</p>
          ) : variant === "hairline" ? (
            <ul className="divide-y divide-border border-y border-border">
              {list.map((item, idx) => (
                <li
                  key={item?.id ?? `${title}-${idx}`}
                  className="py-5 space-y-3 min-w-0"
                >
                  {renderEntry(item)}
                </li>
              ))}
            </ul>
          ) : withSpine ? (
            <ul className="relative space-y-6 sm:pl-6 sm:border-l sm:border-border">
              {list.map((item, idx) => {
                const isLatestOrCurrent = idx === 0 || isCurrentPeriod(item);
                return (
                  <li
                    key={item?.id ?? `${title}-${idx}`}
                    className="relative rounded-lg border border-border bg-card p-5 sm:p-6 space-y-4 min-w-0"
                  >
                    <span
                      className={`hidden sm:block absolute -left-[29px] top-7 h-2.5 w-2.5 rounded-full border-2 ${
                        isLatestOrCurrent
                          ? "border-primary bg-primary"
                          : "border-border bg-background"
                      }`}
                      aria-hidden="true"
                    />
                    {renderEntry(item)}
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="space-y-4">
              {list.map((item, idx) => (
                <li
                  key={item?.id ?? `${title}-${idx}`}
                  className="rounded-lg border border-border bg-card p-5 sm:p-6 space-y-4 min-w-0"
                >
                  {renderEntry(item)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function TimelineEntryHeader({
  title,
  subtitle,
  meta,
  period,
  location,
  isPlaceholder,
  placeholderLabel,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
      <div className="space-y-1 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          {isPlaceholder && (
            <Badge
              variant="outline"
              className="font-mono text-xs font-normal text-muted-foreground"
            >
              {placeholderLabel}
            </Badge>
          )}
        </div>
        {subtitle && (
          <p className="text-sm font-medium text-primary">{subtitle}</p>
        )}
        {meta && (
          <p className="font-mono text-xs text-muted-foreground">{meta}</p>
        )}
      </div>
      {(period || location) && (
        <div className="text-left sm:text-right font-mono text-xs text-muted-foreground shrink-0">
          {period && <p>{period}</p>}
          {location && <p className="mt-0.5">{location}</p>}
        </div>
      )}
    </div>
  );
}

function TimelineEntryDetails({
  summary,
  tags,
  relatedProjects,
  itemId,
  compact = false,
  caseStudiesBuiltLabel,
  navLoadingLabel = "",
  locale = DEFAULT_LOCALE,
}) {
  const projectsList = Array.isArray(relatedProjects)
    ? relatedProjects.filter(
        (proj) => typeof proj?.slug === "string" && proj.slug.trim()
      )
    : [];

  return (
    <>
      {Array.isArray(summary) && summary.length > 0 && (
        <ul
          className={`${
            compact ? "space-y-1.5" : "space-y-2"
          } text-sm text-muted-foreground leading-relaxed list-disc pl-5`}
        >
          {summary.map((bullet, bIdx) => (
            <li key={`${itemId}-b-${bIdx}`}>{bullet}</li>
          ))}
        </ul>
      )}

      {projectsList.length > 0 && (
        <div className="pt-1 space-y-2 border-t border-border/60">
          <p className="font-mono text-xs text-muted-foreground pt-2">
            {caseStudiesBuiltLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {projectsList.map((proj) => (
              <Link
                key={proj.slug}
                href={localizePath(`/projects/${proj.slug}`, locale)}
                className="inline-flex items-center min-h-[44px] sm:min-h-8 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <PendingLinkContent
                  mode="overlay"
                  delayClass="delay-150"
                  pendingLabel={navLoadingLabel}
                >
                  {proj.label}
                </PendingLinkContent>
              </Link>
            ))}
          </div>
        </div>
      )}

      {Array.isArray(tags) && tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag, tIdx) => (
            <Badge
              key={`${itemId}-t-${tIdx}`}
              variant="secondary"
              className="font-mono text-xs font-normal"
            >
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </>
  );
}

export default function ExperienceTimeline({
  workExperiences = [],
  otherExperiences = [],
  educationHistory = [],
  awardsAndCertifications = [],
  locale = DEFAULT_LOCALE,
  ui,
  sectionSubtitles,
  certPreviewUi,
  navLoadingLabel,
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const activeLocale = normalizeLocale(locale);
  const timelineUi = ui ?? {};
  const tabsUi = timelineUi.tabs ?? {};
  const sectionsUi = timelineUi.sections ?? {};
  const subtitles = sectionSubtitles ?? {};
  const resolvedNavLoadingLabel =
    navLoadingLabel ??
    (NAVBAR_LABELS[activeLocale] ?? NAVBAR_LABELS[DEFAULT_LOCALE]).loadingPage;

  const workCount = Array.isArray(workExperiences) ? workExperiences.length : 0;
  const committeeCount = Array.isArray(otherExperiences)
    ? otherExperiences.length
    : 0;
  const educationCount = Array.isArray(educationHistory)
    ? educationHistory.length
    : 0;
  const certCount = Array.isArray(awardsAndCertifications)
    ? awardsAndCertifications.length
    : 0;
  const totalCount = workCount + committeeCount + educationCount + certCount;

  const filterTabs = [
    { id: "all", label: tabsUi.all ?? "All", count: totalCount },
    { id: "work", label: tabsUi.work ?? "Work", count: workCount },
    {
      id: "committees",
      label: tabsUi.committees ?? "Committees",
      count: committeeCount,
    },
    {
      id: "education",
      label: tabsUi.education ?? "Education",
      count: educationCount,
    },
    {
      id: "certifications",
      label: tabsUi.certifications ?? "Certifications",
      count: certCount,
    },
  ];

  const showSection = (sectionId) =>
    activeFilter === "all" || activeFilter === sectionId;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        role="group"
        aria-label={timelineUi.filterAriaLabel}
        className="flex flex-wrap items-center gap-2 border-b border-border py-4"
      >
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <Button
              key={tab.id}
              type="button"
              size="sm"
              variant={isActive ? "default" : "outline"}
              aria-pressed={isActive}
              onClick={() => setActiveFilter(tab.id)}
              className="font-mono text-xs"
            >
              <span>{tab.label}</span>
              <span
                className={isActive ? "opacity-80" : "text-muted-foreground"}
              >
                ({tab.count})
              </span>
            </Button>
          );
        })}
      </div>

      <div className="divide-y divide-border">
      {showSection("work") && (
        <TimelineSection
          id="work"
          title={sectionsUi.work?.title ?? tabsUi.work ?? "Work"}
          subtitle={subtitles.work}
          items={workExperiences}
          emptyMessage={sectionsUi.work?.emptyMessage ?? ""}
          withSpine
          renderEntry={(item) => (
            <>
              <TimelineEntryHeader
                title={item.role}
                subtitle={item.organization}
                period={item.period}
                location={item.location}
                isPlaceholder={item.is_placeholder}
                placeholderLabel={timelineUi.placeholderBadge}
              />
              <TimelineEntryDetails
                summary={item.summary}
                tags={item.tags}
                relatedProjects={item.relatedProjects}
                itemId={item.id}
                caseStudiesBuiltLabel={timelineUi.caseStudiesBuiltLabel}
                navLoadingLabel={resolvedNavLoadingLabel}
                locale={activeLocale}
              />
            </>
          )}
        />
      )}

      {showSection("committees") && (
        <TimelineSection
          id="committees"
          title={sectionsUi.committees?.title ?? tabsUi.committees ?? "Committees"}
          subtitle={subtitles.committees}
          items={otherExperiences}
          emptyMessage={sectionsUi.committees?.emptyMessage ?? ""}
          variant="hairline"
          renderEntry={(item) => (
            <>
              <TimelineEntryHeader
                title={item.role}
                subtitle={item.organization}
                period={item.period}
                location={item.location}
                isPlaceholder={item.is_placeholder}
                placeholderLabel={timelineUi.placeholderBadge}
              />
              <TimelineEntryDetails
                summary={item.summary}
                tags={item.tags}
                itemId={item.id}
                compact
                caseStudiesBuiltLabel={timelineUi.caseStudiesBuiltLabel}
                navLoadingLabel={resolvedNavLoadingLabel}
                locale={activeLocale}
              />
            </>
          )}
        />
      )}

      {showSection("education") && (
        <TimelineSection
          id="education"
          title={sectionsUi.education?.title ?? tabsUi.education ?? "Education"}
          subtitle={subtitles.education}
          items={educationHistory}
          emptyMessage={sectionsUi.education?.emptyMessage ?? ""}
          withSpine
          renderEntry={(item) => (
            <>
              <TimelineEntryHeader
                title={item.degree}
                subtitle={item.institution}
                period={item.period}
                location={item.location}
                isPlaceholder={item.is_placeholder}
                placeholderLabel={timelineUi.placeholderBadge}
              />

              {item.details && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.details}
                </p>
              )}
            </>
          )}
        />
      )}

      {showSection("certifications") && (
        <TimelineSection
          id="certifications"
          title={
            sectionsUi.certifications?.title ??
            tabsUi.certifications ??
            "Certifications"
          }
          subtitle={subtitles.certifications}
          items={awardsAndCertifications}
          emptyMessage={sectionsUi.certifications?.emptyMessage ?? ""}
          renderEntry={(item) => {
            const safeCertificateUrl = getSafeMediaUrl(item.certificate_url);
            const safeCredentialUrl = getSafeHttpUrl(item.credential_url);

            return (
              <>
                <TimelineEntryHeader
                  title={item.title}
                  subtitle={item.issuer}
                  meta={item.credential_id}
                  period={item.period}
                  isPlaceholder={item.is_placeholder}
                  placeholderLabel={timelineUi.placeholderBadge}
                />

                {item.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                )}

                {(safeCertificateUrl || safeCredentialUrl) && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {safeCertificateUrl && (
                      <CertificatePreviewButton
                        title={item.title}
                        issuer={item.issuer}
                        period={item.period}
                        certificateUrl={safeCertificateUrl}
                        ui={certPreviewUi}
                      />
                    )}
                    {safeCredentialUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={safeCredentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{timelineUi.verifyCredentialLabel}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </>
            );
          }}
        />
      )}
      </div>
    </div>
  );
}
