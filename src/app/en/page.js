import HomePageView from "@/components/pages/HomePageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("home", "/", "en");

export default function EnHomePage() {
  return <HomePageView locale="en" />;
}