import type { APIRoute } from 'astro';

// The refund and cancellation terms moved to /refund-policy; keep old links working.
export const GET: APIRoute = () =>
	new Response(null, {
		status: 301,
		headers: { Location: '/refund-policy' }
	});
