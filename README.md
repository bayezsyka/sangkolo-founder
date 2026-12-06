# Sangkolo Founder

The personal site of A. Faidhullah Farros Basykailakh, founder of Sangkolo Mitra Teknologi. It brings together his profile, project history, and publications in one place.

[Visit founder.sangkolo.com](https://founder.sangkolo.com/)

## How it works

- The Next.js App Router renders the profile. [`src/lib/founder.ts`](src/lib/founder.ts) fetches data from the public Sangkolo API and falls back to a built-in profile if the request fails.
- [`src/components/filter-rekam-jejak.tsx`](src/components/filter-rekam-jejak.tsx) handles the interactive project filters.
- [`src/lib/seo.ts`](src/lib/seo.ts) contains the site's metadata and structured data helpers. Sitemap and robots routes live under [`src/app`](src/app).

## Run locally

Use Node.js and the pnpm version declared in [`package.json`](package.json).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. For optional URL overrides, copy [`.env.example`](.env.example) to `.env.local`. No API token is required to read the public profile data.

```sh
pnpm check
pnpm build
```
