// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const postsDir = fileURLToPath(new URL('./src/content/posts', import.meta.url));

// Last modification date comes from post frontmatter only (`updated`, else `date`).
// Pages without a known date get no <lastmod>.
/** @param {string} slug */
function postLastmod(slug) {
	try {
		const source = readFileSync(`${postsDir}/${slug}.md`, 'utf8');
		const frontmatter = /^---[ \t]*\n([\s\S]*?)\n---/.exec(source)?.[1] ?? '';
		const updated = /^updated:\s*["']?(\d{4}-\d{2}-\d{2})["']?\s*$/m.exec(frontmatter)?.[1];
		const published = /^date:\s*["']?(\d{4}-\d{2}-\d{2})["']?\s*$/m.exec(frontmatter)?.[1];
		return updated || published;
	} catch {
		return undefined;
	}
}

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.wajom.co',
	output: 'static',
	trailingSlash: 'ignore',
	build: {
		format: 'directory'
	},
	integrations: [
		sitemap({
			// Only index real pages. Covers, OG images, the 404 page and endpoints are skipped.
			filter: (page) => {
				const path = new URL(page).pathname;
				return (
					!path.startsWith('/covers/') &&
					!path.startsWith('/og/') &&
					path !== '/404' &&
					path !== '/404/'
				);
			},
			// Sitemap URLs use the same form as the page's canonical URL (no trailing slash).
			serialize: (item) => {
				const url = new URL(item.url);
				if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '');
				const next = { ...item, url: url.toString() };
				const postMatch = /^\/post\/([^/]+)$/.exec(url.pathname);
				if (postMatch) {
					const lastmod = postLastmod(postMatch[1]);
					if (lastmod) next.lastmod = lastmod;
				}
				return next;
			}
		})
	]
});
