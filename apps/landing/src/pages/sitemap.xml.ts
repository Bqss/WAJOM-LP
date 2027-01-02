import type { APIRoute } from 'astro';
import { renderSitemapIndex, SITE_URL } from '$lib/seo';

const sitemaps = [
	{ loc: `${SITE_URL}/sitemap-pages.xml` },
	{ loc: `${SITE_URL}/sitemap-courses.xml` },
	{ loc: `${SITE_URL}/sitemap-tutorials.xml` },
	{ loc: `${SITE_URL}/sitemap-legal.xml` }
];

export const GET: APIRoute = () =>
	new Response(renderSitemapIndex(sitemaps), {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
