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
  pnpm dev          # local dev server on :4330
  pnpm typecheck    # strict astro check (must exit 0 with 0 errors/warnings)
  pnpm build        # outputs static site to ./dist
  pnpm preview      # preview built ./dist on :4330
  pnpm assets:build # re-crop personal banners from assets/banner-master.jpg (add -- --og to rebuild public/og.png)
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
  - `assets/og.html` — Reproducible `1200×630` Open Graph card template (full-bleed `440px` left portrait, Newsreader/Inter/IBM Plex Mono, `"Building software companies for over two decades."`, clean bottom edge for universal safe-zone compatibility; uses relative `../node_modules/@fontsource*` and `../public/umair-siddique.jpg` paths; kept outside `public/`)
  - `assets/profile-avatar.jpg` — Curated zoomed-out circular-crop profile photo (`1000×1000`, used on GitHub, X, LinkedIn, Reddit)
  - `assets/portrait-master.jpg` — Untouched full-quality `3:4` portrait master (`864×1152`, single source for future web/avatar re-exports)
  - `assets/banner-master.jpg` — Untouched `16:9` Obsidian Ribbed Stone master artwork (single source for all platform crops via `pnpm assets:build`)
  - `assets/banner-linkedin-1584x396.jpg` — LinkedIn personal cover (`1584×396`, `4:1`)
  - `assets/banner-x-1500x500.jpg` — X (`@umairsiddique`), Gravatar header, and YC Bookface background (`1500×500`, `3:1`)
  - `assets/banner-reddit-1920x384.jpg` — Reddit (`u/umairsiddique`) profile banner (`1920×384`, `5:1`)
  - `assets/banner-youtube-2560x1440.jpg` — YouTube channel banner (`2560×1440`, `16:9`)
  - **Avatar, Banner, OG & Copy Creation Playbook (Reusable for Any Personal Profile):**
    - **Avatar (`1000×1000`):** Export a zoomed-out `1:1` square (`assets/profile-avatar.jpg`) from the untouched `3:4` master (`assets/portrait-master.jpg`) with generous headroom and full shoulders so circular crops never clip ears or chin across platforms.
    - **Banners (Zero-Text & Company-Agnostic):** Pick one continuous, zero-text architectural master (`assets/banner-master.jpg`, `16:9`, Obsidian Ribbed Stone) and crop every platform size deterministically via `pnpm assets:build`. Zero text prevents repeating the bio right underneath and survives every aspect ratio without clipping or tying identity to one company.
    - **LinkedIn personal banner (`1584×396`, `4:1`):** LinkedIn overlays the circular headshot on the bottom-left (`~25–30%` on wide desktop, up to `~35%` on narrow/mobile) and center-crops `~15%` off both left and right edges on mobile and compact sidebar cards. If ever replacing with text or focal subjects, keep essential content inside the clear center-right safe zone rather than hugging the edges.
    - **YC Bookface cover (`3:1` cropper):** Although the rendered header box appears wider (`~5.5:1`), Bookface's upload modal enforces an exact `3:1` crop frame (`468×156px`). Upload `assets/banner-x-1500x500.jpg` (fits edge-to-edge with zero horizontal crop), not the `4:1` LinkedIn file.
    - **Open Graph (`1200×630`):** Keep the bottom `~80px` clear of essential text for universal safe-zone compatibility (X title pills, mobile previews). `astro.config.mjs` automatically appends a build-time 8-char SHA-256 hash (`?v=<hash>`) to `ogImageUrl` in `src/layouts/Layout.astro` whenever `public/og.png` changes via `pnpm assets:build -- --og` (never maintain manual `?v=N` bumps). Use a non-UTM param like `/?from=x` (or `/?v=YYYYMMDD` if refreshing an already-scraped URL) when pinning updated links on X.
    - **Copy Calibration:** Keep one consistent positioning line (`"Building software companies for over two decades."` / `"20+ years"` in tight bios) in US English with zero hype or defensive `"independent"` framing. Adapt length only to each platform's norm: ultra-short line on GitHub, 3-line bio on X, 3-paragraph About on LinkedIn, strictly company-agnostic line on Gravatar, concise YC-native bio on Bookface.
    - **Upload & verification discipline:** Always reset platform upload crop zoom to `1×` (for example, X defaults to `5.26%` zoom → reset to `0%`/`1×`). Simulate and visually verify live rendered profiles across wide desktop, narrow tablet, compact sidebar, and mobile crops before committing or uploading, and reload every edited profile to confirm persistence.
