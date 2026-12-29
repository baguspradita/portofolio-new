import PortfolioPrintView from "@/components/PortfolioPrintView";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";

export default function PortfolioPdfPageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);
  const dict = getUiDictionary(activeLocale);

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
      ui={dict.portfolioPdf}
      langToggleUi={dict.languageToggle}
      themeToggleUi={dict.themeToggle}
      fallbackLabels={dict.projects.fallbackLabels}
    />
  );
}