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

## Branch Protection & Ruleset

This personal-account repository is outside any GitHub Enterprise and is not managed by Terraform. An active repository ruleset protects `main`:

- **Repository ruleset (`main: protected, PR required`, `~DEFAULT_BRANCH`):** enforces `deletion`, `non_fast_forward`, `required_linear_history`, and `pull_request` (`0` approving reviews, no bypass actors).

Always work on a dedicated branch and open a pull request (squash or rebase merge for linear history); never push directly to `main`. Self-verify:

```bash
gh api '/repos/umairsiddique/umairsiddique/rulesets?includes_parents=true'
gh api /repos/umairsiddique/umairsiddique/rules/branches/main
```

## Visual & Editorial Conventions

- **Palette:** Warm Stone Paper Light (`#FAF9F7` canvas, `#161514` ink, `#8C643C` warm bronze accent) and Deep Charcoal Dark (`#11100F` canvas, `#F3F1ED` ink, `#C8A173` warm sand accent).
- **Voice & US English:** First-person, grounded, understated, zero hype, zero em-dash clutter (`<= 2` per page). Use **US English** everywhere (`modernize`, `organizations`, `color`, `Month DD, YYYY` dates). Write prose in natural, complete sentences without clipped fragments, dangling possessives (like `"modernize theirs"`), filler adjectives (`focused`, `crisp`, `crafted`), or defensive `"independent"` framing; compact `Work` ledger summaries use parallel appositive descriptions.
- **Venture Presentation:** Keep **Unlayer** and **Omsome** visually prominent. Present **Kwanso** (`https://kwanso.com`) and **Comrade Consulting** (`https://comradeconsulting.com`) neutrally as muted rows without role/timeline tags in `Work` and muted links (`.muted-link`) in `About`, avoiding `"Earlier"` labels that imply a fixed past/present affiliation boundary.
- **Personal Social Kit (`assets/` — outside `public/`, not served by Cloudflare):**
  - `assets/profile-avatar.jpg` — Circular-crop profile photo (`1000×1000`, used on GitHub, X, LinkedIn, Reddit)
  - `assets/portrait-master.jpg` — Untouched full-quality `3:4` portrait master (`864×1152`, single source for future web/avatar re-exports)
  - `assets/banner-master.jpg` — Untouched `16:9` master artwork (use as the single source for any future platform crops)
  - `assets/banner-linkedin-1584x396.jpg` — LinkedIn personal cover (`1584×396`, `4:1`)
  - `assets/banner-x-1500x500.jpg` — X (`@umairsiddique`) & Reddit (`u/umairsiddique`) header (`1500×500`, `3:1`)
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
  - Industry: `Software Development` · Location: `Dubai, United Arab Emirates`
  - Websites: `https://unlayer.com`, `https://omsome.com`, `https://umairsiddique.com`
- **Reddit:** `https://www.reddit.com/user/umairsiddique` (`20-Year Club`, Feb 2006)
  - Display name: `Umair Siddique`
  - About: `Founder & software engineer. Co-founder at Unlayer (YC W22), founder at Omsome. Building software for 20+ years.`
  - Avatar: `assets/profile-avatar.jpg` · Banner: `assets/banner-x-1500x500.jpg`
  - Social links: `umairsiddique.com`, GitHub, X, LinkedIn
- **Hacker News:** `https://news.ycombinator.com/user?id=umairsiddique` (created Jun 2011; HN collapses single newlines, so use blank lines `\n\n` between paragraphs)
  - About:
    ```text
    Co-founder at Unlayer (YC W22) — https://unlayer.com

    Founder at Omsome — https://omsome.com

    https://umairsiddique.com · https://github.com/umairsiddique · https://x.com/umairsiddique
    ```
