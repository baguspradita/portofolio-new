import BlogListPageView from "@/components/pages/BlogListPageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("blog", "/blog", "en");

export default function EnBlogPage() {
  return <BlogListPageView locale="en" />;
}