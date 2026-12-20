# Portfolio

Personal portfolio for Subhashree Muduli, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Zustand.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: set the public site URL used by metadata, the sitemap, and JSON-LD.

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Build

```bash
npm run lint
npm run build
npm run start
```

`npm run start` serves the production build on [http://localhost:3000](http://localhost:3000).

## Deploy

1. Set `NEXT_PUBLIC_SITE_URL` to the live domain in the host environment.
2. Run `npm run build`.
3. Deploy the Next.js app with `npm run start`, or connect the repo to Vercel / another Node host.

The contact form posts to `/api/contact`. Keep that route available in production.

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
