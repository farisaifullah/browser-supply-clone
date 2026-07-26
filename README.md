# Browser.supply — clone

A rebuild of [browser.supply](https://browser.supply) in **Next.js 15 (App Router)**, **Tailwind v4**, and **TypeScript (strict)**. Content lives in JSON, the UI is a fully token‑based dark mode, and the motion — inertia scrolling, scroll reveals, auto‑scrolling card previews, a testimonial ticker, a timed modal — is deliberate rather than decorative.

**Live:** [browser-supply-clone-alpha.vercel.app](https://browser-supply-clone-alpha.vercel.app) · **Repo:** [github.com/farisaifullah/browser-supply-clone](https://github.com/farisaifullah/browser-supply-clone)

## Pages

| Route            | Contents                                                                                                             | Entry                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `/`              | Hero · masonry wall · testimonial ticker · template & live‑example sneak‑peeks · how‑it‑works · pricing · trusted‑by | `app/page.tsx`               |
| `/templates`     | 21‑card catalog · 3‑plan pricing · quiz CTA                                                                          | `app/templates/page.tsx`     |
| `/live-examples` | 21 real‑site cards · 3‑step how‑it‑works · trusted‑by                                                                | `app/live-examples/page.tsx` |
| `/support`       | 7‑item FAQ accordion · contact form (posts to the API)                                                               | `app/support/page.tsx`       |
| `/blog`          | 10 articles with bespoke per‑post covers                                                                             | `app/blog/page.tsx`          |
| `*`              | On‑brand 404                                                                                                         | `app/not-found.tsx`          |

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · motion (Framer Motion) · Lenis · Zod

## Structure

```
app/            layout · page · globals.css · not-found
  templates/ live-examples/ support/ blog/     # one page.tsx each
  api/content/[section]/route.ts               # GET  — JSON over HTTP (whitelisted)
  api/contact/route.ts                         # POST — Zod + rate-limit + honeypot
components/
  SmoothScroll.tsx · QuizModal.tsx             # root providers
  layout/  Navbar · Footer
  ui/      icons · Badge · Button · StarRating · Avatar · CoverImage
  sections/  one file per section (14)
lib/          motion.ts (easing + reveals) · covers.ts (theme registry)
data/content/  14 JSON files, one per section
```

Three rules keep it maintainable:

- **One section = one file**, composed in the route's `page.tsx` — reordering or dropping a section is a one‑line change.
- **Server components by default**; `"use client"` only where state, an event, or `motion` needs it.
- **JSON is the single source of truth.** Sections import it typed at build time; the API serves the same data, so SSG and HTTP can't drift.

## Design & motion

- **Color** — pure black base, `#0a0a0a` cards, hairline borders at `rgba(255,255,255,0.08)`, one restrained indigo accent, semantic tokens for success/warn/danger. Every color is a `@theme` variable; no default framework palette is used.
- **Type** — Geist (display, tight tracking, heavy weight) over Inter (body), with strong size/weight contrast between headlines and metadata.
- **Motion** — one easing curve everywhere, `cubic-bezier(0.22, 1, 0.36, 1)`. Reveals use `whileInView` with `viewport={{ once: true, margin: "-100px" }}` and staggered delays; ambient loops (card preview, wall, ticker) run `linear` so they read as alive, not cued.
- **Shape** — generous radii (20–32px); hover states lift + zoom + add an ambient glow rather than swapping a flat color.

## Data & API

Each section file follows one shape — `badge`, `titleLines`, `items[]` — so adding content never touches component logic:

```json
{
  "badge": "Live examples",
  "titleLines": ["Real websites built", "from a template."],
  "items": [{ "person": "Paul Lucyk", "template": "Meraas" }]
}
```

Add a section: drop a JSON file in `data/content/`, build a component in `components/sections/`, mount it in a `page.tsx`, and whitelist it in `app/api/content/[section]/route.ts`.

Two endpoints sit on top of the same data:

- `GET /api/content/[section]` — returns a section's JSON (whitelisted keys, `Cache-Control` set).
- `POST /api/contact` — validates with Zod (length‑capped), rate‑limits per IP, and drops bots via a hidden honeypot field.

## Decisions

- **Rendered CSS previews, not screenshots.** Each card renders a themed, multi‑section landing page in CSS instead of pulling third‑party screenshots — always relevant, always legible, zero network requests. The trade‑off (exact‑pixel fidelity vs. robustness) is chosen deliberately; see Q7.
- **Modal per navigation, no dismiss‑memory.** Mirrors the reference's timed intent modal. Delay lives in `quiz.json` (`modal.delayMs`); a one‑line session guard switches it to once‑per‑session if a calmer UX is wanted.
- **Content API via static imports, not `fs`.** Computed‑path filesystem reads aren't reliably traced into the serverless bundle and 500 in production; static imports are type‑safe and identical everywhere. See Q2.
- **Form security is implemented, not described.** Zod validation, in‑memory per‑IP rate limiting (upgrade path: Redis/Upstash), and a honeypot. See Q6.

## Additional questions

**1. JSON structure for scale & maintainability.** One file per section, consistent schema, typed imports — small, reviewable, safe for non‑engineers to edit, and additive (components read what they need, ignore the rest). The content API is the next abstraction layer: when content outgrows static files, components don't change, only the fetch source does.

**2. Own API — technology & why.** Next.js Route Handlers in the same repo: zero extra infrastructure, serverless and free on Vercel, shared types with the frontend, no cold‑start DB for read‑mostly content. I import JSON statically rather than reading `fs` with dynamic paths, since computed‑path reads aren't bundle‑safe on serverless. For write‑heavy or multi‑tenant content I'd move to Supabase/Postgres or a headless CMS.

**3. Custom domain (e.g. `www.clientwebsite.com`) on Vercel.** Project → Settings → Domains → add the domain. Vercel returns the records to create at the registrar — typically a `CNAME` to `cname.vercel-dns.com` for `www` and `A` records for the apex. Once DNS propagates, SSL is provisioned and renewed automatically; add both apex and `www` and let Vercel handle the redirect.

**4. Admin panel for content.** Fastest: a headless CMS (Sanity/Contentful) modeling the same schema — the frontend swaps its static import for a `fetch`, editors get a hosted UI, roles, and history. Most control: a custom Next admin route backed by Supabase/Postgres behind auth (e.g. NextAuth). Either way the public components stay untouched, since they depend on a stable schema, not a storage detail.

**5. Fast on slow connections.** The biggest win is structural: the heaviest visuals (card previews, collage wall) are rendered in CSS, so there's no image payload to download. On top of that — fonts self‑hosted and preloaded via `next/font`, avatars `loading="lazy"`, client JS scoped per section (server components ship none), Brotli‑compressed edge‑cached assets, and `Cache-Control` on the content API.

**6. Sending form data securely.** The form posts JSON to a server route (the client is never trusted). The route enforces Zod validation with length caps, per‑IP rate limiting, and a honeypot; in production add CSRF protection and read mailer/DB secrets from environment variables, never the client. An optional reCAPTCHA can sit in front. The client only ever sees a success/error state.

**7. Image optimization without losing quality.** Raster images here (avatars, the blurred wall) are small, lazy‑loaded, and fall back to a themed gradient on error so nothing renders blank. For future content imagery the tool is `next/image`: automatic AVIF/WebP, responsive `srcset` via `sizes`, and a blurred LQIP placeholder so layout never jumps. The previews themselves are CSS, so the page's visual weight is near‑zero by design.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000

# verify the API
curl -s http://localhost:3000/api/content/hero
curl -s -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Bruce","lastName":"Wayne","email":"b@wayne.com","template":"Selene","message":"Need help with my site.","website":""}'
```

## Deploy

```bash
git init && git add . && git commit -m "Browser.supply clone — data-driven Next.js rebuild"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Then on Vercel: **Add New → Project → import the repo** (framework auto‑detects as Next.js) → **Deploy**. Every push to `main` redeploys. No environment variables are required for the demo; when wiring a real mailer, add its secret (e.g. `RESEND_API_KEY`) under Settings → Environment Variables.

To verify a deploy: hit `GET /api/content/hero` on the live URL (expect `200` JSON) and run Lighthouse (Mobile) in DevTools — the build targets green Performance / Accessibility / Best Practices, helped by the near‑zero image payload and minimal client JS.
