# @wajom/blog: Blog Wajom

Blog statik (Astro) untuk **Wajom** di `blog.wajom.co`, dalam Bahasa Melayu (Malaysia). Semua artikel tentang Wajom. Reka bentuk ikut `brand/Wajom-Brand-Guideline.pdf`.

## Menjalankan

```bash
cp .env.example .env
pnpm --filter @wajom/blog dev      # http://localhost:4321
pnpm --filter @wajom/blog build    # output statik di dist/
pnpm --filter @wajom/blog preview
pnpm --filter @wajom/blog check
```

Atau dari root repo: `pnpm dev:blog`, `pnpm build:blog`.

## Menulis artikel

Letak fail Markdown di `src/content/posts/<slug>.md`. Cover di `public/covers/wajom/<slug>.webp` (1200x675) dan gambar sosial di `public/og/<slug>.png` (1200x630).

```md
---
title: "Tajuk artikel, bawah kira-kira 60 aksara"
description: "Meta description, 120 hingga 160 aksara"
date: "2027-01-02"
updated: "2027-01-02"
category: "Tutorial" # Automasi WhatsApp | Pemasaran digital | Tutorial | Agent AI | Strategi bisnes
author: "Wajom Team"
cover: "/covers/wajom/<slug>.webp"
coverAlt: "Terangkan apa yang ada dalam gambar"
featured: true
popular: false
---
```

- Artikel terbaru dengan `featured: true` menjadi artikel utama di halaman utama.
- `author: "Wajom Team"` dipaparkan dengan logo Wajom dan menjadi Organization dalam JSON-LD.
- `updated` dan `readTime` pilihan. Tanpa `readTime`, masa bacaan dikira sendiri.
- `popular` belum digunakan dalam UI.
- FAQ: guna tajuk `## Soalan lazim`, dengan setiap soalan sebagai `###`. Bahagian ini menjadi FAQPage dalam JSON-LD.
- Semak setiap fakta tentang Wajom dengan laman utama (`apps/landing`) sebelum terbit. Wajom disambung melalui QR atau pairing code, jadi jangan tulis "API rasmi" atau "dijamin tak kena ban".
- Kategori didaftarkan dalam `src/lib/posts.ts` (`CATEGORIES`).
- Nama fail = URL `/post/<slug>`. Kategori = `/kategori/<slug>`. Arkib = `/posts`.
- Tanpa `public/og/<slug>.png`, gambar sosial menggunakan cover.

Cover direka dalam `scripts/cover-designs.mjs`. `node scripts/covers.mjs <slug>` menjana cover dan gambar sosial untuk satu artikel, `node scripts/covers.mjs og-default` untuk gambar lalai, dan tanpa slug ia menjana semuanya. Ia perlukan Google Chrome dan `cwebp`.

## Struktur

```
src/
  content/posts/*.md     # Artikel
  pages/                 # index, posts, post/[slug], kategori/[slug], rss.xml, llms.txt, llms-full.txt, robots.txt, 404
  components/            # Header, Footer, PostCard, CtaBanner, SearchForm, TableOfContents dan lain-lain
  layouts/BaseLayout.astro
  lib/                   # Pemuat artikel, tetapan laman, JSON-LD, butiran syarikat
  styles/global.css      # Token reka bentuk, prose, responsif
public/
  covers/wajom/*.webp    # Cover artikel
  og/<slug>.png          # Gambar sosial artikel
  og-default.png         # Gambar sosial lalai
  favicon.svg, logo.png
```

## Ciri

- Halaman utama: carian, artikel utama, artikel terbaru dan CTA Wajom.
- `/posts`: semua artikel, dengan carian dan penapis kategori (membaca `?q=` dan `?category=`).
- `/post/[slug]`: artikel, isi kandungan, bar kemajuan bacaan, kongsi di WhatsApp, salin pautan dan artikel berkaitan.
- `/kategori/[slug]`: lima kategori.
- SEO: canonical, Open Graph, JSON-LD (`ms-MY`), sitemap, RSS, `llms.txt`, `llms-full.txt` dan `robots.txt`.

## Environment (`apps/blog/.env`)

- `PUBLIC_SITE_URL`: lalai `https://blog.wajom.co`
- `PUBLIC_LANDING_URL`: lalai `https://wajom.co`
- `PUBLIC_PORTAL_URL`: lalai `https://portal.wajom.co`
