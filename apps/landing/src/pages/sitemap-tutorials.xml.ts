import type { APIRoute } from 'astro';
import { tutorials } from '$lib/data/tutorials';
import { parseDisplayDate, renderUrlSet, SITE_URL } from '$lib/seo';

const guideEntries = tutorials.map((tutorial) => ({
	loc: `${SITE_URL}/tutorials/${tutorial.slug}`,
	lastmod: parseDisplayDate(tutorial.date)
}));
const latest = guideEntries
	.map((entry) => entry.lastmod)
	.filter((date): date is string => Boolean(date))
	.sort()
	.at(-1);

const entries = [{ loc: `${SITE_URL}/tutorials`, lastmod: latest }, ...guideEntries];

export const GET: APIRoute = () =>
	new Response(renderUrlSet(entries), {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
