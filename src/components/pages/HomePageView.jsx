import Hero from "@/components/Hero";
import About from "@/components/About";
import JsonLd from "@/components/JsonLd";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import HomeContactCta from "@/components/HomeContactCta";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { buildHomePageSchema } from "@/lib/i18n/schema";

export default function HomePageView({ locale = DEFAULT_LOCALE }) {
  const activeLocale = normalizeLocale(locale);
  const content = getLocalizedContent(activeLocale);

  return (
    <main id="main-content" className="route-enter">
      <JsonLd data={buildHomePageSchema(activeLocale)} />
      <Hero profile={content.profile} locale={activeLocale} />
      <About
        profile={content.profile}
        focusAreas={content.focusAreas}
        locale={activeLocale}
      />
      <Skills categories={content.skillCategories} locale={activeLocale} />
      <Projects
        projects={content.projects}
        limit={2}
        locale={activeLocale}
      />
      <HomeContactCta profile={content.profile} locale={activeLocale} />
    </main>
  );
}