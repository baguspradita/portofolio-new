import { SITE_URL } from "@/lib/i18n/config";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/portfolio-pdf/", "/en/portfolio-pdf/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
