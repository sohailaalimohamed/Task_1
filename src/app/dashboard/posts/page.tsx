import { Suspense } from "react";
import Loading from "@/app/loading";
import { PostsDashboard } from "@/components/dashboard/posts-dashboard";
import { getDashboardPosts } from "@/lib/dashboard-posts";
import type { DashboardTab } from "@/components/dashboard/dashboard-nav";

type PostsPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    page?: string | string[];
    tab?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default function DashboardPostsPage({ searchParams }: PostsPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <DashboardPostsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function DashboardPostsContent({ searchParams }: PostsPageProps) {
  const params = await searchParams;
  const query = firstValue(params.q)?.trim().slice(0, 100) ?? "";
  const requestedPage = Number(firstValue(params.page) ?? "1");
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const activeTab: DashboardTab = firstValue(params.tab) === "settings" ? "settings" : "posts";
  const result = await getDashboardPosts(query, page);

  return (
    <PostsDashboard
      posts={result.posts}
      query={result.query}
      page={result.page}
      pageSize={result.pageSize}
      totalPosts={result.totalPosts}
      totalPages={result.totalPages}
      activeTab={activeTab}
    />
  );
}
