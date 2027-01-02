import type { APIRoute } from 'astro';
import { renderUrlSet, SITE_URL } from '$lib/seo';

const entries = [{ loc: `${SITE_URL}/course` }];

export const GET: APIRoute = () =>
	new Response(renderUrlSet(entries), {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
