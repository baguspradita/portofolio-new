import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";

export default function EnSiteLayout({ children }) {
  const { profile, socialLinks } = getLocalizedContent("en");
  const dict = getUiDictionary("en");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        locale="en"
        brandHandle={profile.brand_handle}
        ui={dict.navbar}
        languageToggleUi={dict.languageToggle}
        themeToggleUi={dict.themeToggle}
      />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer locale="en" profile={profile} socialLinks={socialLinks} />
    </div>
  );
}