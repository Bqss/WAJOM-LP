import type { APIRoute } from 'astro';
import { getPublicApiBaseUrl } from '$lib/env';

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = await request.json();
		const query = (body.q || body.query || body.email || body.phone || '').trim();

		if (!query) {
			console.warn(`[API /api/v1/users/search] ⚠️ Empty query string provided.`);
			return Response.json(
				{ success: false, message: 'Sila masukkan kata kunci carian.' },
				{ status: 400 }
			);
		}

		// Prioritize PUBLIC_API_BASE_URL, fall back to portal
		// Normalize localhost → 127.0.0.1 to avoid IPv6 resolution issues in server-side fetch
		const PUBLIC_API_BASE_URL = getPublicApiBaseUrl();
		const customBaseUrl = (PUBLIC_API_BASE_URL && PUBLIC_API_BASE_URL !== 'https://wajom.co' ? PUBLIC_API_BASE_URL : null)?.replace('://localhost', '://127.0.0.1');
		const portalBaseUrl = 'https://portal.wajom.co';

		const upstreamEndpoints = [
			...(customBaseUrl ? [`${customBaseUrl}/api/v1/users/search`, `${customBaseUrl}/api/users/check`] : []),
			`${portalBaseUrl}/api/users/check`,
			`${portalBaseUrl}/api/v1/users/search`
		];

		const uniqueEndpoints = [...new Set(upstreamEndpoints)];

		for (const endpoint of uniqueEndpoints) {
			try {
				const response = await fetch(endpoint, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ q: query, query, email: query, phone: query })
				});

				// Too many lookups: say so, rather than "no such account".
				if (response.status === 429) return Response.json(await response.json(), { status: 429 });

				if (response.ok) {
					const resData = await response.json();

					// Case 1: Standard v1 search response with user list
					if (resData.success && Array.isArray(resData.data)) {
						return Response.json(resData);
					}

					// Case 2: users/check response format ({ is_exist: true/false, user: {...} })
					if (typeof resData.is_exist === 'boolean') {
						if (resData.is_exist && resData.user) {
							return Response.json({
								success: true,
								data: [resData.user]
							});
						} else {
							return Response.json({
								success: true,
								data: [],
								message: 'Akaun Wajom tidak dijumpai'
							});
						}
					}
				}
			} catch (err: any) {
				console.error(`[API /api/v1/users/search] ❌ Failed connecting to ${endpoint}: ${err?.message || err}`);
			}
		}

		return Response.json({
			success: true,
			data: [],
			message: 'Tiada akaun ditemui'
		});
	} catch (error: any) {
		console.error(`[API /api/v1/users/search] 💥 Server error:`, error);
		return Response.json(
			{ success: false, message: error?.message || 'Server error' },
			{ status: 500 }
		);
	}
};
