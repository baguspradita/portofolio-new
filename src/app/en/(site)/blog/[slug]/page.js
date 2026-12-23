import BlogPostPageView from "@/components/pages/BlogPostPageView";
import { getPublishedBlogPosts } from "@/lib/blog";
import { buildBlogPostMetadata } from "@/lib/i18n/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedBlogPosts()
    .filter((post) => typeof post?.slug === "string" && post.slug)
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildBlogPostMetadata(slug, "en");
}

export default async function EnBlogPostPage({ params }) {
  const { slug } = await params;
  return <BlogPostPageView slug={slug} locale="en" />;
}