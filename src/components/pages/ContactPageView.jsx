import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { buildContactPageSchema } from "@/lib/i18n/schema";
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
      <JsonLd data={buildContactPageSchema(activeLocale)} />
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