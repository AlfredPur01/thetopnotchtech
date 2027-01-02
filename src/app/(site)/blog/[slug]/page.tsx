import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogPostDetail } from "@/components/blog/BlogPostDetail";
import { getBlogPostBySlug } from "@/lib/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

interface BlogPostPageProps {
  params: { slug: string };
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);
  return {
    title: post ? `${post.seoTitle ?? post.title} | Topnotch Tech Blog` : "Blog Post",
    description: post?.seoDescription ?? post?.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd data={[blogPostingJsonLd(post), breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Blog",path:"/blog"},{name:post.title,path:`/blog/${post.slug}`}])]} />
      <BlogPostDetail post={post} />
    </>
  );
}
