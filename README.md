# MOYABA Nkrumah Neighborhood Stewardship Hub

Static multi-page website for **MOYABA**, tagline **Walk The Talk**. Built with [Astro](https://astro.build) so the site can be hosted as plain HTML.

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

The static output is written to `dist/`. `netlify.toml` is ready for a later Netlify deploy (`npm run build` → `dist`). Do not treat this README as a live deploy.

## Edit content

| What | Where |
| --- | --- |
| Official contact channels | `src/data/contact.json` |
| Founder name, teaser, background, photo path | `src/data/founder.json` |
| Site name, tagline, mission, nav | `src/data/site.ts` |
| Programme pages | `src/content/programmes/*.md` |
| Logo files | `public/logo.png`, `public/logo-emblem.png` |
| News list and posts | `src/content/news/*.md` |
| Chatbot replies | `src/data/chat.ts` |
| Public site URL (canonical / Open Graph / sitemap) | `astro.config.mjs` (`site`) |

### Contact details

`src/data/contact.json` holds the official WhatsApp number, email, and LinkedIn URL used on Contact, the footer, and related pages. Update that one file when the channels change.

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
- `/about` Mission, story, values, founder
- `/programmes` and `/programmes/[slug]`
- `/news` and `/news/[slug]`
- `/get-involved`
- `/contact`

The **MOYABA AI Steward** widget is a scripted helper. It greets with “Akwaaba!” and answers from local keyword rules. It does not call an external API.
