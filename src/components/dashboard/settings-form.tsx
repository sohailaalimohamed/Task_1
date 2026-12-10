"use client";

import { useState, type FormEvent } from "react";
import { Check, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDashboardUiStore } from "@/lib/dashboard-ui-store";

export function SettingsForm() {
  const [displayName, setDisplayName] = useState("CreatorHub Creator");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState(false);
  const compactRows = useDashboardUiStore((state) => state.compactRows);
  const setCompactRows = useDashboardUiStore((state) => state.setCompactRows);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8" aria-labelledby="settings-title">
      <div className="mb-7 flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
          <SlidersHorizontal aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Workspace preferences</p>
          <h2 id="settings-title" className="font-heading text-2xl font-semibold tracking-tight">Your settings</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Shape the profile and reading space you use while building your CreatorHub journal.</p>
        </div>
      </div>

      <form className="grid max-w-2xl gap-6" onSubmit={handleSubmit}>
        <div className="grid gap-2">
          <label htmlFor="display-name" className="text-sm font-medium">Display name</label>
          <input
            id="display-name"
            autoComplete="name"
            value={displayName}
            onChange={(event) => {
              setDisplayName(event.target.value);
              setSaved(false);
            }}
            className="h-11 rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring/50"
            placeholder="How should readers know you?"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="creator-bio" className="text-sm font-medium">Short bio</label>
          <textarea
            id="creator-bio"
            value={bio}
            onChange={(event) => {
              setBio(event.target.value);
              setSaved(false);
            }}
            className="min-h-32 resize-y rounded-lg border border-input bg-background px-3 py-2.5 text-sm leading-6 outline-none transition focus-visible:ring-2 focus-visible:ring-ring/50"
            placeholder="A few words about what you like to make..."
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-muted/40 p-4">
          <input
            type="checkbox"
            checked={compactRows}
            onChange={(event) => setCompactRows(event.target.checked)}
            className="mt-0.5 size-4 accent-primary"
          />
          <span>
            <span className="block text-sm font-medium">Use compact post rows</span>
            <span className="mt-1 block text-xs leading-5 text-muted-foreground">Apply this display preference to the Posts table.</span>
          </span>
        </label>

        <div className="flex items-center gap-3">
          <Button type="submit" className="gap-2">
            {saved ? <Check aria-hidden="true" className="size-4" /> : null}
            {saved ? "Preferences saved" : "Save preferences"}
          </Button>
          <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
            {saved ? `Saved for ${displayName || "your profile"}.` : "Changes stay here while you switch tabs."}
          </p>
        </div>
      </form>
    </section>
  );
}
