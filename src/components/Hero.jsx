import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DEFAULT_LOCALE, localizePath } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { formatTemplate, getUiDictionary } from "@/lib/i18n/ui";
import { getSafeMediaUrl } from "@/lib/utils";
import { Download, Mail } from "lucide-react";

export default function Hero({ profile, locale = DEFAULT_LOCALE }) {
  const localizedProfile = getLocalizedContent(locale).profile;
  const activeProfile = profile ?? localizedProfile;
  const ui = getUiDictionary(locale).hero;

  const displayName =
    activeProfile?.display_name || localizedProfile.display_name;
  const nameLines = displayName.split(/\r?\n/);
  const roleTitle = activeProfile?.role_title || localizedProfile.role_title;
  const heroDescription =
    activeProfile?.hero_description || localizedProfile.hero_description;
  const isAvailable =
    typeof activeProfile?.is_available === "boolean"
      ? activeProfile.is_available
      : localizedProfile.is_available;
  const availabilityText =
    activeProfile?.availability_text || localizedProfile.availability_text;
  const heroFocus = activeProfile?.hero_focus || localizedProfile.hero_focus;
  const heroCoreStack =
    activeProfile?.hero_core_stack || localizedProfile.hero_core_stack;
  const fullName = activeProfile?.full_name || localizedProfile.full_name;
  const cvUrl = getSafeMediaUrl(activeProfile?.cv_url);
  const avatarUrl = getSafeMediaUrl(activeProfile?.avatar_url);

  return (
    <section className="pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 border-b border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <ScrollReveal>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-5 sm:mb-6">
                {nameLines.map((line, index) => (
                  <Fragment key={`${index}-${line}`}>
                    {index > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="max-w-lg space-y-3 mb-8">
                <p className="text-lg font-medium text-foreground">
                  {roleTitle}
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {heroDescription}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild>
                  <a href="#projects">{ui.viewProjectsCta}</a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={localizePath("/contact", locale)}>
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {ui.getInTouchCta}
                  </Link>
                </Button>
                {/* Optional CV button renders automatically once profile.cv_url is configured */}
                {cvUrl && (
                  <Button variant="outline" asChild>
                    <a
                      href={cvUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{ui.downloadCvCta}</span>
                    </a>
                  </Button>
                )}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal
            delay={0.1}
            className="lg:col-span-4 flex flex-row items-center gap-4 sm:gap-6 lg:flex-col lg:items-start"
          >
            {avatarUrl && (
              <div className="w-24 sm:w-32 lg:w-40 aspect-[2/3] shrink-0 rounded-lg border border-border bg-zinc-200/80 dark:bg-zinc-800/90 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarUrl}
                  alt={formatTemplate(ui.portraitAltTemplate, { name: fullName })}
                  width={412}
                  height={605}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <dl className="min-w-0 flex-1 border-l-2 border-primary/60 pl-4 lg:pl-5 space-y-3 sm:space-y-4">
              <div>
                <dt className="font-mono text-xs text-muted-foreground">
                  {ui.statusLabel}
                </dt>
                <dd className="mt-1 flex items-center gap-2 text-sm font-medium text-foreground">
                  <span
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      isAvailable
                        ? "bg-emerald-600 dark:bg-emerald-400"
                        : "bg-muted-foreground"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{availabilityText}</span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">
                  {ui.focusLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {heroFocus}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">
                  {ui.coreStackLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {heroCoreStack}
                </dd>
              </div>
            </dl>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}