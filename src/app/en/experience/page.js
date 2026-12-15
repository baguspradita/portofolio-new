import ExperiencePageView from "@/components/pages/ExperiencePageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("experience", "/experience", "en");

export default function EnExperiencePage() {
  return <ExperiencePageView locale="en" />;
}