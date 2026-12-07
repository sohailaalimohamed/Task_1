import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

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
      <div className="article-body"><p className="article-slug">Current article: <strong>{post.slug}</strong></p><p>You don’t need a perfect plan to begin. You need a place to start, a little curiosity, and the patience to keep going when the first version looks nothing like the picture in your head.</p><p>That’s what CreatorHub is for: making the first step feel smaller, and the possibilities feel a little closer.</p><p className="article-author">Written by {post.author}</p></div>
    </article>
  );
}
