import ContactPageView from "@/components/pages/ContactPageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("contact", "/contact", "id");

export default function ContactPage() {
  return <ContactPageView locale="id" />;
}
