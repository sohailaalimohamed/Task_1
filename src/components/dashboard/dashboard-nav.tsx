"use client";

import { startTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FileText, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type DashboardTab = "posts" | "settings";

type DashboardNavProps = {
  activeTab: DashboardTab;
};

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

export function DashboardNav({ activeTab }: DashboardNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  function navigateToTab(tab: DashboardTab) {
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    if (tab === "posts") params.delete("tab");
    else params.set("tab", tab);

    const query = params.toString();
    const href = query ? `${pathname}?${query}` : pathname;
    const navigate = () => startTransition(() => router.push(href, { scroll: false }));
    const transitionDocument = document as TransitionDocument;

    if (transitionDocument.startViewTransition) {
      transitionDocument.startViewTransition(navigate);
    } else {
      navigate();
    }
  }

  return (
    <nav className="flex w-fit items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm" aria-label="Post dashboard tabs" role="tablist">
      <Button
        type="button"
        id="tab-posts"
        role="tab"
        aria-controls="panel-posts"
        aria-selected={activeTab === "posts"}
        variant={activeTab === "posts" ? "secondary" : "ghost"}
        className="gap-2 rounded-lg px-4"
        onClick={() => navigateToTab("posts")}
      >
        <FileText aria-hidden="true" className="size-4" />
        Posts
      </Button>
      <Button
        type="button"
        id="tab-settings"
        role="tab"
        aria-controls="panel-settings"
        aria-selected={activeTab === "settings"}
        variant={activeTab === "settings" ? "secondary" : "ghost"}
        className="gap-2 rounded-lg px-4"
        onClick={() => navigateToTab("settings")}
      >
        <Settings2 aria-hidden="true" className="size-4" />
        Settings
      </Button>
    </nav>
  );
}
