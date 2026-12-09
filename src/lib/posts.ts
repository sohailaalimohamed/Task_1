import { cacheLife, cacheTag } from "next/cache";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/posts-store";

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
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: number;
};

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
  return getPublishedPosts();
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
  return getPublishedPostBySlug(slug);
}
