import type { APIRoute } from 'astro';

// The older shipping page promised a 30-day refund; /shipping-policy is the current one.
export const GET: APIRoute = ({ url }) =>
	new Response(null, {
		status: 301,
		headers: { Location: `/shipping-policy${url.search}` }
	});
