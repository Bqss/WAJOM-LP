# Wajom Monorepo

Monorepo untuk aplikasi web Wajom (pnpm workspace + Astro).

## Struktur

```
apps/
  landing/   Landing page Wajom (wajom.co) — Astro SSR + Svelte islands
  blog/      Blog Wajom (blog.wajom.co), Astro static, artikel tentang Wajom (Bahasa Melayu)
```

## Prasyarat

- Node.js 22+ (server saat ini v22.23.2 sudah cukup)
- pnpm >= 10 (`corepack enable` atau install pnpm 10)

## Menjalankan

```bash
pnpm install

# Jalankan kedua-dua app serentak
pnpm dev

# Atau satu app sahaja
pnpm dev:landing   # http://localhost:3001
pnpm dev:blog      # http://localhost:4321
```

## Build

```bash
pnpm build            # build semua app
pnpm build:landing    # build landing -> apps/landing/dist
pnpm build:blog       # build blog -> apps/blog/dist
pnpm check            # astro check untuk semua app
```

## Environment

Salin fail contoh dan isi nilai yang perlu:

```bash
cp apps/landing/.env.example apps/landing/.env
cp apps/blog/.env.example apps/blog/.env
```

- **Landing** (`apps/landing/.env`): `PUBLIC_API_BASE_URL`, `PORT`, `HOST`, `ORIGIN`, `GTM_ID`, `META_PIXEL_ID`, `META_CAPI_ENABLED`, `META_CAPI_ACCESS_TOKEN`, `META_CAPI_TEST_EVENT_CODE`.
- **Blog** (`apps/blog/.env`): `PUBLIC_SITE_URL` (`https://blog.wajom.co`), `PUBLIC_LANDING_URL` (`https://wajom.co`), `PUBLIC_PORTAL_URL` (`https://portal.wajom.co`).

## Deploy (Production)

- **Landing** ialah Node SSR server (Astro `@astrojs/node` standalone). Entrypoint: `apps/landing/dist/server/entry.mjs`, port default `3001`.
- **Blog** ialah static site. Output: `apps/blog/dist` — serve melalui Caddy/static host pada `blog.wajom.co`.
- Panduan lengkap deploy VPS: [deploy.md](deploy.md). Workflow VPS: `.github/workflows/deploy.yml`.

## Dokumentasi app

- [apps/landing/README.md](apps/landing/README.md)
- [apps/blog/README.md](apps/blog/README.md)
