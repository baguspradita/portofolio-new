import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";

export default function ContactPageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar profile={content.profile} locale={activeLocale} />
      <main id="main-content" className="flex-1 flex flex-col justify-center">
        <Contact
          profile={content.profile}
          socialLinks={content.socialLinks}
          headingLevel="h1"
          standalone
          locale={activeLocale}
        />
      </main>
      <Footer
        profile={content.profile}
        socialLinks={content.socialLinks}
        locale={activeLocale}
      />
    </div>
  );
}