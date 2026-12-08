import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { defaultContent } from "@/lib/default-content";
import { getSafeMediaUrl } from "@/lib/utils";
import { Download, Mail } from "lucide-react";

export default function Hero({ profile = defaultContent.profile }) {
  const displayName =
    profile?.display_name || defaultContent.profile.display_name;
  const nameLines = displayName.split(/\r?\n/);
  const roleTitle = profile?.role_title || defaultContent.profile.role_title;
  const heroDescription =
    profile?.hero_description || defaultContent.profile.hero_description;
  const isAvailable =
    typeof profile?.is_available === "boolean"
      ? profile.is_available
      : defaultContent.profile.is_available;
  const availabilityText =
    profile?.availability_text || defaultContent.profile.availability_text;
  const heroFocus = profile?.hero_focus || defaultContent.profile.hero_focus;
  const heroCoreStack =
    profile?.hero_core_stack || defaultContent.profile.hero_core_stack;
  const fullName = profile?.full_name || defaultContent.profile.full_name;
  const cvUrl = getSafeMediaUrl(profile?.cv_url);
  const avatarUrl = getSafeMediaUrl(profile?.avatar_url);

  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 border-b border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <ScrollReveal>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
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
                  <a href="#projects">View Projects</a>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/contact">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Get in Touch
                  </Link>
                </Button>
                {cvUrl ? (
                  <Button variant="outline" asChild>
                    <a
                      href={cvUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download CV (PDF)</span>
                    </a>
                  </Button>
                ) : (
                  // TODO: Set cv_url in src/lib/default-content.js (e.g. /cv.pdf) once public/cv.pdf is uploaded.
                  <Button
                    variant="outline"
                    disabled
                    title="Upload public/cv.pdf and set cv_url in src/lib/default-content.js"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>CV (Coming Soon)</span>
                  </Button>
                )}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1} className="lg:col-span-4 space-y-6">
            {avatarUrl && (
              <div className="w-36 sm:w-40 aspect-[2/3] rounded-lg border border-border bg-zinc-200/80 dark:bg-zinc-800/90 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarUrl}
                  alt={`Portrait of ${fullName}`}
                  width={412}
                  height={605}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <dl className="border-t lg:border-t-0 lg:border-l-2 border-border lg:border-primary/60 pt-6 lg:pt-0 lg:pl-5 space-y-4">
              <div>
                <dt className="font-mono text-xs text-muted-foreground">
                  Status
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
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {heroFocus}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">
                  Core Stack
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