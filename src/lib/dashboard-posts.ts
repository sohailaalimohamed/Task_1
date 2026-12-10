import { db } from "@/lib/db";
import type { Post } from "@/lib/posts";

export const DASHBOARD_POSTS_PAGE_SIZE = 5;

export type DashboardPost = Post & { id: string };

export type DashboardPostsResult = {
  posts: DashboardPost[];
  query: string;
  page: number;
  pageSize: number;
  totalPosts: number;
  totalPages: number;
};

export async function getDashboardPosts(query: string, requestedPage: number): Promise<DashboardPostsResult> {
  const normalizedQuery = query.trim().slice(0, 100);
  const where = {
    published: true,
    ...(normalizedQuery
      ? {
          OR: [
            { title: { contains: normalizedQuery, mode: "insensitive" as const } },
            { excerpt: { contains: normalizedQuery, mode: "insensitive" as const } },
            { content: { contains: normalizedQuery, mode: "insensitive" as const } },
            { category: { contains: normalizedQuery, mode: "insensitive" as const } },
            {
              author: {
                is: { name: { contains: normalizedQuery, mode: "insensitive" as const } },
              },
            },
          ],
        }
      : {}),
  };

  const [totalPosts, firstPageOfResults] = await Promise.all([
    db.post.count({ where }),
    db.post.findMany({
      where,
      skip: (requestedPage - 1) * DASHBOARD_POSTS_PAGE_SIZE,
      take: DASHBOARD_POSTS_PAGE_SIZE,
      include: { author: { select: { name: true, email: true } } },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalPosts / DASHBOARD_POSTS_PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const records =
    page === requestedPage
      ? firstPageOfResults
      : await db.post.findMany({
          where,
          skip: (page - 1) * DASHBOARD_POSTS_PAGE_SIZE,
          take: DASHBOARD_POSTS_PAGE_SIZE,
          include: { author: { select: { name: true, email: true } } },
          orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        });

  return {
    posts: records.map((record) => ({
      id: record.id,
      slug: record.slug,
      title: record.title,
      excerpt: record.excerpt,
      content: record.content,
      category: record.category,
      author: record.author.name ?? record.author.email ?? "CreatorHub member",
      publishedAt: (record.publishedAt ?? record.createdAt).toISOString().slice(0, 10),
      readingTime: record.readingTime,
    })),
    query: normalizedQuery,
    page,
    pageSize: DASHBOARD_POSTS_PAGE_SIZE,
    totalPosts,
    totalPages,
  };
}
