import { cacheLife, cacheTag } from "next/cache";

export type Creator = {
  id: string;
  name: string;
  handle: string;
  specialty: string;
  initials: string;
  color: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: number;
};

const MOCK_POSTS: Post[] = [
  {
    slug: "first-post",
    title: "Small steps make big things happen.",
    excerpt: "A few thoughts on getting started, even when you’re not quite ready.",
    category: "Getting started",
    author: "Jamie Rivera",
    publishedAt: "2025-04-18",
    readingTime: 4,
  },
  {
    slug: "make-space-for-wonder",
    title: "Make a little space for wonder.",
    excerpt: "A creative practice grows from the tiny moments we leave open.",
    category: "Creative practice",
    author: "Morgan Lee",
    publishedAt: "2025-04-12",
    readingTime: 6,
  },
  {
    slug: "share-the-work",
    title: "The good stuff happens when we share.",
    excerpt: "How showing an unfinished idea can help it find its shape.",
    category: "Community",
    author: "Ari Patel",
    publishedAt: "2025-04-05",
    readingTime: 5,
  },
];

const MOCK_CREATORS: Creator[] = [
  { id: "jamie", name: "Jamie Rivera", handle: "@jamierivera", specialty: "Illustration", initials: "JR", color: "#f1a77f" },
  { id: "morgan", name: "Morgan Lee", handle: "@morganmakes", specialty: "Writing", initials: "ML", color: "#c7c2ed" },
  { id: "ari", name: "Ari Patel", handle: "@aripatel", specialty: "Photography", initials: "AP", color: "#d8e6bd" },
];

export async function getPostFeed(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  // Simulate the round trip to a CMS so the blog loading UI is easy to see.
  await new Promise((resolve) => setTimeout(resolve, 800));
  return MOCK_POSTS;
}

export async function getFeaturedCreators(): Promise<Creator[]> {
  "use cache";
  cacheLife("creators");
  cacheTag("creators");

  await new Promise((resolve) => setTimeout(resolve, 450));
  return MOCK_CREATORS;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  cacheTag(`post-${slug}`);

  await new Promise((resolve) => setTimeout(resolve, 350));
  return MOCK_POSTS.find((post) => post.slug === slug);
}
