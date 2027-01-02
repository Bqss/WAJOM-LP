import type { APIRoute } from 'astro';

// The Year End Sales coupons ended on 1 January 2027. Campaign parameters are kept so ad tracking still works.
export const GET: APIRoute = ({ url }) =>
	new Response(null, {
		status: 301,
		headers: { Location: `/pricing${url.search}` }
	});
