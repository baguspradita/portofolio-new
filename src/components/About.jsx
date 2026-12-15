import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DEFAULT_LOCALE, localizePath } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { getIconComponent } from "@/lib/icons";
import { ArrowRight } from "lucide-react";

export default function About({
  profile,
  focusAreas,
  locale = DEFAULT_LOCALE,
}) {
  const localized = getLocalizedContent(locale);
  const activeProfile = profile ?? localized.profile;
  const ui = getUiDictionary(locale).about;

  const aboutBio1 = activeProfile?.about_bio_1 || localized.profile.about_bio_1;
  const aboutBio2 = activeProfile?.about_bio_2 || localized.profile.about_bio_2;
  const items = Array.isArray(focusAreas) ? focusAreas : localized.focusAreas;

  return (
    <section id="about" className="py-14 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-3 space-y-6">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                {ui.heading}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{aboutBio1}</p>
                <p>{aboutBio2}</p>
              </div>
              <div className="pt-4">
                <Link
                  href={localizePath("/experience", locale)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] md:min-h-9 font-mono text-xs font-medium text-primary hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>{ui.viewExperienceLink}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {items.length > 0 && (
            <ScrollReveal delay={0.1} className="lg:col-span-2">
              <ul className="divide-y divide-border border-y border-border">
                {items.map((area, idx) => {
                  const Icon = getIconComponent(area?.icon_key);
                  return (
                    <li
                      key={area?.id ?? `${area?.title ?? "focus"}-${idx}`}
                      className="py-4 flex items-start gap-3"
                    >
                      <Icon
                        className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {area?.title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                          {area?.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}