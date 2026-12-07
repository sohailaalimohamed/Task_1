import { cacheLife, cacheTag } from "next/cache";

export type UserStats = {
  publishedPosts: number;
  monthlyReaders: number;
  savedIdeas: number;
};

export async function getUserStats(): Promise<UserStats> {
  "use cache";
  cacheLife("minutes");
  cacheTag("dashboard-stats");

  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    publishedPosts: 8,
    monthlyReaders: 1240,
    savedIdeas: 16,
  };
}
