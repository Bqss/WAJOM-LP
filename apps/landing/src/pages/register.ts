import type { APIRoute } from 'astro';

// The old class form is closed. Campaign parameters are kept so ad tracking still works.
export const GET: APIRoute = ({ url }) =>
	new Response(null, {
		status: 301,
		headers: { Location: `/course${url.search}` }
	});
