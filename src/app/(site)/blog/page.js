import BlogListPageView from "@/components/pages/BlogListPageView";
import { buildPageMetadata } from "@/lib/i18n/metadata";

export const metadata = buildPageMetadata("blog", "/blog", "id");

export default function BlogPage() {
  return <BlogListPageView locale="id" />;
}