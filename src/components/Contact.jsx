"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { formatTemplate, getUiDictionary } from "@/lib/i18n/ui";
import { getIconComponent } from "@/lib/icons";
import { CONTROL_CHAR_PATTERN, getSafeHttpUrl } from "@/lib/utils";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";

const BASIC_EMAIL_PATTERN = /^[^\s@<>?]+@[^\s@<>?]+\.[^\s@<>?]+$/;

function getSafeContactEmail(profile) {
  if (typeof profile?.contact_email !== "string") {
    return "";
  }
  const trimmed = profile.contact_email.trim();
  if (
    !trimmed ||
    CONTROL_CHAR_PATTERN.test(trimmed) ||
    !BASIC_EMAIL_PATTERN.test(trimmed)
  ) {
    return "";
  }
  return trimmed;
}

export default function Contact({
  profile,
  socialLinks,
  headingLevel = "h2",
  standalone = false,
  locale = DEFAULT_LOCALE,
}) {
  const PageHeading = headingLevel === "h1" ? "h1" : "h2";
  const CardHeading = headingLevel === "h1" ? "h2" : "h3";

  const [copyState, setCopyState] = useState("idle");
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const localized = getLocalizedContent(locale);
  const ui = getUiDictionary(locale).contact;
  const activeProfile = profile ?? localized.profile;
  const contactHeading =
    activeProfile?.contact_heading || localized.profile.contact_heading;
  const contactSubheading =
    activeProfile?.contact_subheading || localized.profile.contact_subheading;
  const isAvailable =
    typeof activeProfile?.is_available === "boolean"
      ? activeProfile.is_available
      : localized.profile.is_available;
  const availabilityText =
    activeProfile?.availability_text || localized.profile.availability_text;
  const locationText = activeProfile?.location || localized.profile.location;
  const contactEmail = getSafeContactEmail(activeProfile);

  const rawSocialLinks = Array.isArray(socialLinks)
    ? socialLinks
    : localized.socialLinks;
  const safeSocialLinks = rawSocialLinks
    .map((social) => {
      const safeUrl = getSafeHttpUrl(social?.url);
      if (!safeUrl) return null;
      return {
        ...social,
        safeUrl,
      };
    })
    .filter(Boolean);

  const hasChannels = Boolean(contactEmail) || safeSocialLinks.length > 0;

  const handleCopyEmail = async () => {
    if (!contactEmail) return;
    let didCopy = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contactEmail);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const area = document.createElement("textarea");
        area.value = contactEmail;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(area);
      } catch {
        didCopy = false;
      }
    }

    setCopyState(didCopy ? "copied" : "error");
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopyState("idle");
    }, 2500);
  };

  return (
    <section
      id="contact"
      className={
        standalone ? "pt-28 pb-16 md:pt-32 md:pb-20" : "py-16 md:py-28 bg-muted/30"
      }
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <ScrollReveal className="lg:col-span-5 min-w-0">
            <div>
              <PageHeading
                className={
                  headingLevel === "h1"
                    ? "text-3xl sm:text-5xl font-bold tracking-tight"
                    : "text-3xl md:text-4xl font-bold tracking-tight"
                }
              >
                {contactHeading}
              </PageHeading>
              <p className="text-muted-foreground mt-3 leading-relaxed">
                {contactSubheading}
              </p>

              <dl className="mt-6 pt-6 border-t border-border space-y-4">
                <div className="space-y-1">
                  <dt className="font-mono text-xs text-muted-foreground">
                    {ui.statusLabel}
                  </dt>
                  <dd className="flex items-center gap-2 text-sm font-medium text-foreground">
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
                {locationText && (
                  <div className="space-y-1">
                    <dt className="font-mono text-xs text-muted-foreground">
                      {ui.locationLabel}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">
                      {locationText}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05} className="lg:col-span-7 min-w-0">
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6">
              {!hasChannels && (
                <p className="text-sm text-muted-foreground">{ui.noChannels}</p>
              )}

              {contactEmail && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <p className="font-mono text-xs text-muted-foreground">
                      {ui.directEmailEyebrow}
                    </p>
                    <CardHeading className="text-xl font-semibold tracking-tight text-foreground">
                      {ui.cardHeading}
                    </CardHeading>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {ui.cardDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-background px-4 py-2.5">
                    <a
                      href={`mailto:${contactEmail}`}
                      className="inline-flex min-h-[44px] md:min-h-8 items-center font-mono text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors break-all rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {contactEmail}
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCopyEmail}
                      aria-label={
                        copyState === "copied"
                          ? ui.copiedAria
                          : copyState === "error"
                            ? formatTemplate(ui.copyErrorAriaTemplate, {
                                email: contactEmail,
                              })
                            : formatTemplate(ui.copyAriaTemplate, {
                                email: contactEmail,
                              })
                      }
                    >
                      {copyState === "copied" ? (
                        <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {copyState === "copied"
                          ? ui.copied
                          : copyState === "error"
                            ? ui.copyFailed
                            : ui.copyEmail}
                      </span>
                    </Button>
                    <span className="sr-only" aria-live="polite">
                      {copyState === "copied"
                        ? formatTemplate(ui.copiedAnnouncementTemplate, {
                            email: contactEmail,
                          })
                        : copyState === "error"
                          ? formatTemplate(ui.copyErrorAnnouncementTemplate, {
                              email: contactEmail,
                            })
                          : ""}
                    </span>
                  </div>

                  <div className="pt-1">
                    <Button asChild>
                      <a href={`mailto:${contactEmail}`}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{ui.sendEmailCta}</span>
                      </a>
                    </Button>
                  </div>
                </div>
              )}

              {safeSocialLinks.length > 0 && (
                <div
                  className={
                    contactEmail ? "border-t border-border pt-6" : undefined
                  }
                >
                  <p className="font-mono text-xs text-muted-foreground mb-3">
                    {ui.profilesEyebrow}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {safeSocialLinks.map((social, idx) => {
                      const Icon = getIconComponent(social?.icon_key);
                      const label = social?.label || ui.externalProfileFallback;

                      return (
                        <li key={social?.id ?? `${label}-${idx}`}>
                          <a
                            href={social.safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex min-h-[44px] items-center justify-between gap-3 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary active:bg-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <Icon
                                className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                                aria-hidden="true"
                              />
                              <span className="truncate">{label}</span>
                            </span>
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
