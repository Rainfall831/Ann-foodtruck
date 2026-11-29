# Ann's Food Truck

Production-ready marketing site for **Ann's** — a premium street-food food truck brand. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Lucide icons.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm start
```

## Replace business content

All placeholder business data lives under `src/data/`:

| File | Contents |
|------|----------|
| `branding.ts` | Name, tagline, nav, SEO, analytics stub |
| `menu.ts` | Categories & menu items |
| `locations.ts` | Stops, geo, directions URLs, events |
| `schedule.ts` | Weekly hours + timezone (`America/New_York`) |
| `catering.ts` | Packages & event types |
| `contact.ts` | Phone, email, order URL, socials |
| `testimonials.ts` | **Sample only** — labeled as placeholder |
| `gallery.ts` / `about.ts` | Imagery & story copy |

Components read through a typed repository layer (`src/repositories/`) so a future Supabase + dashboard can swap in without rewriting UI.

## Mock vs real

- Catering & contact forms: **mock submit only** (client validation + success UI).
- Order Now: placeholder external URL (`contact.orderUrl`).
- Map: visual placeholder until Maps/Mapbox keys exist.
- Analytics: stubbed in `src/lib/analytics.ts` — disabled by default.
- Testimonials: explicitly labeled sample / not verified.

## Stack notes

- Open/closed status is computed client-side from `schedule.ts` + timezone.
- Mobile sticky action bar: Menu · Directions · Order Now.
- SEO: per-page metadata, Open Graph, `sitemap.ts`, `robots.ts`, LocalBusiness JSON-LD.
