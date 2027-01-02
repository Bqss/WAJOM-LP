import type { APIRoute } from 'astro';
import { getPublicApiBaseUrl } from '$lib/env';

export const POST: APIRoute = async ({ request }) => {
	try {
		const payload = await request.json();

		if (!payload.full_name || !payload.email || !payload.phone) {
			console.warn(`[API /api/v1/class-register] ⚠️ Missing required fields (full_name, email, or phone).`);
			return Response.json(
				{ success: false, message: 'Sila lengkapkan maklumat wajib (Nama, E-mel & Nombor Telefon).' },
				{ status: 400 }
			);
		}

		const configuredBaseUrl = getPublicApiBaseUrl();
		const baseUrl = (configuredBaseUrl && configuredBaseUrl !== 'https://wajom.co'
			? configuredBaseUrl
			: 'https://portal.wajom.co')
			.replace('://localhost', '://127.0.0.1')
			.replace(/\/$/, '');
		const endpoint = `${baseUrl}/api/v1/class-register`;

		const response = await fetch(endpoint, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});
		const resData = await response.json();

		if (!response.ok) {
			console.warn(`[API /api/v1/class-register] ⚠️ Endpoint returned status ${response.status}`);
		}
		return Response.json(resData, { status: response.status });
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : String(error);
		console.error(`[API /api/v1/class-register] 💥 Server exception:`, message);
		return Response.json(
			{ success: false, message: message || 'Server error' },
			{ status: 502 }
		);
	}
};
