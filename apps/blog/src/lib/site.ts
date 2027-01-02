/**
 * Single source of truth for origins, canonical metadata and outbound links.
 * Origins are read from PUBLIC_* env vars (see .env.example) with production
 * defaults so builds work without any .env file.
 */

const stripTrailingSlash = (value: string): string => value.replace(/\/+$/, '');

const withLeadingSlash = (path: string): string => (path.startsWith('/') ? path : `/${path}`);

export const SITE_URL = stripTrailingSlash(import.meta.env.PUBLIC_SITE_URL || 'https://blog.wajom.co');

export const LANDING_URL = stripTrailingSlash(import.meta.env.PUBLIC_LANDING_URL || 'https://wajom.co');

export const PORTAL_URL = stripTrailingSlash(import.meta.env.PUBLIC_PORTAL_URL || 'https://portal.wajom.co');

export const SITE = {
	name: 'Blog Wajom',
	shortName: 'Wajom',
	tagline: 'panduan WhatsApp untuk jualan dan follow-up',
	description:
		'Panduan praktikal untuk balas chat, follow-up prospek, latih Agent AI dan hantar kempen WhatsApp. Ditulis untuk peniaga dan leader pasukan di Malaysia.',
	locale: 'ms_MY',
	language: 'ms',
	themeColor: '#0C5F48',
	// Social preview image used when a page has no cover of its own.
	defaultImage: '/og-default.png'
} as const;

/** Real Wajom social accounts used in metadata and the footer. */
export const SOCIAL = {
	instagram: 'https://www.instagram.com/wajomco/',
	facebook: 'https://www.facebook.com/wajomco'
} as const;

/** Absolute URL on the blog origin. */
export function blogUrl(path = '/'): string {
	if (/^https?:\/\//i.test(path)) return path;
	return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${withLeadingSlash(path)}`;
}

/** Resolve any path or URL against a base origin. */
export function absoluteUrl(pathOrUrl: string, base: string = SITE_URL): string {
	if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
	return `${stripTrailingSlash(base)}${withLeadingSlash(pathOrUrl)}`;
}

/** Build a URL on the main Wajom site. */
export function landingUrl(path = '/'): string {
	if (/^https?:\/\//i.test(path)) return path;
	return path === '/' ? `${LANDING_URL}/` : `${LANDING_URL}${withLeadingSlash(path)}`;
}

/** Build a URL on the Wajom portal. */
export function portalUrl(path = '/'): string {
	if (/^https?:\/\//i.test(path)) return path;
	return path === '/' ? `${PORTAL_URL}/` : `${PORTAL_URL}${withLeadingSlash(path)}`;
}

/** Outbound destinations used across the header, footer and CTAs. */
export const EXTERNAL = {
	landingHome: landingUrl('/'),
	about: landingUrl('/about'),
	features: landingUrl('/features'),
	pricing: landingUrl('/pricing'),
	course: landingUrl('/course'),
	tutorials: landingUrl('/tutorials'),
	contact: landingUrl('/contact'),
	privacy: landingUrl('/privacy-policy'),
	terms: landingUrl('/term-of-service'),
	refund: landingUrl('/refund-policy'),
	shipping: landingUrl('/shipping-policy'),
	serviceDetail: landingUrl('/detail-of-service'),
	login: portalUrl('/login'),
	register: portalUrl('/register')
} as const;

const MONTHS_MS = [
	'Januari',
	'Februari',
	'Mac',
	'April',
	'Mei',
	'Jun',
	'Julai',
	'Ogos',
	'September',
	'Oktober',
	'November',
	'Disember'
] as const;

/**
 * Format an ISO date ("YYYY-MM-DD") as a Malay long date, e.g. "20 Disember 2026".
 * Done by hand so output never depends on the build machine's ICU data.
 */
export function formatDate(iso: string): string {
	const match = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(iso.trim());
	if (!match) return iso;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const monthName = MONTHS_MS[month - 1];
	if (!monthName) return iso;
	return `${day} ${monthName} ${year}`;
}

/** Convert "YYYY-MM-DD" into an ISO timestamp anchored to Malaysia time (UTC+8). */
export function toIsoTimestamp(date: string): string {
	const match = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(date.trim());
	if (!match) return new Date(date).toISOString();
	const [, y, m, d] = match;
	return new Date(`${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}T09:00:00+08:00`).toISOString();
}

export function readingTimeLabel(minutes: number): string {
	return `${minutes} minit bacaan`;
}
