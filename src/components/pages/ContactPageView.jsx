import Contact from "@/components/Contact";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";

export default function ContactPageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);
  const dict = getUiDictionary(activeLocale);

  return (
    <main
      id="main-content"
      className="route-enter h-full flex-1 flex flex-col justify-center"
    >
      <Contact
        profile={content.profile}
        socialLinks={content.socialLinks}
        ui={dict.contact}
        headingLevel="h1"
        standalone
      />
    </main>
  );
}