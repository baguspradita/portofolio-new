import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { getLocalizedContent } from "@/lib/i18n/content";
import { buildSiteGraphSchema } from "@/lib/i18n/schema";
import { getUiDictionary } from "@/lib/i18n/ui";

export default function SiteLayout({ children }) {
  const { profile, socialLinks } = getLocalizedContent("id");
  const dict = getUiDictionary("id");

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={buildSiteGraphSchema("id")} />
      <Navbar
        locale="id"
        brandHandle={profile.brand_handle}
        ui={dict.navbar}
        languageToggleUi={dict.languageToggle}
        themeToggleUi={dict.themeToggle}
      />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer locale="id" profile={profile} socialLinks={socialLinks} />
    </div>
  );
}