import Navbar from "@/components/Navbar";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import Footer from "@/components/Footer";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";

export default function ProjectsPageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);

  return (
    <>
      <Navbar profile={content.profile} locale={activeLocale} />
      <main id="main-content">
        <ProjectsCatalog projects={content.projects} locale={activeLocale} />
      </main>
      <Footer
        profile={content.profile}
        socialLinks={content.socialLinks}
        locale={activeLocale}
      />
    </>
  );
}