import HomePageView from "@/components/pages/HomePageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("home", "/", "id");

export default function Home() {
  return <HomePageView locale="id" />;
}