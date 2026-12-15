import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE, localizePath } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { ArrowRight, Mail } from "lucide-react";

export default function HomeContactCta({
  profile,
  locale = DEFAULT_LOCALE,
}) {
  const localizedProfile = getLocalizedContent(locale).profile;
  const activeProfile = profile ?? localizedProfile;
  const ui = getUiDictionary(locale).homeContactCta;

  const heading =
    activeProfile?.contact_heading || localizedProfile.contact_heading;
  const subheading =
    activeProfile?.contact_subheading || localizedProfile.contact_subheading;
  const isAvailable =
    typeof activeProfile?.is_available === "boolean"
      ? activeProfile.is_available
      : localizedProfile.is_available;
  const availabilityText =
    activeProfile?.availability_text || localizedProfile.availability_text;

  return (
    <section className="py-12 md:py-20 bg-muted/30 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                {heading}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {subheading}
              </p>
              <p className="flex items-center gap-2 pt-1 text-sm font-medium text-foreground">
                <span
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    isAvailable
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : "bg-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
                <span>{availabilityText}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild>
                <Link href={localizePath("/contact", locale)}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.openContactCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={localizePath("/experience", locale)}>
                  {ui.viewExperienceCta}
                </Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
