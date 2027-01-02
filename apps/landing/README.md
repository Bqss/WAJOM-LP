# @wajom/landing

Landing page utama Wajom (`wajom.co`) — Astro SSR (`output: 'server'`) dengan `@astrojs/node` (standalone) dan interactive islands daripada Svelte 5.

## Menjalankan

```bash
cp .env.example .env
pnpm --filter @wajom/landing dev      # http://localhost:3001
pnpm --filter @wajom/landing build
pnpm --filter @wajom/landing start    # node ./dist/server/entry.mjs
pnpm --filter @wajom/landing check
```

Guna daripada root repo: `pnpm dev:landing`, `pnpm build:landing`.

## Struktur

```
src/
  pages/              # Route Astro (SSR), API endpoints & redirects
    api/              # /api/tracking/event, /api/users/check, /api/v1/*
    checkout/         # /checkout, /checkout/result, /success, /failed
    tutorials/        # /tutorials, /tutorials/[slug]
    tutorial/         # redirect 308 -> /tutorials (dan /tutorial/[slug])
  layouts/Layout.astro
  components/
    SEO.astro         # meta tags, Open Graph, Twitter, JSON-LD
    pages/*.svelte    # Kandungan setiap halaman (Svelte islands, client:load)
  lib/
    components/       # Header, Footer, HeroShowcase, WebGlBackground, dll.
    data/             # Kandungan landing, course, tutorial markdown (ms/en)
    i18n.svelte.ts    # Locale MS/EN, sync antara islands via CustomEvent
    tracking.ts       # GTM dataLayer + Meta CAPI relay
    env.ts            # PUBLIC_API_BASE_URL helper
    seo.ts            # Default SEO + JSON-LD
  styles/layout.css   # Tailwind v4 + design tokens Wajom
public/               # Gambar, robots.txt, sitemap, llms.txt
```

## Nota

- Semua halaman menggunakan `Layout.astro` yang menetapkan SEO/meta dan merender `Header`, `Footer`, `WebGlBackground` dan `FloatingWhatsApp` sebagai Svelte islands (`client:load`).
- Pertukaran bahasa (MS/EN) diselaraskan antara islands melalui event `wajom:locale`; setiap island memanggil `initializeLocale()` semasa mount.
- `PUBLIC_API_BASE_URL` di-inline semasa build (`import.meta.env.PUBLIC_API_BASE_URL`) dengan fallback `process.env.PUBLIC_API_BASE_URL` di server.
- Env tracking (`META_CAPI_*`) dibaca pada runtime daripada `process.env` (pastikan tersedia dalam environment PM2/systemd).
- API upstream fallback: `https://portal.wajom.co` (dan `http://127.0.0.1:3000` untuk dev).
- Redirect lama: `/tutorial` → `/tutorials`, `/tutorial/[slug]` → `/tutorials/[slug]`, `/cancelation-policy` → `/refund-policy`.
