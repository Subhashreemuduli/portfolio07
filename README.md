# Portfolio

Personal portfolio for Subhashree Muduli, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Zustand.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: copy `.env.example` to `.env.local` and set the public site URL used by metadata, the sitemap, and JSON-LD.

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Environment variables

See `.env.example`. The only app variable is `NEXT_PUBLIC_SITE_URL`.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Public origin of the site, with no trailing slash. Used for canonical URLs, Open Graph, the sitemap, robots, and JSON-LD. |

If this value is unset on Vercel, the app falls back to the production `*.vercel.app` hostname. After you attach a custom domain, set `NEXT_PUBLIC_SITE_URL` to `https://your-domain.com` and redeploy.

Do not commit `.env.local` or other secret env files. `.env.example` is safe to commit.

## Build

```bash
npm run lint
npm run build
npm run start
```

`npm run start` serves the production build on [http://localhost:3000](http://localhost:3000).

Requires Node.js 20.9 or newer.

## Deploy

1. Push this repository to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new). Framework preset should be Next.js.
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel to the live URL, then deploy.
4. After the custom domain is connected, update `NEXT_PUBLIC_SITE_URL` and redeploy.

The contact form posts to `/api/contact`. Keep that route available in production. Submissions are currently validated and logged on the server; they are not emailed until a mail provider is added.

## What to edit

Update these files when your details change:

- `src/data/profile.ts` — name, title, summary, location, email, phone, social links, stats
- `src/data/about.ts` — about copy and highlights
- `src/data/skills.ts` — skill groups
- `src/data/experience.ts` — roles and highlights
- `src/data/education.ts` — education
- `src/data/projects.ts` — project cards, links, and tech
- `src/data/site.ts` — nav labels, section copy, resume path
- `public/resume.pdf` — replace the placeholder PDF with your real resume

SEO title, description, keywords, Open Graph, and Twitter card are generated from the profile data in `src/lib/seo.ts` and `src/app/layout.tsx`.
