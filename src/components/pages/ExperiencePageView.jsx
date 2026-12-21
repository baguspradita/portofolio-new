import Link from "next/link";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_LOCALE,
  localizePath,
  normalizeLocale,
} from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { buildExperiencePageSchema } from "@/lib/i18n/schema";
import { formatCountSubtitle, getUiDictionary } from "@/lib/i18n/ui";
import { ArrowRight } from "lucide-react";

export default function ExperiencePageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const {
    workExperiences,
    otherExperiences,
    educationHistory,
    awardsAndCertifications,
  } = getLocalizedContent(activeLocale);
  const dict = getUiDictionary(activeLocale);
  const ui = dict.experience;
  const sectionSubtitles = {
    work: formatCountSubtitle("work", workExperiences.length, activeLocale),
    committees: formatCountSubtitle(
      "committees",
      otherExperiences.length,
      activeLocale
    ),
    education: formatCountSubtitle(
      "education",
      educationHistory.length,
      activeLocale
    ),
    certifications: formatCountSubtitle(
      "certifications",
      awardsAndCertifications.length,
      activeLocale
    ),
  };

  return (
    <main id="main-content" className="route-enter">
      <JsonLd data={buildExperiencePageSchema(activeLocale)} />
      <section className="pt-28 pb-10 md:pt-36 md:pb-12 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-medium text-primary">
              {ui.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {ui.heading}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {ui.description}
            </p>
          </div>
        </div>
      </section>

      <ExperienceTimeline
        workExperiences={workExperiences}
        otherExperiences={otherExperiences}
        educationHistory={educationHistory}
        awardsAndCertifications={awardsAndCertifications}
        locale={activeLocale}
        ui={ui}
        sectionSubtitles={sectionSubtitles}
        certPreviewUi={dict.certificatePreview}
        navLoadingLabel={dict.navbar.loadingPage}
      />

      <section className="py-16 md:py-20 border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold tracking-tight">
              {ui.cta.heading}
            </h2>
            <p className="text-sm text-muted-foreground">
              {ui.cta.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button asChild>
              <Link href={localizePath("/contact", activeLocale)}>
                <span>{ui.cta.contactButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={localizePath("/projects", activeLocale)}>
                {ui.cta.projectsButton}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}