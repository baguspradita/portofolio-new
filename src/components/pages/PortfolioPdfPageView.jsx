import PortfolioPrintView from "@/components/PortfolioPrintView";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";

export default function PortfolioPdfPageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);

  return (
    <PortfolioPrintView
      profile={content.profile}
      skillCategories={content.skillCategories}
      projects={content.projects}
      workExperiences={content.workExperiences}
      educationHistory={content.educationHistory}
      awardsAndCertifications={content.awardsAndCertifications}
      socialLinks={content.socialLinks}
      locale={activeLocale}
    />
  );
}