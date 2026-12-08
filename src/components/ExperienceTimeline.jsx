import CertificatePreviewButton from "@/components/CertificatePreviewButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSafeHttpUrl, getSafeMediaUrl } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

function TimelineSection({ title, items, emptyMessage, renderEntry }) {
  const list = Array.isArray(items) ? items : [];

  return (
    <section className="py-12 md:py-16 border-t border-border first:border-t-0">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 min-w-0">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        </div>

        <div className="lg:col-span-8 min-w-0">
          {list.length === 0 ? (
            <p className="text-sm text-muted-foreground">{emptyMessage}</p>
          ) : (
            <ul className="space-y-6">
              {list.map((item, idx) => (
                <li
                  key={item?.id ?? `${title}-${idx}`}
                  className="rounded-lg border border-border bg-card p-6 space-y-4 min-w-0"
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
              Template Placeholder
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

function TimelineEntryDetails({ summary, tags, itemId }) {
  return (
    <>
      {Array.isArray(summary) && summary.length > 0 && (
        <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
          {summary.map((bullet, bIdx) => (
            <li key={`${itemId}-b-${bIdx}`}>{bullet}</li>
          ))}
        </ul>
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
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <TimelineSection
        title="Work &amp; Internship"
        items={workExperiences}
        emptyMessage="No work or internship entries added yet."
        renderEntry={(item) => (
          <>
            <TimelineEntryHeader
              title={item.role}
              subtitle={item.organization}
              period={item.period}
              location={item.location}
              isPlaceholder={item.is_placeholder}
            />
            <TimelineEntryDetails
              summary={item.summary}
              tags={item.tags}
              itemId={item.id}
            />
          </>
        )}
      />

      <TimelineSection
        title="Committees &amp; Civic Experience"
        items={otherExperiences}
        emptyMessage="No committee or civic roles added yet."
        renderEntry={(item) => (
          <>
            <TimelineEntryHeader
              title={item.role}
              subtitle={item.organization}
              period={item.period}
              location={item.location}
              isPlaceholder={item.is_placeholder}
            />
            <TimelineEntryDetails
              summary={item.summary}
              tags={item.tags}
              itemId={item.id}
            />
          </>
        )}
      />

      <TimelineSection
        title="Education"
        items={educationHistory}
        emptyMessage="No education entries added yet."
        renderEntry={(item) => (
          <>
            <TimelineEntryHeader
              title={item.degree}
              subtitle={item.institution}
              period={item.period}
              location={item.location}
              isPlaceholder={item.is_placeholder}
            />

            {item.details && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.details}
              </p>
            )}
          </>
        )}
      />

      <TimelineSection
        title="Awards &amp; Certifications"
        items={awardsAndCertifications}
        emptyMessage="No awards or certifications added yet."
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
                    />
                  )}
                  {safeCredentialUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={safeCredentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </>
          );
        }}
      />
    </div>
  );
}
