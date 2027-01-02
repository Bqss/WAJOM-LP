import type { APIRoute } from 'astro';

const SEARCH_AND_AI_BOTS = [
	// Search engines
	'Googlebot',
	'Bingbot',
	'DuckDuckBot',
	'Applebot',
	'Twitterbot',
	'LinkedInBot',
	// OpenAI
	'GPTBot',
	'OAI-SearchBot',
	'ChatGPT-User',
	// Anthropic
	'ClaudeBot',
	'Claude-SearchBot',
	'Claude-User',
	'anthropic-ai',
	// Perplexity
	'PerplexityBot',
	'Perplexity-User',
	// Google AI
	'Google-Extended',
	// Apple AI
	'Applebot-Extended',
	// Amazon
	'Amazonbot',
	// Meta
	'meta-externalagent',
	'FacebookBot',
	// Common Crawl and other AI crawlers
	'CCBot',
	'cohere-ai',
	'MistralAI-User',
	'YouBot'
];

// A bot-specific group ignores the * group, so the Disallow lines are repeated
// with the same rules in every group.
const disallow = ['Disallow: /checkout', 'Disallow: /api'];

const lines = [
	'# Wajom - https://wajom.co',
	'# Search engines and AI answer engines may crawl the public site.',
	'# Checkout and API routes stay out of search and AI indexes.',
	'',
	'User-agent: *',
	'Allow: /',
	...disallow,
	'',
	...SEARCH_AND_AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', ...disallow, '']),
	'Sitemap: https://wajom.co/sitemap.xml',
	''
];

export const GET: APIRoute = () =>
	new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
