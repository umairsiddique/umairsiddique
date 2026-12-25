# Agent Guide — `umairsiddique/umairsiddique`

This public repository owns two things:
1. **Personal Website (`https://umairsiddique.com`)** — a single-page static Astro site deployed automatically via Cloudflare Workers Builds (`umairsiddique-site`, `wrangler.jsonc`, static assets from `./dist`).
2. **GitHub Profile (`https://github.com/umairsiddique`)** — rendered automatically from root `README.md`, plus canonical personal social cover banners under `assets/`.

## Core Principles

- **Zero-maintenance by design:** Keep the site single-page, company-level, and timeless. Do not add a blog, "Now" section, dynamic feeds, public email address, or individual product lists that go stale.
- **Company-agnostic personal identity:** Umair is co-founder of Unlayer (YC W22) and founder of Omsome. Keep the visual palette, typography, and personal banners independent of any single company's brand.
- **Public repo hygiene:** Never commit secrets, personal local paths, account IDs, or private repository details.

## Stack & Commands

- **Framework:** Astro 7 (`output: "static"`), pure CSS (`src/styles/global.css`), 100% self-hosted fonts (`@fontsource-variable/newsreader`, `@fontsource-variable/inter`, `@fontsource/ibm-plex-mono` — zero third-party font CDNs).
- **Theme:** Zero-FOUC inline script in `src/layouts/Layout.astro` defaulting to `system`, synced with the 3-icon `System · Light · Dark` segmented pill in the footer.
- **Commands:**
  ```bash
  pnpm dev        # local dev server on :4330
  pnpm typecheck  # strict astro check (must exit 0 with 0 errors/warnings)
  pnpm build      # outputs static site to ./dist
  pnpm preview    # preview built ./dist on :4330
  ```

## Visual & Editorial Conventions

- **Palette:** Warm Stone Paper Light (`#FAF9F7` canvas, `#161514` ink, `#8C643C` warm bronze accent) and Deep Charcoal Dark (`#11100F` canvas, `#F3F1ED` ink, `#C8A173` warm sand accent).
- **Voice:** First-person, grounded, understated, zero hype, zero em-dash clutter.
- **Personal Social Kit (`assets/` — outside `public/`, not served by Cloudflare):**
  - `assets/banner-master.jpg` — Untouched `16:9` master artwork (use as the single source for any future platform crops)
  - `assets/banner-linkedin-1584x396.jpg` — LinkedIn personal cover (`1584×396`, `4:1`)
  - `assets/banner-x-1500x500.jpg` — X (`@umairsiddique`) header (`1500×500`, `3:1`)
  - `assets/banner-youtube-2560x1440.jpg` — YouTube channel banner (`2560×1440`, `16:9`)
- **Public Web Assets (`public/`):**
  - `public/umair-siddique.jpg` (`864×1152` portrait), `public/og.png` (`1200×630` Open Graph card), `public/favicon.svg` (Light/Dark adaptive `U.` monogram), `public/favicon.ico`, `public/apple-touch-icon.png`, `public/robots.txt`.

## Canonical External Profiles

- **Website:** `https://umairsiddique.com` (`www.umairsiddique.com` → `301` apex redirect in Cloudflare)
- **GitHub:** `https://github.com/umairsiddique`
  - Bio: `Founder & software engineer. Building software companies for 20+ years.`
  - Company: `@unlayer @omsome` · Location: `Dubai, UAE`
- **X:** `https://x.com/umairsiddique`
  - Bio:
    ```text
    Co-founder @unlayer (YC W22)
    Founder @omsomehq

    Building software for 20+ years.
    ```
- **LinkedIn:** `https://www.linkedin.com/in/umairsiddique`
  - Headline: `Co-founder, Unlayer (YC W22) · Founder, Omsome`
  - Website: `https://umairsiddique.com`
