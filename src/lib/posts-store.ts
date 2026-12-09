import type { PostFormValues } from "@/lib/schemas/post";
import type { Post } from "@/lib/posts";
import { db } from "@/lib/db";

function mapPost(post: {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: Date | null;
  createdAt: Date;
  readingTime: number;
  author: { name: string | null; email: string | null };
}): Post {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    author: post.author.name ?? post.author.email ?? "CreatorHub member",
    publishedAt: (post.publishedAt ?? post.createdAt).toISOString().slice(0, 10),
    readingTime: post.readingTime,
  };
}

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await db.post.findMany({
    where: { published: true },
    include: { author: { select: { name: true, email: true } } },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });

  return posts.map(mapPost);
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | undefined> {
  const post = await db.post.findFirst({
    where: { slug, published: true },
    include: { author: { select: { name: true, email: true } } },
  });

  return post ? mapPost(post) : undefined;
}

export async function insertPublishedPost(values: PostFormValues, authorId: string): Promise<Post> {
  const baseSlug = values.title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "new-post";
  let slug = baseSlug;
  let suffix = 2;

  while (await db.post.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const post = await db.post.create({
    data: {
      slug,
      title: values.title,
      excerpt: values.content.length > 150 ? `${values.content.slice(0, 147)}…` : values.content,
      content: values.content,
      category: "Community",
      published: true,
      publishedAt: new Date(),
      readingTime: Math.max(1, Math.ceil(values.content.split(/\s+/).length / 200)),
      authorId,
    },
    include: { author: { select: { name: true, email: true } } },
  });

  return mapPost(post);
}
