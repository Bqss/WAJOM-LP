import type { APIRoute } from 'astro';
import { getPublicApiBaseUrl } from '$lib/env';

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = await request.json();
		const query = (body.query || body.email || body.phone || '').trim();

		if (!query) {
			console.warn(`[API /api/users/check] ⚠️ Empty query string provided.`);
			return Response.json(
				{ is_exist: false, user: null, message: 'Sila masukkan e-mel atau telefon.' },
				{ status: 400 }
			);
		}

		const PUBLIC_API_BASE_URL = getPublicApiBaseUrl();
		// Normalize localhost → 127.0.0.1 to avoid IPv6 resolution issues in server-side fetch
		const customBaseUrl = (PUBLIC_API_BASE_URL && PUBLIC_API_BASE_URL !== 'https://wajom.co' ? PUBLIC_API_BASE_URL : null)?.replace('://localhost', '://127.0.0.1');
		const upstreamEndpoints = [
			...(customBaseUrl ? [`${customBaseUrl}/api/users/check`] : []),
			'https://portal.wajom.co/api/users/check',
			'http://127.0.0.1:3000/api/users/check'
		];

		const uniqueEndpoints = [...new Set(upstreamEndpoints)];

		for (const endpoint of uniqueEndpoints) {
			try {
				const response = await fetch(endpoint, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ query, email: query, phone: query })
				});

				// Too many lookups: say so, rather than "no such account".
				if (response.status === 429) return Response.json(await response.json(), { status: 429 });

				if (response.ok) {
					const resData = await response.json();
					return Response.json(resData);
				} else {
					console.warn(`[API /api/users/check] ⚠️ Upstream ${endpoint} returned status: ${response.status}`);
				}
			} catch (err: any) {
				console.error(`[API /api/users/check] ❌ Connection failed to ${endpoint}: ${err?.message || err}`);
			}
		}

		return Response.json({
			is_exist: false,
			user: null,
			message: 'Akaun tidak dijumpai.'
		});
	} catch (error: any) {
		console.error(`[API /api/users/check] 💥 Exception:`, error);
		return Response.json(
			{ is_exist: false, user: null, message: error?.message || 'Server error' },
			{ status: 500 }
		);
	}
};
