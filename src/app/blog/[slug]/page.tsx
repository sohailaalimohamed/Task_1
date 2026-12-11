import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroImage } from "@/components/hero-image";
import { getPostBySlug } from "@/lib/posts";
import { getPostImage } from "@/lib/post-images";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000");
  const articleUrl = new URL(`/blog/${post.slug}`, siteUrl).toString();
  const imageUrl = new URL(getPostImage(post.slug), siteUrl).toString();

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: articleUrl },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: articleUrl,
      publishedTime: new Date(`${post.publishedAt}T00:00:00.000Z`).toISOString(),
      images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="content-page article-page">
      <p className="eyebrow"><span className="eyebrow-dot" /> FROM THE CREATORHUB JOURNAL</p>
      <p className="article-label">{post.category.toUpperCase()} <span>·</span> {post.readingTime} MIN READ</p>
      <h1>{post.title}</h1>
      <p className="content-lede">{post.excerpt}</p>
      <HeroImage src={getPostImage(post.slug)} alt={`Cover image for ${post.title}`} priority className="article-cover" />
      <div className="article-body"><p className="article-slug">Current article: <strong>{post.slug}</strong></p><p>{post.content}</p><p className="article-author">Written by {post.author}</p></div>
    </article>
  );
}
