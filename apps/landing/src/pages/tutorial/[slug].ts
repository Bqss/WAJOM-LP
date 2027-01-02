import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ params }) =>
	new Response(null, {
		status: 308,
		headers: { Location: `/tutorials/${encodeURIComponent(params.slug ?? '')}` }
	});