- **Public Web Assets (`public/`):**
  - `public/umair-siddique.jpg` (`864×1152` portrait), `public/og.png` (`1200×630` Open Graph card rendered from `assets/og.html`, automatically SHA-256 hashed at build time in `astro.config.mjs`), `public/favicon.svg` (Light/Dark adaptive pure-`<path>` Newsreader `U.` monogram), `public/favicon.ico`, `public/apple-touch-icon.png`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`.

## Canonical External Profiles (Verification & Update Ledger)

After any profile, avatar, banner, or copy update, reload the live page to confirm persistence and verify wide + narrow/mobile views.

- **Website:** `https://umairsiddique.com`
  - **Cloudflare & Search baseline:** `Always Use HTTPS` ON, 2 Redirect Rule templates (`Redirect from WWW to root` and `Redirect from HTTP to HTTPS`, both `301` with `Preserve query string`), cookie-free **Cloudflare Web Analytics** (Automatic edge injection — do not add a manual script tag to `Layout.astro`), anti-spoofing no-mail DNS (`v=spf1 -all`, `_dmarc` `p=reject; sp=reject; adkim=s; aspf=s;`, null `MX 0 .`), and live **Google Search Console** TXT verification.
- **GitHub:** `https://github.com/umairsiddique`
  - **Avatar:** `assets/profile-avatar.jpg` · **Profile README:** root `README.md`
  - **Bio:** `Founder & software engineer. Building software companies for 20+ years.`
  - **Company:** `@unlayer @omsome` · **Location:** `Dubai, UAE`
