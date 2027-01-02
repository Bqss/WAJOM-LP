import type { APIRoute } from 'astro';
import { renderUrlSet, SITE_URL } from '$lib/seo';

// Primary, canonical, indexable pages. lastmod is omitted where unknown.
const entries = [
	{ loc: `${SITE_URL}/` },
	{ loc: `${SITE_URL}/about` },
	{ loc: `${SITE_URL}/features` },
	{ loc: `${SITE_URL}/pricing` },
	{ loc: `${SITE_URL}/contact` }
];

export const GET: APIRoute = () =>
	new Response(renderUrlSet(entries), {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
