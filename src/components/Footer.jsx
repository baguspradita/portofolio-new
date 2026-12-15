import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { DEFAULT_LOCALE, localizePath } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { getIconComponent } from "@/lib/icons";
import { getSafeHttpUrl } from "@/lib/utils";

const FOOTER_SOCIAL_KEYS = new Set(["github", "linkedin"]);

function getFooterSocialLinks(socialLinks, fallbackSocialLinks, footerUi) {
  const rawSocialLinks = Array.isArray(socialLinks)
    ? socialLinks
    : fallbackSocialLinks;

  return rawSocialLinks
    .map((social) => {
      const iconKey =
        typeof social?.icon_key === "string"
          ? social.icon_key.trim().toLowerCase()
          : "";
      if (!FOOTER_SOCIAL_KEYS.has(iconKey)) {
        return null;
      }

      const safeUrl = getSafeHttpUrl(social?.url);
      if (!safeUrl) {
        return null;
      }

      const trimmedLabel =
        typeof social?.label === "string" ? social.label.trim() : "";

      return {
        ...social,
        iconKey,
        safeUrl,
        label:
          trimmedLabel ||
          (iconKey === "github"
            ? footerUi.githubLabel
            : footerUi.linkedinLabel),
      };
    })
    .filter(Boolean);
}

export default function Footer({
  profile,
  socialLinks,
  locale = DEFAULT_LOCALE,
}) {
  const localized = getLocalizedContent(locale);
  const footerUi = getUiDictionary(locale).footer;
  const activeProfile = profile ?? localized.profile;
  const brandHandle =
    activeProfile?.brand_handle || localized.profile.brand_handle;
  const fullName = activeProfile?.full_name || localized.profile.full_name;
  const footerSocialLinks = getFooterSocialLinks(
    socialLinks,
    localized.socialLinks,
    footerUi
  );

  return (
    <footer className="py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Separator className="mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
            <Link
              href={localizePath("/", locale)}
              className="inline-flex items-center min-h-[44px] sm:min-h-8 font-medium text-foreground hover:text-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {brandHandle}
            </Link>
            {footerSocialLinks.map((social, idx) => {
              const Icon = getIconComponent(social.iconKey);

              return (
                <a
                  key={social?.id ?? `${social.iconKey}-${idx}`}
                  href={social.safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-8 hover:text-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
          <p>
            © {new Date().getFullYear()} {fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}