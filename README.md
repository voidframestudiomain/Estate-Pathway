# Prime Estates — Real Estate Website

A complete, standalone Next.js real estate project: property listings with
search/filters, property detail pages with gallery + EMI calculator, agent
profiles, and a validated inquiry API. No external services required to run.

## Run it

```bash
cp .env.example .env.local     # optional — sensible defaults built in
npm install
npm run dev                    # → http://localhost:3000
```

## Pages

| Route | What it does |
|---|---|
| `/` | Hero, search bar, browse-by-city, featured + just-listed grids |
| `/properties` | Full listing grid with filters (buy/rent, type, city, beds, max price, sort, text search) — all URL-driven and shareable |
| `/property/[slug]` | Gallery, key facts, amenities, description, EMI calculator (sale listings), agent card, inquiry form, similar properties, JSON-LD |
| `/agents` · `/agent/[slug]` | Agent directory and profile with their listings |
| `/contact` · `/about` | Static pages with inquiry form |
| `POST /api/inquiries` | Validated + rate-limited; forwards to `INQUIRY_WEBHOOK_URL` (Slack/Zapier/CRM) or logs in dev |

## Where the data lives (and how to swap it)

All listings/agents come from **`src/data/properties.json`** and
**`src/data/agents.json`** — edit those to change the catalog; no code changes.

The frontend only ever talks to **`src/lib/realestate/data.ts`**. To connect a
real backend later (your API, CMS, database), reimplement the functions in that
one file — `getProperties(filters)`, `getPropertyBySlug`, `getAgents`, etc. —
and every page keeps working.

Config (name, URL, currency) is env-driven via `src/lib/realestate/config.ts`.

## Built in

- Security: CSP + full security-header set, HSTS, rate-limited + strictly
  validated inquiry API, no `X-Powered-By`
- SEO: per-page metadata, OpenGraph, JSON-LD RealEstateListing, `robots.txt`,
  dynamic `sitemap.xml`
- Performance: static generation, AVIF/WebP images, 1-year asset caching,
  system fonts, zero heavy dependencies

## Notes

- Listing photos use Unsplash URLs as placeholders — swap in real photos in the
  JSON (any host: add it to `images.remotePatterns` + CSP `img-src` in
  `next.config.ts`)
- Prices are plain numbers; display currency comes from `NEXT_PUBLIC_CURRENCY`
