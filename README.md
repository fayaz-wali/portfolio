# Fayaz Wali — Portfolio

Personal site for Fayaz Wali, Full-Stack & Autonomous AI Systems Engineer.

Built with **Astro 5** and **Tailwind CSS v4**. Every page is prerendered to static HTML. Nothing ships to the browser except a few tiny inline scripts (theme toggle, copy-email, mobile menu close, and contact-form enhancement), and the site works without them.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + production build (.vercel/output)
```

Requires Node 20.3+.

## Project layout

```
src/
  content/work/*.mdx     Case studies (one file per project)
  content.config.ts      Case-study schema (validated at build time)
  data/site.ts           Profile, socials, experience, stack, testimonial
  layouts/Base.astro     <head>, SEO and Open Graph tags, theme bootstrap, header and footer
  components/            Header, Footer, WorkCard, ContactForm, Icon, …
  pages/
    index.astro          Home page (hero, work, experience, stack, testimonial, contact)
    work/[slug].astro    Case-study template
    api/contact.ts       Contact form handler (the only server route)
    og/[slug].png.ts     Social preview images, rendered at build time
    robots.txt.ts
  styles/global.css      Design tokens (light and dark), components, motion
```

## Editing content

- **Profile copy, experience, stack, testimonial:** edit `src/data/site.ts`.
- **Hide a social link:** leave its `href` empty. The Upwork link is empty until you add your profile URL.
- **Add a case study:** create `src/content/work/<slug>.mdx` with the same frontmatter as the existing files. `order` controls position; the first one is the large featured card. Outcomes with a `value` are shown as headline metrics.
- **Add a screenshot:** put the image next to the MDX file and set `cover: ./my-shot.png` and `coverAlt: "…"`. It's converted to responsive AVIF/WebP automatically.

## Contact form

The form posts to `/api/contact`, which validates the input, drops honeypot submissions, rejects cross-site posts, and sends the message through [Resend](https://resend.com) using `fetch` (no SDK). Without JavaScript the browser follows a redirect to `/contact/sent` or `/contact/error`. With JavaScript the result appears inline.

Set these environment variables (see `.env.example`):

| Variable             | Purpose                                                        |
| -------------------- | -------------------------------------------------------------- |
| `RESEND_API_KEY`     | Required to send mail. Without it the form returns a friendly error. |
| `CONTACT_TO_EMAIL`   | Inbox that receives messages (default `fayazwali.dev@gmail.com`). |
| `CONTACT_FROM_EMAIL` | Sender address. Must be on a domain you have verified in Resend. |
| `SITE_URL`           | Canonical origin, e.g. `https://fayazwali.dev`.                |

## Deploying to Vercel

1. Import the repository in Vercel. It detects Astro automatically.
2. Add the environment variables above.
3. Attach your domain and set `SITE_URL` to it. Until then, canonical URLs and the sitemap use Vercel's production URL.

## Performance notes

- No client-side framework, animation library, or icon font. Icons are inline SVGs rendered at build time.
- Geist and Geist Mono are self-hosted, subset, and preloaded. Metric-matched fallback fonts keep layout shift at or near zero while they load.
- CSS is inlined (about 8 KB gzipped). The home page is about 19 KB gzipped in total, before fonts.
- Motion is CSS only: scroll-driven reveals where the browser supports them, and cross-document view transitions. All of it is disabled when the visitor prefers reduced motion.
