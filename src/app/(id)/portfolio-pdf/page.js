import PortfolioPdfPageView from "@/components/pages/PortfolioPdfPageView";
import { getUiDictionary } from "@/lib/i18n/ui";

export const metadata = {
  title: getUiDictionary("id").metadata.portfolioPdf.title,
  description: null,
  keywords: null,
  alternates: null,
  openGraph: null,
  twitter: null,
  robots: {
    index: false,
    follow: false,
  },
};

export default function PortfolioPdfPage() {
  return <PortfolioPdfPageView locale="id" />;
}
