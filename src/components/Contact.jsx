import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { defaultContent } from "@/lib/default-content";
import { getIconComponent } from "@/lib/icons";
import { CONTROL_CHAR_PATTERN, getSafeHttpUrl } from "@/lib/utils";
import { ExternalLink, Mail } from "lucide-react";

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
  profile = defaultContent.profile,
  socialLinks = defaultContent.socialLinks,
}) {

  const activeProfile = profile ?? defaultContent.profile;
  const contactHeading =
    activeProfile?.contact_heading || defaultContent.profile.contact_heading;
  const contactSubheading =
    activeProfile?.contact_subheading ||
    defaultContent.profile.contact_subheading;
  const isAvailable =
    typeof activeProfile?.is_available === "boolean"
      ? activeProfile.is_available
      : defaultContent.profile.is_available;
  const availabilityText =
    activeProfile?.availability_text ||
    defaultContent.profile.availability_text;
  const contactEmail = getSafeContactEmail(activeProfile);

  const rawSocialLinks = Array.isArray(socialLinks)
    ? socialLinks
    : defaultContent.socialLinks;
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

  return (
    <section id="contact" className="py-16 md:py-28 bg-muted/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <ScrollReveal className="lg:col-span-5 min-w-0">
            <div>
              <p className="font-mono text-xs font-medium text-primary">
                Contact
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">
                {contactHeading}
              </h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">
                {contactSubheading}
              </p>

              <div className="mt-6 pt-6 border-t border-border space-y-1.5">
                <p className="font-mono text-xs text-muted-foreground">
                  Status
                </p>
                <p className="flex items-center gap-2 text-sm font-medium text-foreground">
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
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05} className="lg:col-span-7 min-w-0">
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6">
              {!hasChannels && (
                <p className="text-sm text-muted-foreground">
                  No direct contact channels are currently listed.
                </p>
              )}

              {contactEmail && (
                <div className="space-y-2">
                  <p className="font-mono text-xs text-muted-foreground">
                    Direct Email
                  </p>
                  <p className="inline-flex items-center gap-2.5 py-2 text-xl sm:text-2xl font-semibold tracking-tight text-foreground break-all select-all">
                    <Mail className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                    <span>{contactEmail}</span>
                  </p>
                </div>
              )}

              {safeSocialLinks.length > 0 && (
                <div
                  className={
                    contactEmail ? "border-t border-border pt-6" : undefined
                  }
                >
                  <p className="font-mono text-xs text-muted-foreground mb-3">
                    Profiles
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {safeSocialLinks.map((social, idx) => {
                      const Icon = getIconComponent(social?.icon_key);
                      const label = social?.label || "External profile";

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