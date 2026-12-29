import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RootLayoutShell, { ROOT_LAYOUT_ICONS } from "@/components/RootLayoutShell";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE, SITE_URL, localizePath } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { ArrowLeft, ArrowRight } from "lucide-react";

const NOT_FOUND_LOCALE = DEFAULT_LOCALE;
const notFoundMeta = getUiDictionary(NOT_FOUND_LOCALE).metadata.notFound;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: notFoundMeta.title,
  description: notFoundMeta.description,
  icons: ROOT_LAYOUT_ICONS,
  robots: {
    index: false,
    follow: false,
  },
};

export default function GlobalNotFound() {
  const content = getLocalizedContent(NOT_FOUND_LOCALE);
  const dict = getUiDictionary(NOT_FOUND_LOCALE);
  const ui = dict.notFound;

  return (
    <RootLayoutShell lang={NOT_FOUND_LOCALE}>
      <Navbar
        brandHandle={content.profile.brand_handle}
        locale={NOT_FOUND_LOCALE}
        ui={dict.navbar}
        languageToggleUi={dict.languageToggle}
        themeToggleUi={dict.themeToggle}
      />
      <main
        id="main-content"
        className="pt-28 pb-20 md:pt-40 md:pb-32 min-h-[70dvh] flex items-center"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-lg space-y-5">
            <p className="font-mono text-xs font-medium text-primary">
              {ui.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {ui.heading}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {ui.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild>
                <Link href={localizePath("/", NOT_FOUND_LOCALE)}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.backHome}</span>
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={localizePath("/projects", NOT_FOUND_LOCALE)}>
                  <span>{ui.viewProjects}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer
        profile={content.profile}
        socialLinks={content.socialLinks}
        locale={NOT_FOUND_LOCALE}
      />
    </RootLayoutShell>
  );
}