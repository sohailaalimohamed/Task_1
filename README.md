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
- `src/app/blog/loading.tsx` — blog-specific streaming skeleton
- `src/app/loading.tsx` — app loading skeleton
- `src/app/not-found.tsx` — custom 404 page

The root layout keeps the header and footer visible across routes. App Router files use Server Components; there is no `use client` directive in `src/app`.

## Caching

`next.config.ts` enables Cache Components and defines a `creators` cache profile. Cached loaders in `src/lib/posts.ts` use `cacheLife` and tagged entries for the feed, creator list, and individual posts. `getUserStats()` uses the shorter `minutes` profile. `purgePostsCache()` revalidates the `posts` tag with the `hours` profile and should be called from a Server Action or Route Handler after post changes.
