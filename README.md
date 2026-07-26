# Browser.supply — a faithful, fully data-driven rebuild

A pixel-faithful, motion-rich clone of [browser.supply](https://browser.supply), rebuilt from the ground up in **Next.js 15 (App Router)** + **Tailwind v4** + **TypeScript (strict)**. Every screen is driven by local JSON, every surface is dark and token-based (no default framework colors), and every motion is intentional — smooth inertia scrolling, scroll-revealed grids, an auto-scrolling product preview inside each card, a vertical testimonial ticker, and a timed intent modal.

This is not a screenshot-stitch. It is a modular, reusable, production-minded codebase that mirrors the reference's layout, typography, spacing, and animation behavior — and goes further on the engineering side with a small content API and a hardened contact form.

**Status:** 5 routes live · mobile navigation · content API · secure form · deployed-ready.

> **Live site:** _[paste your Vercel URL after deploy]_
> **Repository:** _[paste your GitHub URL after push]_

---

## What makes this build

- **Data-driven end to end.** 14 content files in `data/content/` feed every section through typed imports. Change a headline, a price, or a testimonial in JSON — the UI follows. No content is hardcoded in components.
- **Ambient, living surfaces.** Lenis inertia scrolling site-wide; `whileInView` staggered reveals; an infinite auto-scroll *inside* each template card (the card shows a real, multi-section landing page that scrolls itself); a seamless vertical testimonial ticker that holds, then glides; a blurred photo-collage wall behind the quote band.
- **Rendered previews, not stock photos.** Each card renders a bespoke, theme-colored landing page (nav → hero → dashboard → features → stats → testimonial → CTA → footer) as crisp CSS. Rationale in *Decisions* below.
- **Route-aware navigation + a real mobile experience.** The navbar resolves to real routes, highlights the active page, and on mobile opens a full-screen blurred menu (portaled to `body` so the backdrop-blur covers the viewport correctly).
- **A small API + a hardened form.** `GET /api/content/[section]` exposes the same JSON over HTTP; `POST /api/contact` validates with Zod, rate-limits per IP, and traps bots with a honeypot.

---

## Pages

| Route | What's on it | Entry |
|---|---|---|
| `/` | Hero · masonry wall · floating testimonial ticker · template sneak-peek · live-examples sneak-peek · how-it-works · pricing · trusted-by grid | `app/page.tsx` |
| `/templates` | 21-card catalog (borderless, ambient hover glow) · 3-plan pricing · quiz CTA | `app/templates/page.tsx` |
| `/live-examples` | 21 real-site cards (auto-scroll preview) · 3-step how-it-works · trusted-by grid | `app/live-examples/page.tsx` |
| `/support` | 7-item single-open FAQ accordion · flat contact form (posts to the API) | `app/support/page.tsx` |
| `/blog` | 10 articles with bespoke per-post covers (VS / editor-glow / collage / tilted / label) | `app/blog/page.tsx` |
| `*` | On-brand 404 fallback | `app/not-found.tsx` |

---

## Challenge requirements → where they live

| Requirement / criterion | Evidence in the codebase |
|---|---|
| Next.js framework | Next 15 App Router — `app/**`, server components by default |
| Layout / design / animation similarity | `app/globals.css` (token system), `lib/motion.ts` (expo easing), `components/SmoothScroll.tsx` (Lenis), `components/ui/CoverImage.tsx` (auto-scroll), `components/sections/FeaturedTestimonial.tsx` (ticker + blurred wall) |
| Responsive, desktop + mobile | Responsive grids (`sm/lg/xl`) in every section; mobile menu in `components/layout/Navbar.tsx` (portaled, blurred, scroll-locked) |
| Data from JSON / API (plus) | `data/content/*.json` (14 files) + `app/api/content/[section]/route.ts` + `app/api/contact/route.ts` |
| Push to GitHub / deploy to Vercel | See *Deploy* below |
| UI/UX similarity | Custom dark tokens (zero default palette colors), Geist display + Inter body via `next/font`, large radii, layered hover states |
| Code quality / structure | 1 section = 1 file; UI primitives in `components/ui`; helpers in `lib`; `"use client"` only where state/motion needs it |
| Data handling | Typed JSON imports; mapping layer in `lib/covers.ts`; HTTP mirror via the content API |
| Performance | CSS-rendered previews = **no image payload** for the heaviest visuals; self-hosted fonts; lazy avatars; minimal per-section client JS; Brotli via Vercel |

---

## Architecture

```
app/
  layout.tsx            # fonts, global providers (SmoothScroll, Navbar, Footer, QuizModal)
  page.tsx              # home composition
  globals.css           # @theme tokens, base styles, Lenis CSS
  not-found.tsx         # on-brand 404
  templates/  live-examples/  support/  blog/   # one page.tsx each
  api/
    content/[section]/route.ts   # GET — JSON over HTTP (whitelisted, Vercel-safe)
    contact/route.ts             # POST — Zod + rate-limit + honeypot
components/
  SmoothScroll.tsx               # Lenis inertia scroll (mounted once at root)
  QuizModal.tsx                  # timed intent modal (per navigation)
  layout/   Navbar.tsx · Footer.tsx
  ui/       icons · Badge · Button · StarRating · Avatar · CoverImage
  sections/ Hero · TemplateShowcase · FeaturedTestimonial · PremiumTemplates ·
            TrustedCustomers · TemplatesCatalog · Pricing · QuizCta ·
            LiveExamples · LiveExamplesPeek · HowItWorks · SupportFaq ·
            ContactForm · BlogList
lib/        motion.ts (easing + reveal variants) · covers.ts (theme registry)
data/content/  14 JSON files (one per section)
```

**Principles**

- **One section = one file**, composed in the route's `page.tsx`. Reordering or removing a section on any page is a one-line change with zero blast radius.
- **Server components by default.** A component opts into `"use client"` only when it needs state, an event, or `motion`.
- **JSON is the single source of truth.** Sections import their typed JSON directly at build time (fastest path, fully static). The API reads the *same* data, so HTTP and SSG can never drift.
- **No default framework colors.** Every color is a CSS variable in `@theme` (`--color-base`, `--color-line`, `--color-accent`, …). This is what keeps the dark mode cohesive instead of "AI-default".

---

## Data contract

Each section file follows a consistent, predictable shape — typically `badge`, `titleLines`, and an `items` array — so adding content never requires touching component logic.

```json
{
  "badge": "Live examples",
  "titleLines": ["Real websites built", "from a template."],
  "items": [{ "person": "Paul Lucyk", "template": "Meraas" }]
}
```

**Adding a new section:** drop a file in `data/content/`, build a component in `components/sections/` that imports it, and mount it in a `page.tsx`. The content API picks it up automatically once you add the import + key to the whitelist in `app/api/content/[section]/route.ts`.

---

## Design system

- **Type pairing:** `Geist` (display — tight tracking, heavy weight) over `Inter` (body). Strong size/weight contrast between headlines and metadata.
- **Color:** pure black base (`#000`), `#0a0a0a` cards, hairline borders at `rgba(255,255,255,0.08)`, a single restrained indigo accent for badges, semantic tokens for success / warn / danger.
- **Motion language:** one easing curve everywhere — `cubic-bezier(0.22, 1, 0.36, 1)`. Scroll reveals use `whileInView` with `viewport={{ once: true, margin: "-100px" }}` and staggered delays. Ambient loops (card preview, wall, ticker) run on `linear` so they read as "alive" rather than "animated on cue".
- **Shape:** generous radii (`20–32px`), hover states that *respond* (lift + zoom + ambient glow) instead of flat color swaps.

---

## Notable engineering decisions

- **Rendered previews instead of template screenshots.** The reference shows each template's own design inside the card. Pulling live screenshots of third-party sites is fragile (silent failures, watermarks, gibberish text from AI generation). Rendering a themed landing page in CSS guarantees the preview is always relevant, always crisp, always legible, and costs **zero network requests** — which also happens to be the best possible performance outcome. The trade-off is fidelity-of-exact-pixels vs. robustness; we chose robustness deliberately.
- **Modal appears per navigation, no dismiss-memory.** This mirrors the reference's timed intent modal exactly. It is configurable via `data/content/quiz.json` (`modal.delayMs`). For a calmer production UX, a one-line session guard can switch it to "once per session" — the structure supports both without refactor.
- **Content API uses static imports, not dynamic `fs`.** Dynamic filesystem reads with computed paths are not reliably traced into the Vercel serverless bundle and 500 in production. Importing the JSON statically is type-safe, tree-shaken, and works identically everywhere — while still exposing a genuine HTTP endpoint for a future CMS/admin consumer.
- **Form security is implemented, not theorized.** `POST /api/contact` runs Zod validation, an in-memory per-IP rate limit (upgrade path: Redis/Upstash), and a hidden honeypot field that silently drops bots. Secrets would live in env vars when wiring a real mailer.

---

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Verify the API (PowerShell — note `curl.exe`, since bare `curl` is aliased to `Invoke-WebRequest`):

```powershell
curl.exe http://localhost:3000/api/content/hero

$body = @{ firstName="Bruce"; lastName="Wayne"; email="b@wayne.com"; template="Selene"; message="Need help with my site."; website="" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/contact" -Method POST -ContentType "application/json" -Body $body
```

---

## Additional questions

**1. Structuring JSON for scalability & maintainability.**
One file per section with a consistent schema (`badge` / `titleLines` / `items[]`), consumed through typed imports. This keeps each file small and reviewable, lets non-engineers edit copy safely, and means a new field is additive — components read what they need and ignore the rest. The content API sits on top as the next abstraction layer: when content outgrows static files, the *components don't change*, only the fetch source does.

**2. Building my own API — technology & why.**
**Next.js Route Handlers**, living in the same repo. Reasons: zero extra infrastructure, serverless and free on Vercel, shares types with the frontend, and no cold-start database for what is fundamentally read-mostly content. I deliberately avoided `fs` with dynamic paths (not bundle-safe on serverless) and avoided an external DB (overkill here). For write-heavy or multi-tenant content I'd reach for **Supabase/Postgres** or a headless CMS instead.

**3. Pointing a custom domain (e.g. `www.clientwebsite.com`) at Vercel.**
In the Vercel project: *Settings → Domains → add* the domain. Vercel returns the DNS records to create at your registrar — typically a `CNAME` to `cname.vercel-dns.com` for the `www` subdomain and `A` records for the apex. Once DNS propagates, Vercel auto-provisions and renews the SSL certificate. Add both apex and `www` and let Vercel handle the redirect between them.

**4. Admin panel to manage content.**
Two viable paths. **Fastest:** a headless CMS like **Sanity** or **Contentful** — model the same schema we already have, and the frontend swaps its static import for a `fetch` (or a generated client); editors get a hosted UI, roles, and history for free. **Most control:** a custom Next admin route backed by **Supabase/Postgres**, protected by auth (e.g. NextAuth), editing the same content shape. Either way the public components stay untouched because they already depend on a stable schema, not on a storage detail.

**5. Fast loading on slow connections.**
The single biggest win here is structural: the heaviest visuals (card previews, the collage wall) are **rendered in CSS, so there is no image payload to download at all**. On top of that: fonts are self-hosted and preloaded via `next/font` (no third-party font round-trips), avatars are `loading="lazy"`, client JS is scoped per-section (server components ship no JS), and Vercel serves Brotli-compressed, edge-cached assets with immutable static chunks. The content API also sets `Cache-Control` so repeated reads are served from cache.

**6. Sending form data to the backend securely.**
The form posts JSON to a server route (never trust the client). The route enforces: schema validation (Zod, with length caps to block payload abuse), per-IP rate limiting, a honeypot field to discard bots, and (in production) CSRF protection plus secrets read from environment variables — never from the client. The mailer/DB credentials stay server-side; an optional challenge like reCAPTCHA can sit in front for extra assurance. The client only ever sees a success/error state.

**7. Optimizing images without losing quality.**
Where we do use raster images (avatars, and the blurred photo wall), they are small, lazy-loaded, and degrade gracefully to a themed gradient on error so nothing ever renders blank. For any future content imagery the right tool is `next/image`: automatic **AVIF/WebP**, responsive `srcset` via `sizes`, and a blurred placeholder (LQIP) so layout never jumps. But the deliberate choice to render previews as vectors/CSS means the page's visual weight is near-zero by design — the best-optimized image is the one you never had to ship.

---

## Performance notes

Target before submitting: run **Lighthouse** (Chrome DevTools → Lighthouse → Mobile) on the deployed URL and confirm Performance / Accessibility / Best Practices are green. The build is designed to score high because it ships almost no image weight and minimal client JS. If anything regresses, the usual suspects are third-party fonts (we self-host, so safe) and un-lazy images (we lazy-load, so safe).

---

## Deploy

```bash
# 1. commit & push to GitHub
git init
git add .
git commit -m "Browser.supply clone — data-driven Next.js rebuild"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main

# 2. deploy on Vercel (dashboard): import the GitHub repo → framework auto-detected as Next.js → Deploy.
#    Every push to main redeploys automatically.
```

No environment variables are required for the demo (the content API is static-backed and the contact route acknowledges submissions). When you wire a real mailer, add its secret (e.g. `RESEND_API_KEY`) in *Vercel → Settings → Environment Variables*.

See the conversation handoff for the full step-by-step deploy + custom-domain + verification checklist.

---

## Built with

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · motion (Framer Motion) · Lenis · Zod