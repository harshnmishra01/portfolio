# Harsh Mishra — Portfolio

Personal site for Harsh Mishra, backend engineer at S2. It's a single page with these sections: hero, about, skills, experience, projects, achievements and contact. It also has a one-page résumé PDF built from the same content.

**Stack:** Next.js 16 (App Router, static export) · React 19 · Tailwind CSS 4 · Motion (Framer Motion) · TypeScript. There is no server and no client-side data fetching: `npm run build` writes plain HTML, CSS and JS to `out/`.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run start      # serve out/ locally
npm run lint
npm run typecheck
```

Node 20.9 or newer. To regenerate the résumé PDF (`npm run resume`), you need Node 23.6+ and Google Chrome or Chromium.

## Editing content

All text lives in **[`src/content/site.ts`](src/content/site.ts)**: profile links, about, stats, skills, experience, projects and achievements. Components only render it. Change the facts there and both the site and the résumé update.

- **Links and contact:** email, phone, GitHub and LinkedIn are at the top of `site.ts`. They feed the nav, hero, contact section, JSON-LD and résumé.
- **Résumé PDF:** after editing content, run `npm run resume` and commit `public/resume/Harsh_Mishra_Resume.pdf`. The script lays out a one-page A4 résumé from the same data, so the two never disagree. To use a hand-made résumé instead, replace that file.
- **Photo:** `public/images/harsh-{480,960}.webp` and `harsh-960.jpg`, cropped 4:5.

Every claim on the site comes from Harsh's résumé or a public repository's README. Each project shows its real status: in production, open source, partly live, or an assignment.

## Design

- **Visual identity:** a light theme only, with warm paper `#f7f5f0`, ink `#14161b` and a single vermilion "signal" accent. The type pairs Instrument Serif for display, Geist for UI and Geist Mono for technical labels. The recurring motif is the terminal or spec sheet: the hero replays the real pipeline of the funding-research agent, and each project has a spec sheet that types itself in.
- **Motion:** headline text reveals out of a mask, and sections reveal on scroll. Other effects include:
  - scroll-linked parallax on the portrait, project panels and hero;
  - a scroll progress bar and timeline;
  - magnetic buttons, a pointer spotlight on project cards and a pointer-tracking dot grid;
  - a shared-layout pill in the nav and skill tabs, and count-up stats.
- **Accessibility:**
  - Every animation respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus CSS fallbacks).
  - There's a skip link and visible focus rings, and the skill tabs follow the WAI-ARIA tabs pattern, including arrow keys.
  - The mobile menu is a modal dialog with focus management and closes on Escape.
  - Split-text animations keep a plain-text copy for screen readers, and text colours meet WCAG AA contrast.
- **SEO:** the site has:
  - metadata with Open Graph and Twitter card;
  - an Open Graph and Twitter image (`src/app/opengraph-image.png`);
  - `schema.org` Person and WebSite JSON-LD;
  - `sitemap.xml`, `robots.txt` and a canonical URL.
- **Performance:**
  - The site is fully static.
  - Fonts are self-hosted through `next/font`.
  - The portrait is served as pre-sized WebP with a JPEG fallback and lazy loading.
  - Decorative effects use CSS or transforms only.

## Deploy

### GitHub Pages (live)

The site is live at **https://harshnmishra01.github.io/portfolio/**.

The **Build and deploy** workflow lints and builds every push and PR. On pushes to `main`, it deploys with `actions/deploy-pages`. That needs **Settings → Pages → Build and deployment → Source** set to **GitHub Actions**. While the source is "Deploy from a branch" (`gh-pages`), the deploy job fails. In that case, publish by hand: build with `NEXT_PUBLIC_BASE_PATH=/portfolio`, then push the contents of `out/`, plus an empty `.nojekyll` file, to `gh-pages`. Once the source is GitHub Actions, the `gh-pages` branch can be deleted.

Every build writes its commit into `<meta name="build-sha">`, so you can check which version is live.

For a custom domain, set two repository variables: `BASE_PATH` to `/` and `SITE_URL` to your domain, for example `https://harshmishra.dev`. Then add the domain under Settings → Pages.

### Vercel or Netlify

Import the repository. The build command is `npm run build` and the output directory is `out`. Set the `NEXT_PUBLIC_SITE_URL` environment variable to the production URL so canonical and Open Graph links are correct. Leave `NEXT_PUBLIC_BASE_PATH` unset.

## Structure

```
src/
  app/            layout (fonts, metadata), page, OG image, sitemap, robots, icon, 404
  components/     one file per section, plus motion primitives (Reveal, SplitWords, Magnetic)
  content/site.ts every fact on the site
  lib/paths.ts    base-path helper for files in public/
scripts/
  build-resume.mts  renders the résumé PDF with headless Chrome
public/
  images/, resume/
```
