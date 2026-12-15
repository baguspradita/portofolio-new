import ExperiencePageView from "@/components/pages/ExperiencePageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("experience", "/experience", "id");

export default function ExperiencePage() {
  return <ExperiencePageView locale="id" />;
}