- **X:** `https://x.com/umairsiddique`
  - **Avatar:** `assets/profile-avatar.jpg` · **Header:** `assets/banner-x-1500x500.jpg` *(reset X's default `5.26%` crop zoom to `0%`/`1×`)*
  - **Bio:**
    ```text
    Co-founder @unlayer (YC W22)
    Founder @omsomehq

    Building software for 20+ years.
    ```
  - **Pinned post** *(use non-UTM `/?from=x` — X strips `utm_*` params when keying its card cache, and hides the trailing URL in the rendered post body)*:
    ```text
    After all these years in software, this feels like the most exciting time yet to build. Modern AI and coding agents let small, disciplined teams ship in weeks what once required entire organizations.

    Building @unlayer (YC W22) and @omsomehq.

    https://umairsiddique.com/?from=x
    ```
- **LinkedIn:** `https://www.linkedin.com/in/umairsiddique`
  - **Avatar:** `assets/profile-avatar.jpg` · **Cover:** `assets/banner-linkedin-1584x396.jpg` *(zoom `1×`)*
  - **Headline:** `Co-founder, Unlayer (YC W22) · Founder, Omsome`
  - **Industry:** `Software Development` · **Location:** `Dubai, United Arab Emirates`
  - **Websites (Contact Info):** `https://unlayer.com`, `https://omsome.com`, `https://umairsiddique.com`
  - **About** *(3 paragraphs, matching the personal site voice and ending with `"builders"`)*:
    ```text
    I have spent over two decades designing, engineering, and growing software companies. I co-founded Unlayer (Y Combinator W22), a content-creation developer platform used by software teams worldwide, and founded Omsome, where we build software products for developers and modern teams.

    My other ventures include custom software development at Kwanso and global contractor management at Comrade Consulting.

    After all these years in software, this feels like the most exciting time yet to build. Modern AI and coding agents let small, disciplined teams ship in weeks what once required entire organizations. That conviction shapes how I work: fewer layers, higher standards, and builders who own what reaches real users.
    ```
  - **Experience dates & order:** **Omsome** (`Jun 2026 - Present` · *"Software for real work. Headquartered in Dubai, Omsome builds software products for developers and modern teams."*), **Unlayer** (`Feb 2017 - Present`), **Comrade Consulting**, **Kwanso**.
- **YouTube:** `https://www.youtube.com/@UmairSiddique`
  - **Avatar:** `assets/profile-avatar.jpg` · **Banner:** `assets/banner-youtube-2560x1440.jpg`
  - **Name:** `Umair Siddique` · **Handle:** `@UmairSiddique` · **Contact email:** blank (no public email)
  - **Description:** `Founder & software engineer. Co-founder at Unlayer (YC W22), founder at Omsome. Building software companies for over two decades.`
  - **Links:** `Website` (`https://umairsiddique.com`), `GitHub` (`https://github.com/umairsiddique`), `X` (`https://x.com/umairsiddique`), `LinkedIn` (`https://www.linkedin.com/in/umairsiddique`)
- **Reddit:** `https://www.reddit.com/user/umairsiddique` (`20-Year Club`, Feb 2006)
  - **Display name:** `Umair Siddique`
  - **About:** `Founder & software engineer. Co-founder at Unlayer (YC W22), founder at Omsome. Building software for 20+ years.`
  - **Avatar:** `assets/profile-avatar.jpg` · **Banner:** `assets/banner-reddit-1920x384.jpg`
  - **Social links:** `umairsiddique.com`, GitHub, X, LinkedIn
- **Gravatar:** `https://gravatar.com/umairsiddique` *(strictly company-agnostic)*
  - **Avatar:** `assets/profile-avatar.jpg` (applied across all verified emails) · **Header:** `assets/banner-x-1500x500.jpg`
  - **Name:** `Umair Siddique` · **Title:** `Founder & Software Engineer` · **Location:** `Dubai, UAE`
  - **Bio:** `Founder and software engineer based in Dubai. Building software companies for over two decades.`
  - **Links:** `Website` (`https://umairsiddique.com`), `GitHub`, `X`, `LinkedIn` · **Contact / Company:** hidden (blank)
- **YC Bookface:** `https://bookface.ycombinator.com/user/118900`
  - **Avatar:** `assets/profile-avatar.jpg` · **Background:** `assets/banner-x-1500x500.jpg` *(exact `3:1` fit in Bookface's `468×156px` crop modal)*
  - **Full name:** `Muhammad Umair Siddique` · **Preferred first name:** `Umair` · **Company email:** `umair@unlayer.com` · **Location:** `Dubai, United Arab Emirates` *(no street address; leave existing phone number untouched)*
  - **Bio:**
    ```text
    Co-founder at Unlayer (YC W22), helping software teams embed visual builders and AI content workflows into their apps. Founder at Omsome. Building software for 20+ years.
    ```
  - **Experience:** Omsome uses the stacked square logo (`avatar-stacked-dark.png` from `omsome/omsome`); leave the auto-populated Unlayer entry untouched.
- **Hacker News:** `https://news.ycombinator.com/user?id=umairsiddique` (created Jun 2011; HN collapses single newlines, so use blank lines `\n\n` between paragraphs)
  - **Name:** `Umair Siddique`
  - **About:**
    ```text
    Co-founder at Unlayer (YC W22) — https://unlayer.com

    Founder at Omsome — https://omsome.com

    https://umairsiddique.com · https://github.com/umairsiddique · https://x.com/umairsiddique
    ```
- **Google Accounts (personal & `umair@omsome.com`):**
  - **Avatar:** `assets/profile-avatar.jpg` *(uploaded manually in Google Account settings; Workspace company logo lives in `omsome/omsome`)*
