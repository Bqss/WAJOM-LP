import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/site';

// Search engines and AI/answer-engine crawlers are welcome to read the blog.
const CRAWLERS = [
	'Googlebot',
	'Bingbot',
	'DuckDuckBot',
	'Applebot',
	'GPTBot',
	'OAI-SearchBot',
	'ChatGPT-User',
	'PerplexityBot',
	'ClaudeBot',
	'Claude-SearchBot',
	'Google-Extended',
	'CCBot'
];

export const GET: APIRoute = () => {
	const groups = [
		['*', ...CRAWLERS].map((agent) => `User-agent: ${agent}\nAllow: /`).join('\n\n'),
		`Sitemap: ${SITE_URL}/sitemap-index.xml`
	].join('\n\n');

	const body = `${groups}\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
