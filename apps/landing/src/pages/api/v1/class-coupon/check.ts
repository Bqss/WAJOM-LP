import type { APIRoute } from 'astro';
import { getPublicApiBaseUrl } from '$lib/env';

// Same-origin proxy for the checkout coupon check; the portal decides the price.
export const POST: APIRoute = async ({ request }) => {
	try {
		const payload = await request.json();
		const configuredBaseUrl = getPublicApiBaseUrl();
		const baseUrl = (configuredBaseUrl && configuredBaseUrl !== 'https://wajom.co'
			? configuredBaseUrl
			: 'https://portal.wajom.co')
			.replace('://localhost', '://127.0.0.1')
			.replace(/\/$/, '');

		const response = await fetch(`${baseUrl}/api/v1/class-coupon/check`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ code: String(payload?.code || ''), course_slug: payload?.course_slug })
		});
		if (!response.ok) {
			console.warn(`[API /api/v1/class-coupon/check] ⚠️ Portal returned status ${response.status}`);
			return Response.json({ success: false, valid: false }, { status: 502 });
		}
		return Response.json(await response.json());
	} catch (error: any) {
		console.error(`[API /api/v1/class-coupon/check] 💥 ${error?.message || error}`);
		return Response.json({ success: false, valid: false }, { status: 500 });
	}
};
