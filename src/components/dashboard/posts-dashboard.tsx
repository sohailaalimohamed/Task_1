"use client";

import { Activity, useEffect, useState } from "react";
import { parseAsInteger, useQueryState } from "nuqs";
import { ArrowLeft, ArrowRight, Eye, Search, Sparkles } from "lucide-react";
import { CreatePostForm } from "@/components/forms/create-post-form";
import { DashboardNav, type DashboardTab } from "@/components/dashboard/dashboard-nav";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SettingsForm } from "@/components/dashboard/settings-form";
import { useDashboardUiStore } from "@/lib/dashboard-ui-store";
import { cn } from "@/lib/utils";
import type { DashboardPost } from "@/lib/dashboard-posts";

type PostsDashboardProps = {
  posts: DashboardPost[];
  query: string;
  page: number;
  pageSize: number;
  totalPosts: number;
  totalPages: number;
  activeTab: DashboardTab;
};

export function PostsDashboard({
  posts,
  query,
  page: currentPage,
  pageSize,
  totalPosts,
  totalPages,
  activeTab,
}: PostsDashboardProps) {
  const [searchQuery, setSearchQuery] = useQueryState("q", {
    defaultValue: "",
    shallow: false,
    history: "replace",
  });
  const [page, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1).withOptions({ shallow: false, history: "push" }),
  );
  const tab: DashboardTab = activeTab === "settings" ? "settings" : "posts";
  const compactRows = useDashboardUiStore((state) => state.compactRows);
  const [previewPost, setPreviewPost] = useState<DashboardPost | null>(null);

  useEffect(() => {
    if (page !== currentPage) void setPage(currentPage);
  }, [currentPage, page, setPage]);

  function handleSearchChange(value: string) {
    void setSearchQuery(value || null);
    if (page !== 1) void setPage(1);
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 py-2">
      <header className="flex flex-col gap-6 border-b border-border pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <Sparkles aria-hidden="true" className="size-4 text-primary" /> Your studio / posts
          </p>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Make it yours.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">Publish a new field note, find a post in your library, or tune your writing space.</p>
        </div>
        <DashboardNav activeTab={tab} />
      </header>

      <Activity mode={tab === "posts" ? "visible" : "hidden"}>
        <section id="panel-posts" role="tabpanel" aria-labelledby="tab-posts" className="grid items-start gap-6 xl:grid-cols-[minmax(270px,0.76fr)_minmax(0,1.5fr)]" aria-label="Posts library">
          <CreatePostForm posts={posts} showArchive={false} />

          <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Your CreatorHub archive</p>
                <h2 className="mt-1 font-heading text-xl font-semibold tracking-tight">Published notes <span className="text-sm font-medium text-muted-foreground">({totalPosts})</span></h2>
              </div>
              <label className="relative block w-full sm:max-w-xs">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  aria-label="Filter posts"
                  placeholder="Filter posts..."
                  value={searchQuery}
                  onChange={(event) => handleSearchChange(event.target.value)}
                  className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
                />
              </label>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="min-w-52">Post</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead className="text-right">Published</TableHead>
                  <TableHead><span className="sr-only">Preview</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {posts.map((post) => (
                  <TableRow key={post.id} className={cn(compactRows ? "[&>td]:py-2" : "[&>td]:py-4")}>
                    <TableCell>
                      <p className="max-w-xs truncate font-medium text-foreground">{post.title}</p>
                      <p className="mt-1 max-w-xs truncate text-xs text-muted-foreground">{post.excerpt}</p>
                    </TableCell>
                    <TableCell><span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">{post.category}</span></TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{post.author}</TableCell>
                    <TableCell className="whitespace-nowrap text-right text-muted-foreground">{new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</TableCell>
                    <TableCell className="text-right">
                      <Button type="button" variant="ghost" size="icon-sm" aria-label={`Preview ${post.title}`} onClick={() => setPreviewPost(post)}>
                        <Eye aria-hidden="true" className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {posts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center text-sm text-muted-foreground">
                      {query ? `No published posts match “${query}”.` : "No published posts yet. Add your first note with the form."}
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>

            <div className="flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                {totalPosts === 0 ? "No results" : `Showing ${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, totalPosts)} of ${totalPosts}`}
                {query ? ` for “${query}”` : ""}
              </p>
              <div className="flex items-center gap-2">
                <span className="mr-2 text-xs tabular-nums text-muted-foreground">Page {currentPage} of {totalPages}</span>
                <Button type="button" variant="outline" size="icon-sm" aria-label="Previous page" disabled={currentPage <= 1} onClick={() => void setPage(currentPage - 1)}>
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </Button>
                <Button type="button" variant="outline" size="icon-sm" aria-label="Next page" disabled={currentPage >= totalPages} onClick={() => void setPage(currentPage + 1)}>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Activity>

      <Activity mode={tab === "settings" ? "visible" : "hidden"}>
        <div id="panel-settings" role="tabpanel" aria-labelledby="tab-settings">
          <SettingsForm />
        </div>
      </Activity>

      <Dialog open={previewPost !== null} onOpenChange={(open) => { if (!open) setPreviewPost(null); }}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          {previewPost ? (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{previewPost.category} · {previewPost.readingTime} min read</p>
                <DialogTitle className="font-heading text-2xl leading-tight">{previewPost.title}</DialogTitle>
                <DialogDescription className="text-sm leading-6">{previewPost.excerpt}</DialogDescription>
              </DialogHeader>
              <div className="whitespace-pre-wrap border-y border-border py-5 text-sm leading-7 text-foreground/80">{previewPost.content}</div>
              <DialogFooter>
                <p className="mr-auto self-center text-xs text-muted-foreground">Written by {previewPost.author}</p>
                <Button type="button" variant="outline" onClick={() => setPreviewPost(null)}>Close preview</Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
