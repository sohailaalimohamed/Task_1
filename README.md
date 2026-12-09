# CreatorHub

Next.js 16 App Router practice project for the CreatorHub blog and CMS labs.

## Run locally

```bash
npm install
npm run dev
```

## Routes and app structure

- `/` — CreatorHub home page
- `/about` — static about page
- `/blog` — cached journal feed and featured creators
- `/blog/[slug]` — dynamic article route; reads `slug` from awaited `params`
- `/dashboard` — dashboard stats and latest posts, fetched in parallel
- `/dashboard/posts` — Server Component post manager with an optimistic create form
- `src/app/blog/loading.tsx` — blog-specific streaming skeleton
- `src/app/loading.tsx` — app loading skeleton
- `src/app/not-found.tsx` — custom 404 page

The root layout keeps the header and footer visible across routes. App Router files use Server Components; there is no `use client` directive in `src/app`.

## Caching

`next.config.ts` enables Cache Components and Partial Prefetching, and defines a `creators` cache profile. Cached loaders in `src/lib/posts.ts` use `cacheLife` and tagged entries for the feed, creator list, and individual posts. `getUserStats()` uses the shorter `minutes` profile. `purgePostsCache()` demonstrates profile-based stale-while-revalidate invalidation; the create action uses `updateTag()` so newly created posts are visible immediately.

## Creating posts

`src/app/actions/post-actions.ts` validates submissions with the Zod schema in `src/lib/schemas/post.ts`, stores accepted posts in the in-memory `src/lib/posts-store.ts`, and revalidates the dashboard and blog. The form uses React 19 action and optimistic state hooks; the submit button reads pending state from its own child component.
