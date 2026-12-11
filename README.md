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

`src/app/actions/post-actions.ts` validates submissions with the Zod schema in `src/lib/schemas/post.ts`, stores accepted posts in PostgreSQL through Prisma, and revalidates the dashboard and blog. The form uses React 19 action and optimistic state hooks; the submit button reads pending state from its own child component.

## Database and authentication

Week 4 uses Prisma 7 with PostgreSQL and Auth.js. Copy `.env.example` to `.env.local`, then set `DATABASE_URL` to your runtime connection and `DIRECT_URL` to your direct PostgreSQL connection for migrations. Also set `AUTH_SECRET`; add `GITHUB_ID` and `GITHUB_SECRET` to enable GitHub sign-in. Start PostgreSQL before running:

```bash
npm install
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

The development seed creates `admin@creatorhub.dev` (`admin123`), `editor@creatorhub.dev` (`editor123`), and `viewer@creatorhub.dev` (`viewer123`). Seed passwords are hashed with bcryptjs. Keep `.env.local` private. Proxy guards dashboard and admin routes, while the admin page and post publishing Server Action repeat their role checks in the server.

## Dashboard UI and state

Week 5 uses Tailwind CSS v4 design tokens, shadcn/ui Button, Table, and Dialog components, and a root `NuqsAdapter`. The `/dashboard/posts` Server Component reads `q`, `page`, and `tab` from `searchParams`, then queries published posts with Prisma filtering and `skip`/`take` pagination. Search and pagination update the URL with `shallow: false`; the Settings panel stays mounted in a React 19.2 `<Activity>` boundary so edits survive tab switches. Zustand shares the compact-table preference between Settings and the Posts table. Dashboard tab changes use the browser View Transitions API when available and honor reduced-motion preferences.

## Testing

Week 6 includes Zod and Server Action unit tests plus React Testing Library component tests. Run them with `npm run test`. Install Chromium once with `npx playwright install chromium`, then run the real database-backed publish journey with `npm run test:e2e`. The E2E flow signs in as the seeded editor and creates a uniquely titled post in the configured database.
