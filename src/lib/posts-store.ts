import type { PostFormValues } from "@/lib/schemas/post";
import type { Post } from "@/lib/posts";

const publishedPosts: Post[] = [
  {
    slug: "first-post",
    title: "Small steps make big things happen.",
    excerpt: "A few thoughts on getting started, even when you’re not quite ready.",
    content: "You don’t need a perfect plan to begin. You need a place to start, a little curiosity, and the patience to keep going when the first version looks nothing like the picture in your head. That’s what CreatorHub is for: making the first step feel smaller, and the possibilities feel a little closer.",
    category: "Getting started",
    author: "Jamie Rivera",
    publishedAt: "2025-04-18",
    readingTime: 4,
  },
  {
    slug: "make-space-for-wonder",
    title: "Make a little space for wonder.",
    excerpt: "A creative practice grows from the tiny moments we leave open.",
    content: "A little open space in your day can become a sketch, a sentence, or a question worth following. Let the small experiments count. They are part of the work, too.",
    category: "Creative practice",
    author: "Morgan Lee",
    publishedAt: "2025-04-12",
    readingTime: 6,
  },
  {
    slug: "share-the-work",
    title: "The good stuff happens when we share.",
    excerpt: "How showing an unfinished idea can help it find its shape.",
    content: "Sharing an unfinished idea gives it a chance to meet a new perspective. You do not have to wait until everything is perfect to invite someone into the process.",
    category: "Community",
    author: "Ari Patel",
    publishedAt: "2025-04-05",
    readingTime: 5,
  },
];

export function getPublishedPosts(): Post[] {
  return publishedPosts.map((post) => ({ ...post }));
}

export function getPublishedPostBySlug(slug: string): Post | undefined {
  const post = publishedPosts.find((item) => item.slug === slug);
  return post ? { ...post } : undefined;
}

export async function insertPublishedPost(values: PostFormValues): Promise<Post> {
  // Keep the pending and optimistic states visible long enough to demonstrate the flow.
  await new Promise((resolve) => setTimeout(resolve, 650));

  const baseSlug = values.title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "new-post";
  let slug = baseSlug;
  let suffix = 2;

  while (publishedPosts.some((post) => post.slug === slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const post: Post = {
    slug,
    title: values.title,
    excerpt: values.content.length > 150 ? `${values.content.slice(0, 147)}…` : values.content,
    content: values.content,
    category: "Community",
    author: "You",
    publishedAt: new Date().toISOString().slice(0, 10),
    readingTime: Math.max(1, Math.ceil(values.content.split(/\s+/).length / 200)),
  };

  publishedPosts.unshift(post);
  return { ...post };
}
