# Codebase Map — ralph-yu-portfolio

Read-only analysis. Snapshot: branch `main`, HEAD `8431118`, working tree clean at start. No source files were modified; this file is the only addition. `npm run build` and `astro check` were **not** run (out of scope for a read-only pass).

---

## 1. Map & Entry Points

### 1.1 Stack

| Item | Value | Source |
|---|---|---|
| Framework | Astro `^7.3.5` (installed 7.3.5), static output (no adapter, no `output` setting) | `package.json`, `astro.config.mjs` |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` plugin + hand-written CSS in `global.css` | `astro.config.mjs`, `src/styles/global.css` |
| Language | TypeScript, `astro/tsconfigs/strict` | `tsconfig.json` |
| Runtime | Node `>=22.12.0` | `package.json` |
| UI framework | None (no React/Vue/Svelte integration; zero `@astrojs/*` integrations installed) | `node_modules/@astrojs` has only internal packages |
| Hosting | Vercel (per `README.md`, `PORTFOLIO_DIRECTION.md`); **no `vercel.json` in repo** | — |
| CI | None in repo (no `.github/`) | `git ls-files` |
| Scripts | `dev`, `build`, `preview`, `astro` — **no `check`, lint, format, or test script** | `package.json` |

### 1.2 Tracked file tree (excluding lockfile, `node_modules`, `dist`, `.astro`)

```text
.
├── AGENTS.md                      # agent working rules (identical in intent to CLAUDE.md)
├── CLAUDE.md                      # agent working rules
├── PORTFOLIO_DIRECTION.md         # design/content source of truth, section lock status
├── README.md
├── astro.config.mjs               # Tailwind vite plugin only
├── package.json
├── tsconfig.json
├── .vscode/{extensions,launch}.json
├── public/
│   ├── favicon.ico, favicon.svg
│   ├── ralph-yu-resume.pdf        # 128 KB, served at /ralph-yu-resume.pdf
│   └── projects/{woodberry,lost-and-found}-preview.png   # 1.4 MB / 0.57 MB
└── src/
    ├── layouts/Layout.astro       # <html> shell, meta, JSON-LD, theme boot + toggle scripts
    ├── pages/index.astro          # the entire site (5 sections)
    ├── pages/404.astro
    ├── components/
    │   ├── SiteHeader.astro       # sticky header, desktop + mobile nav, theme button
    │   ├── Footer.astro
    │   ├── ProjectCard.astro      # "project band" (used by Projects)
    │   ├── SkillGroup.astro       # numbered skill row + inline SVG icon map
    │   ├── ContactLink.astro      # flat contact row
    │   └── SectionHeading.astro   # UNUSED (see §4)
    ├── data/{projects,skills}.ts  # typed content arrays
    └── styles/global.css          # tokens, theme blocks, hero/project/contact CSS
```

Untracked/ignored but present: `dist/` (stale build: `index.html`, `404.html`, `_astro/Layout.*.css`, copied `public/` files), `.astro/`, `node_modules/`.

### 1.3 Routing, layouts, middleware, auth, env

- **Routes (file-based, `src/pages/`)**: `/` → `index.astro`, `/404` → `404.astro` (emitted as `404.html`). No dynamic routes, no `getStaticPaths`, no API routes/endpoints.
- **Layout**: exactly one, `Layout.astro`, used by both pages.
- **Middleware**: none (`src/middleware.*` absent).
- **Auth guards**: none — fully public static site.
- **Env/config**: no `.env*` files, no `import.meta.env` / `process.env` usage anywhere in `src`. `.gitignore` excludes `.env`, `.env.*`. No tracked file name matches env/key/secret/token.
- **Not set in `astro.config.mjs`**: `site`, `output`, `integrations`, `image`, `prefetch`, `redirects`.

```mermaid
flowchart TD
    Browser([Browser / Vercel static host])
    Browser -->|GET /| IDX[dist/index.html]
    Browser -->|unknown path| NF[dist/404.html]
    Browser -->|GET /ralph-yu-resume.pdf| PDF[public/ralph-yu-resume.pdf]
    Browser -->|GET /projects/*.png| IMG[public/projects/*.png]

    subgraph Build[astro build]
      L[layouts/Layout.astro]
      P1[pages/index.astro] --> L
      P2[pages/404.astro] --> L
      L --> H[SiteHeader]
      L --> F[Footer]
      P1 --> PC[ProjectCard x2]
      P1 --> SG[SkillGroup x4]
      P1 --> CL[ContactLink x4]
      PC -.reads.-> D1[data/projects.ts]
      SG -.reads.-> D2[data/skills.ts]
      L --> CSS[styles/global.css + Tailwind]
    end
    Build --> IDX
    Build --> NF
```

---

## 2. Core Flows & Data

There is no backend, DB, CMS, form, webhook, or cache layer in this repo. "Flows" are static content rendering plus three client-side interactions.

### 2.1 Build-time data flow

```mermaid
flowchart LR
    subgraph Data[src/data]
      PJ[projects.ts<br/>Project[2]]
      SK[skills.ts<br/>SkillGroup[4]]
    end
    IDX[pages/index.astro]
    PJ -->|import projects| IDX
    SK -->|import skillGroups| IDX
    IDX -->|projects.map → props.project| PC[ProjectCard.astro]
    IDX -->|skillGroups.map → props.group| SG[SkillGroup.astro]
    IDX -->|literal string props| CL[ContactLink.astro]
    SG -->|skill.icon → skillIcons record| SVG[(inline SVG path d)]
    PC --> HTML[(static HTML)]
    SG --> HTML
    CL --> HTML
```

- **Validation**: TypeScript interfaces only (`Project`, `Skill`, `SkillGroup`, `SkillIcon`). No runtime validation (no Zod/content collections). `Record<Skill["icon"], string>` in `SkillGroup.astro` forces every icon key to have a path at compile time.
- **Transformation**: `ProjectCard` destructures the project and conditionally renders `contributionAreas` / `integrations`; `SkillGroup` interpolates `--skill-color` into an inline `style` string and builds `aria-label`s.
- **Mutation**: none; all data is `const`, read at build time.
- **Content that is *not* in data files** (hard-coded in `index.astro`): all Hero, About, section headings/intro copy, and the four contact links (email, phone, GitHub, Facebook), plus nav links in `SiteHeader.astro`.

### 2.2 User journeys

| Journey | Path | Behaviour |
|---|---|---|
| Browse single page | `/` | Sections `#home`, `#about`, `#skills`, `#projects`, `#contact`; `scroll-mt-28` offsets the sticky header; smooth scroll disabled under `prefers-reduced-motion` |
| Navigate | `SiteHeader` links `/#home … /#contact` | Same-document hash navigation from `/`; from `/404` they full-navigate to `/` + hash |
| Skip link | `Layout` `.skip-link` → `#main-content` (`<main tabindex="-1">`) | Keyboard-only, becomes visible on focus |
| Download resume | Hero link `href="/ralph-yu-resume.pdf" download` | Static file from `public/` |
| Open project | `ProjectCard` → live URL / repo URL | `target=_blank rel="noopener noreferrer"`, aria-labelled with title |
| Open skill docs | `SkillGroup` → vendor doc URL | `target=_blank rel="noopener noreferrer"` |
| Contact | `mailto:`, `tel:`, GitHub, Facebook | `ContactLink`; external only when `external` prop set (adds `_blank` + `noopener noreferrer`) |
| Theme toggle | Header button | See 2.3 |
| Not found | any unknown URL → `404.html` | "Return to homepage" → `/` |

### 2.3 Theme flow (the only client-side logic)

```mermaid
sequenceDiagram
    participant HTML as Layout <head> inline script
    participant LS as localStorage["theme"]
    participant DOC as documentElement.dataset.theme
    participant JS as Layout bundled <script>
    participant BTN as [data-theme-toggle]

    HTML->>LS: read (try/catch)
    HTML->>DOC: set stored || prefers-color-scheme
    Note over HTML,DOC: runs before paint → avoids flash
    JS->>BTN: updateToggle() sets aria-label, aria-pressed, label "Light"/"Dark", icon "L"/"D"
    BTN->>JS: click
    JS->>DOC: flip dark/light
    JS->>LS: save (try/catch)
    JS->>BTN: updateToggle()
    Note over JS: matchMedia "change" listener only follows the OS when nothing is stored
```

CSS side: `:root` (light default) → `:root[data-theme="dark"]` / `[data-theme="light"]` overrides → `@media (prefers-color-scheme: dark) { :root:not([data-theme]) }` as a no-JS fallback.

### 2.4 Caching / network

No fetches, no API calls, no third-party requests at runtime. Caching is whatever Vercel applies to static assets by default (no custom headers config in repo).

---

## 3. UI, Styling & Assets

### 3.1 Components

| Component | Role | Props | Notes |
|---|---|---|---|
| `Layout.astro` | Document shell | `title?`, `description?` | Defaults are stale vs. approved copy (see §4). Holds JSON-LD, theme boot script, theme toggle script |
| `SiteHeader.astro` | Sticky header | none | Two `<nav>`s (desktop `hidden sm:flex`, mobile 5-col grid `sm:hidden`) with distinct `aria-label`s; theme button; `backdrop-blur` |
| `Footer.astro` | Footer | none | `new Date().getFullYear()` evaluated at **build** time |
| `ProjectCard.astro` | Project band | `project: Project` | `<article>`, `<figure><img>`, `<dl>` details, two CTAs. Layout via `.project-band*` in CSS |
| `SkillGroup.astro` | Skill row | `group: SkillGroup` | Contains the 16-icon SVG path map (~10 KB of path data inline in the component) |
| `ContactLink.astro` | Contact row | `href,label,value,external?,ariaLabel?` | |
| `SectionHeading.astro` | — | — | **Unused** |

Hero, About, Skills/Projects/Contact section headers are inline markup in `index.astro` rather than components (the repeated `grid md:grid-cols-[12rem_…]` header block appears 3×: Skills, Projects, Contact).

### 3.2 Design tokens & CSS (`src/styles/global.css`)

- Tokens: `--color-background | surface | surface-elevated | text-primary | text-secondary | border | accent | accent-foreground | accent-soft | technical-line | card-glow`, `--space-section-y`, `--space-page-x`. Defined three times (`:root`, `[data-theme=light]`, `[data-theme=dark]`) plus a fourth in the media query — light values are duplicated verbatim between `:root` and `[data-theme="light"]`.
- Custom classes: `.skip-link`, `.hero-technical` (+`::before` grid), `.hero-copy/-label/-signature`, `.section-marker` (unused), `.project-band*`, `.contact-index`, `.contact-link*`.
- Tailwind utilities with `var(--token)` arbitrary values are the main styling mechanism in markup.
- Reduced motion: smooth scroll off and animation/transition durations clamped to ~0.
- Focus: global `:where(a, button):focus-visible` 3px outline plus per-element Tailwind focus utilities.
- Mobile touch targets: `min-h-11` on most CTAs; header nav links are `py-2 text-xs` (not verified ≥ 44 px).

### 3.3 Client vs. server boundary

Everything is server-rendered to static HTML at build. Client JS = (a) one `is:inline` pre-paint theme script, (b) one Astro-bundled module script for the toggle. No islands, no hydration directives.

### 3.4 SEO / metadata (all in `Layout.astro`)

Present: `<title>`, `description`, `og:title`, `og:description`, `og:type=profile`, `twitter:card=summary`, `theme-color` ×2 (light/dark), `generator`, JSON-LD `Person`. Absent: `<link rel="icon">`, `canonical`, `og:url`, `og:image`/`twitter:image`, `robots`, sitemap, `robots.txt`, `lang`-variant tags. (`<html lang="en">` is set.)

### 3.5 Assets and third-party scripts

- Third-party scripts: **none**. Fonts: system stack only (no web fonts); mono = `ui-monospace, SFMono-Regular, Consolas, …` set in CSS, Tailwind `font-mono` for markup.
- Images: two PNG screenshots in `public/` rendered with a plain `<img>` (`loading="lazy" decoding="async"`, explicit `width`/`height`). Declared dimensions in `projects.ts` (1906×1079, 1903×1079) match the actual PNG headers. They bypass `astro:assets`, so no resizing/format conversion/srcset.
- `favicon.ico`/`favicon.svg` copied from `public/`.
- External runtime destinations (links only): `capstone-clone-tan.vercel.app`, `lost-and-found-website-azure.vercel.app`, `github.com/lts-razz/*`, `facebook.com/DiBaITKa`, 16 vendor documentation URLs.

---

## 4. Risks & Gaps

Severity: **M** = worth fixing in the audit phase, **L** = minor/hygiene, **I** = informational. "Locked" refers to `PORTFOLIO_DIRECTION.md`; several items below touch locked sections and would need explicit authorization.

### 4.1 Security / privacy

| # | Sev | Finding | Evidence |
|---|---|---|---|
| S1 | I | No auth, secrets, env, or backend → minimal attack surface. No secrets tracked | §1.3 |
| S2 | I | Personal email and phone are plain text in static HTML, `mailto:`/`tel:` — scrapeable. This is approved content per direction file, so informational only | `index.astro:157-158` |
| S3 | L | No security headers configured (CSP, `X-Content-Type-Options`, `Referrer-Policy`, etc.); no `vercel.json` | repo root |
| S4 | L | External links consistently use `rel="noopener noreferrer"`; the `<a download>` resume is same-origin. No issue found | `ProjectCard`, `SkillGroup`, `ContactLink` |
| S5 | L | `set:html={JSON.stringify(personSchema)}` in a `<script type="application/ld+json">`: input is a constant, so no injection risk now, but `</script>` in any future dynamic value would break out — keep it constant | `Layout.astro:44` |

### 4.2 Correctness / content consistency

| # | Sev | Finding | Evidence |
|---|---|---|---|
| C1 | M | JSON-LD `jobTitle` is "Aspiring Web Developer" and `Layout` default title/description say "Aspiring Web Developer"; approved role/metadata say **"Web Developer"**. The page overrides title/description, so only JSON-LD is wrong in practice | `Layout.astro:12-13,20` vs `PORTFOLIO_DIRECTION.md` Hero |
| C2 | L | JSON-LD `owns: Organization` — schema.org `Person.owns` expects `OwnershipInfo`/`Product`; likely flagged by a schema validator (not verified) | `Layout.astro:22-26` |
| C3 | L | Missing `<link rel="icon">`: browsers fall back to `/favicon.ico`; `favicon.svg` is shipped but never referenced | `Layout.astro` head |
| C4 | L | No `site` in `astro.config.mjs` → cannot emit canonical URLs, sitemap, or absolute OG URLs. Live URL is `ralph-yu-portfolio.vercel.app` | `astro.config.mjs` |
| C5 | L | Resume link: visible text "Resume / PDF" but `aria-label` "Download Ralph Jerome T. Yu's resume as a PDF" does not contain the visible string (WCAG 2.5.3 *label in name*). Same pattern is milder on GitHub/Facebook contact links (label present, value text not) | `index.astro:44`, `:163,:170` |
| C6 | L | Theme button sets both a changing `aria-label` ("Switch to dark mode") **and** `aria-pressed`; screen readers may announce a contradictory "pressed" state. Pick one pattern | `Layout.astro:93-96`, `SiteHeader.astro:38-39` |
| C7 | L | Footer year is build-time; goes stale until next deploy | `Footer.astro:2` |
| C8 | L | Mobile sticky header is two rows (~7.4 rem by estimate) while sections use `scroll-mt-28` (7 rem); anchors may land slightly under the header on phones — **needs a browser check, not verified** | `SiteHeader.astro`, `index.astro` |

### 4.3 Coupling, dead code, maintainability

| # | Sev | Finding | Evidence |
|---|---|---|---|
| M1 | M | Presentation keyed to data: `isReversed = marker === "02"` — reordering/adding projects silently breaks the alternating layout | `ProjectCard.astro:23` |
| M2 | L | Dead code: `SectionHeading.astro`, `.section-marker` CSS, `--color-card-glow` token (grep shows no references outside definitions). Direction file says to keep the component unless deletion is clearly safe | grep of `src` |
| M3 | L | Heavy `!important` blocks for `.project-band__primary/secondary` repeated for default, light, dark, `:link`, `:visited` — largely redundant because tokens already switch by theme; hardcoded `#2563eb/#60a5fa` duplicate token values | `global.css:255-299` |
| M4 | L | Theme token blocks duplicated (light values appear in `:root` and `[data-theme="light"]`; dark values appear in both `[data-theme="dark"]` and the media query) | `global.css:3-65` |
| M5 | L | Repeated section-header markup (3×) and repeated long Tailwind class strings (CTA links 4×) rather than a shared component/utility | `index.astro` |
| M6 | L | Hero, About, nav, contact details and section copy are hard-coded in the page, while only projects/skills live in `src/data/`. Acceptable for a one-page site | `index.astro` |
| M7 | L | The skill icon path map (~10 KB) lives inside a component, re-evaluated per `SkillGroup` instance at build (no runtime cost) | `SkillGroup.astro:11-43` |
| M8 | L | `package.json` has a non-standard `"allowScripts"` key (not an npm field; likely for another package manager/tooling) | `package.json:19-21` |
| M9 | L | README is partly stale: lists Home/About/… sections and a structure tree without `styles/`; no mention of direction/agents files | `README.md` |

### 4.4 Performance

| # | Sev | Finding |
|---|---|---|
| P1 | M | Two unoptimized PNG screenshots: 1.46 MB + 0.57 MB, served raw from `public/` via plain `<img>` with no `srcset`/WebP/AVIF. Lazy-loaded and dimensioned (no CLS), but heavy on mobile data |
| P2 | L | Hero uses `min-h-[calc(100vh-9rem)]`; `100vh` on mobile browsers with a collapsing toolbar can overshoot (cosmetic) |
| P3 | L | Header uses `backdrop-blur` with a 90% translucent background on a sticky element (minor paint cost; also leans toward the "glassmorphism" the guidelines say to avoid — header is not a locked section) |

### 4.5 N+1 / hydration / error handling

- **N+1 / DB**: not applicable — no data access at runtime.
- **Hydration bugs**: not applicable — no framework islands. The only SSR/CSR divergence risk is the theme toggle: initial HTML renders "Light"/"L" and `aria-pressed="false"`, then the script corrects it on load. Users with dark preference see a brief label change after paint (the background itself is correct due to the head script).
- **Error handling**: `localStorage` access is try/catch-wrapped in both scripts. No other runtime code paths can fail. The inline head script and bundled script both compute `getTheme()` independently but consistently.
- **Tests / lint / type-check**: none configured; `astro check` needs `@astrojs/check` + `typescript`, neither is in `package.json` (the CLAUDE.md verification step "run `npm run astro check` when available" would likely prompt an install — not verified).
- **CI**: none; the direction file confirms only Vercel's status check is used.

### 4.6 Where tracing was incomplete

- **Rendered output was not inspected**: I read source only. I did not run the dev server/build, so computed CSS (Tailwind v4 class generation), actual contrast ratios, responsive behaviour, and the stale `dist/` contents were not verified. Findings C8, C2, and the `astro check` note are explicitly unverified.
- **Tailwind v4 indirection**: classes are generated by the Vite plugin from arbitrary values like `bg-[var(--color-accent)]`; I did not diff generated CSS against intent.
- **Vercel-side config** (build command, headers, redirects, env vars, domains) lives in the Vercel dashboard, not in the repo — not visible from here.
- **External content**: linked project sites, repos, and documentation URLs were not fetched; their availability/accuracy is unchecked.
- **`PORTFOLIO_DIRECTION.md` / `AGENTS.md` / `CLAUDE.md`** were treated as intent documents; I compared them to code only where noted (C1, M2, M9). I did not audit every approved-copy string character by character, though About/Skills/Projects/Contact copy read consistent with the direction file.

### 4.7 Suggested order for the "final production audit" phase (for discussion — no changes made)

1. Add head metadata: `<link rel="icon">`, `site` + canonical, `og:image`, fix JSON-LD `jobTitle` (C1, C3, C4).
2. Optimize screenshots (P1) via `astro:assets` or pre-compressed WebP/AVIF; requires touching locked Projects markup/data → needs explicit authorization.
3. Resolve accessible-name mismatches (C5) and theme-toggle semantics (C6).
4. Replace `marker === "02"` with an index- or data-driven flag (M1) — locked section, authorization needed.
5. Browser-verify mobile anchor offsets and header tap-target sizes (C8).
6. Hygiene: remove dead CSS/tokens/component, collapse duplicated theme tokens and `!important` blocks, refresh README (M2–M4, M9).
