import type { APIRoute } from 'astro';

// The 13 December 2026 class is over. Campaign parameters are kept so ad tracking still works.
export const GET: APIRoute = ({ url }) =>
	new Response(null, {
		status: 301,
		headers: { Location: `/course${url.search}` }
	});
