# CreatorHub App Shell

A Next.js App Router foundation for Lab 01.

## Run locally

```bash
npm install
npm run dev
```

## Routes and app structure

- `/` — CreatorHub home page
- `/about` — static about page
- `/blog/[slug]` — dynamic article route; reads `slug` from awaited `params`
- `/dashboard` — dashboard with a nested sidebar layout
- `src/app/loading.tsx` — app loading skeleton
- `src/app/not-found.tsx` — custom 404 page

The root layout keeps the header and footer visible across routes. App Router files use Server Components; there is no `use client` directive in `src/app`.
