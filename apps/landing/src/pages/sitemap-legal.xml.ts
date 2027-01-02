import type { APIRoute } from 'astro';
import { LEGAL_LAST_UPDATED, LEGAL_LAST_UPDATED_EN, PRIVACY_LAST_UPDATED } from '$lib/data/company';
import { parseDisplayDate, renderUrlSet, SITE_URL } from '$lib/seo';

const legalDate = parseDisplayDate(LEGAL_LAST_UPDATED);
const entries = [
	{ loc: `${SITE_URL}/privacy-policy`, lastmod: parseDisplayDate(PRIVACY_LAST_UPDATED) },
	{ loc: `${SITE_URL}/term-of-service`, lastmod: legalDate },
	{ loc: `${SITE_URL}/refund-policy`, lastmod: parseDisplayDate(LEGAL_LAST_UPDATED_EN) },
	{ loc: `${SITE_URL}/shipping-policy`, lastmod: legalDate },
	{ loc: `${SITE_URL}/detail-of-service` }
];

export const GET: APIRoute = () =>
	new Response(renderUrlSet(entries), {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
