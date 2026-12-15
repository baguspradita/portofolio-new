"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { HairlineSpinner } from "@/components/ui/LoadingIndicator";
import { getIconComponent } from "@/lib/icons";
import {
  CONTROL_CHAR_PATTERN,
  formatTemplate,
  getSafeHttpUrl,
} from "@/lib/utils";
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
  ui,
  headingLevel = "h2",
  standalone = false,
}) {
  const PageHeading = headingLevel === "h1" ? "h1" : "h2";
  const CardHeading = headingLevel === "h1" ? "h2" : "h3";

  const [copyState, setCopyState] = useState("idle");
  const copyTimerRef = useRef(null);
  const isCopyingRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const contactUi = ui ?? {};
  const activeProfile = profile ?? {};
  const contactHeading = activeProfile.contact_heading || "";
  const contactSubheading = activeProfile.contact_subheading || "";
  const isAvailable = Boolean(activeProfile.is_available);
  const availabilityText = activeProfile.availability_text || "";
  const locationText = activeProfile.location || "";
  const contactEmail = getSafeContactEmail(activeProfile);

  const rawSocialLinks = Array.isArray(socialLinks) ? socialLinks : [];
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
    if (!contactEmail || isCopyingRef.current) return;

    isCopyingRef.current = true;
    setCopyState("copying");
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    let didCopy = false;

    try {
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

      if (!isMountedRef.current) return;

      setCopyState(didCopy ? "copied" : "error");
      copyTimerRef.current = setTimeout(() => {
        if (isMountedRef.current) {
          setCopyState("idle");
        }
      }, 2500);
    } finally {
      isCopyingRef.current = false;
    }
  };

  const isCopying = copyState === "copying";

  return (
    <section
      id="contact"
      className={
        standalone ? "pt-28 pb-16 md:pt-32 md:pb-20" : "py-16 md:py-28 bg-muted/30"
      }
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 min-w-0">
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
                  {contactUi.statusLabel}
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
                    {contactUi.locationLabel}
                  </dt>
                  <dd className="text-sm font-medium text-foreground">
                    {locationText}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6">
              {!hasChannels && (
                <p className="text-sm text-muted-foreground">
                  {contactUi.noChannels}
                </p>
              )}

              {contactEmail && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <p className="font-mono text-xs text-muted-foreground">
                      {contactUi.directEmailEyebrow}
                    </p>
                    <CardHeading className="text-xl font-semibold tracking-tight text-foreground">
                      {contactUi.cardHeading}
                    </CardHeading>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {contactUi.cardDescription}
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
                      disabled={isCopying}
                      aria-busy={isCopying}
                      onClick={handleCopyEmail}
                      className="transition-[background-color,border-color,color,opacity] duration-200 ease-out motion-reduce:transition-none"
                      aria-label={
                        isCopying
                          ? contactUi.copying
                          : copyState === "copied"
                            ? contactUi.copiedAria
                            : copyState === "error"
                              ? formatTemplate(contactUi.copyErrorAriaTemplate, {
                                  email: contactEmail,
                                })
                              : formatTemplate(contactUi.copyAriaTemplate, {
                                  email: contactEmail,
                                })
                      }
                    >
                      {isCopying ? (
                        <HairlineSpinner
                          className="h-3.5 w-3.5 shrink-0"
                          active={isCopying}
                        />
                      ) : copyState === "copied" ? (
                        <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isCopying
                          ? contactUi.copying
                          : copyState === "copied"
                            ? contactUi.copied
                            : copyState === "error"
                              ? contactUi.copyFailed
                              : contactUi.copyEmail}
                      </span>
                    </Button>
                    <span className="sr-only" aria-live="polite">
                      {copyState === "copied"
                        ? formatTemplate(contactUi.copiedAnnouncementTemplate, {
                            email: contactEmail,
                          })
                        : copyState === "error"
                          ? formatTemplate(contactUi.copyErrorAnnouncementTemplate, {
                              email: contactEmail,
                            })
                          : ""}
                    </span>
                  </div>

                  <div className="pt-1">
                    <Button asChild>
                      <a href={`mailto:${contactEmail}`}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{contactUi.sendEmailCta}</span>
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
                    {contactUi.profilesEyebrow}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {safeSocialLinks.map((social, idx) => {
                      const Icon = getIconComponent(social?.icon_key);
                      const label =
                        social?.label || contactUi.externalProfileFallback;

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
          </div>
        </div>
      </div>
    </section>
  );
}
