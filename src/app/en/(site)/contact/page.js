import ContactPageView from "@/components/pages/ContactPageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("contact", "/contact", "en");

export default function EnContactPage() {
  return <ContactPageView locale="en" />;
}