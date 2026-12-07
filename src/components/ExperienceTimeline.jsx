import { Badge } from "@/components/ui/badge";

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
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.role}
                  </h3>
                  {item.is_placeholder && (
                    <Badge
                      variant="outline"
                      className="font-mono text-xs font-normal text-muted-foreground"
                    >
                      Template Placeholder
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-medium text-primary">
                  {item.organization}
                </p>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-muted-foreground shrink-0">
                <p>{item.period}</p>
                {item.location && <p className="mt-0.5">{item.location}</p>}
              </div>
            </div>

            {Array.isArray(item.summary) && item.summary.length > 0 && (
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
                {item.summary.map((bullet, bIdx) => (
                  <li key={`${item.id}-b-${bIdx}`}>{bullet}</li>
                ))}
              </ul>
            )}

            {Array.isArray(item.tags) && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag, tIdx) => (
                  <Badge
                    key={`${item.id}-t-${tIdx}`}
                    variant="secondary"
                    className="font-mono text-xs font-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </>
        )}
      />

      <TimelineSection
        title="Organizations &amp; Campus"
        items={otherExperiences}
        emptyMessage="No organization or campus roles added yet."
        renderEntry={(item) => (
          <>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.role}
                  </h3>
                  {item.is_placeholder && (
                    <Badge
                      variant="outline"
                      className="font-mono text-xs font-normal text-muted-foreground"
                    >
                      Template Placeholder
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-medium text-primary">
                  {item.organization}
                </p>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-muted-foreground shrink-0">
                <p>{item.period}</p>
                {item.location && <p className="mt-0.5">{item.location}</p>}
              </div>
            </div>

            {Array.isArray(item.summary) && item.summary.length > 0 && (
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
                {item.summary.map((bullet, bIdx) => (
                  <li key={`${item.id}-b-${bIdx}`}>{bullet}</li>
                ))}
              </ul>
            )}

            {Array.isArray(item.tags) && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag, tIdx) => (
                  <Badge
                    key={`${item.id}-t-${tIdx}`}
                    variant="secondary"
                    className="font-mono text-xs font-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </>
        )}
      />

      <TimelineSection
        title="Education"
        items={educationHistory}
        emptyMessage="No education entries added yet."
        renderEntry={(item) => (
          <>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.degree}
                  </h3>
                  {item.is_placeholder && (
                    <Badge
                      variant="outline"
                      className="font-mono text-xs font-normal text-muted-foreground"
                    >
                      Template Placeholder
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-medium text-primary">
                  {item.institution}
                </p>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-muted-foreground shrink-0">
                <p>{item.period}</p>
                {item.location && <p className="mt-0.5">{item.location}</p>}
              </div>
            </div>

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
        renderEntry={(item) => (
          <>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  {item.is_placeholder && (
                    <Badge
                      variant="outline"
                      className="font-mono text-xs font-normal text-muted-foreground"
                    >
                      Template Placeholder
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-medium text-primary">
                  {item.issuer}
                </p>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-muted-foreground shrink-0">
                <p>{item.period}</p>
              </div>
            </div>

            {item.description && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
}
