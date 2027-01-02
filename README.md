# MOYABA Nkrumah Neighborhood Stewardship Hub

Multi-page website for **MOYABA**, tagline **Walk The Talk**. Built with [Astro](https://astro.build) and deployed on Vercel at [https://moyaba.vercel.app](https://moyaba.vercel.app).

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Astro prints (usually `http://localhost:4321`).

## Build

```bash
npm run build
npm run preview
```

Vercel builds the site from `main`. The live headlines come from `/api/news`, a server route that reads public RSS feeds and caches them for about 12 minutes. If that feed fails, the News page keeps the curated MOYABA updates.

## Edit content

| What | Where |
| --- | --- |
| Founder contact channels | `src/data/contact.json` |
| Founder name, teaser, background, photo path | `src/data/founder.json` |
| Site name, tagline, mission, nav | `src/data/site.ts` |
| Programme pages | `src/content/programmes/*.md` |
| Logo files | `public/logo.png`, `public/logo-emblem.png` |
| News list and posts | `src/content/news/*.md` |
| Chatbot replies | `src/data/chat.ts` |
| Public site URL (canonical / Open Graph / sitemap) | `astro.config.mjs` (`site`) |
| Live headline sources | `src/lib/liveNews.ts` |
| Social share cards | `scripts/generate-og.mjs`, `public/og-image.png`, `public/og/` |

### Regenerate share cards

```bash
npm run og
```

This renders the 1200×630 Open Graph images from the official emblem and brand fonts. The generated PNGs are committed so Vercel can publish them without rerunning the renderer.

### Contact details

`src/data/contact.json` is the only place to edit the founder WhatsApp, phone, email, and LinkedIn channels. Those details appear only under the founder biography on `/about#founder`. Other pages link there with Get in touch. `/contact` redirects to that section. The WhatsApp and LinkedIn glyphs come from [Simple Icons](https://simpleicons.org/) (CC0). Phone and email use original glyphs.

### Founder photo and bio

`src/data/founder.json` currently uses an initials avatar (`photo: null`). To add a photo:

1. Put the image in `public/` (for example `public/founder.jpg`).
2. Set `"photo": "/founder.jpg"` in `src/data/founder.json`.
3. Update the bio paragraphs and teaser in the same file if the public biography changes.

Keep public claims limited to verified facts.

Other TODO strings live in `src/data/site.ts` (`placeholders`) and in the markdown files (story, dates, how to join a programme).

### Add a news post

1. Create `src/content/news/your-slug.md`.
2. Add frontmatter: `title`, `tag`, `excerpt`, `order`, and optional `date`.
3. Write the body in markdown.
4. Rebuild. The post appears at `/news/your-slug`.

### Add or edit a programme

Edit a file in `src/content/programmes/`. Keep `title`, `summary`, `order`, and `accent` (`education`, `hospitality`, `agriculture`, `energy`, or `integrated`).

## Pages

- `/` Home
- `/about` Mission, story, values, founder (`/about#founder`)
- `/programmes` and `/programmes/[slug]`
- `/news` and `/news/[slug]`
- `/get-involved`
- `/contact` redirects to `/about#founder`

The **MOYABA AI Steward** widget is a scripted helper. It greets with “Akwaaba!” and answers from local keyword rules. It does not call an external API.
