# Caribbean Dreamz Jamaican Food

Marketing site for **Caribbean Dreamz** — Jamaican plates and half/full-tray catering. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Lucide icons.

Production: [ann-foodtruck.netlify.app](https://ann-foodtruck.netlify.app)

## Content

Business data lives in `src/data/*` (menu, catering trays, branding, contact). Swap values there without rewriting UI.

Menu and catering prices come from the client flyer at `public/menu/caribbean-dreamz-menu.jpg`.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
```

## Deploy

Netlify + `@netlify/plugin-nextjs`. Set `NEXT_PUBLIC_SITE_URL` when a custom domain goes live.
