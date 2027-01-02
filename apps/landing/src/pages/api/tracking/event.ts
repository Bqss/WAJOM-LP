import { createHash } from 'node:crypto';
import type { APIRoute } from 'astro';

const META_GRAPH_API_VERSION = 'v21.0';

const ALLOWED_EVENTS: Record<string, string> = {
	PageView: 'PageView',
	ViewContent: 'ViewContent',
	AddToCart: 'AddToCart',
	InitiateCheckout: 'InitiateCheckout',
	AddPaymentInfo: 'AddPaymentInfo',
	CTAClick: 'CTAClick',
	Contact: 'Contact'
};

function sha256(val: string): string {
	return createHash('sha256').update(val, 'utf8').digest('hex');
}

function normalizeEmail(email?: unknown): string | null {
	if (typeof email !== 'string') return null;
	const cleaned = email.trim().toLowerCase();
	return cleaned && cleaned.includes('@') ? cleaned : null;
}

function normalizePhone(phone?: unknown): string | null {
	if (!phone) return null;
	let digits = String(phone).replace(/\D+/g, '');
	if (!digits) return null;
	if (digits.startsWith('00')) digits = digits.slice(2);
	else if (digits.startsWith('0')) digits = '60' + digits.slice(1);
	return digits.length >= 7 && digits.length <= 16 ? digits : null;
}

function splitName(name?: unknown): { fn: string | null; ln: string | null } {
	if (typeof name !== 'string') return { fn: null, ln: null };
	const cleaned = name
		.trim()
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
		.replace(/\s+/g, ' ')
		.trim();
	if (!cleaned) return { fn: null, ln: null };
	const parts = cleaned.split(' ').filter(Boolean);
	return parts.length === 1
		? { fn: parts[0], ln: null }
		: { fn: parts[0], ln: parts.slice(1).join(' ') };
}

function synthesizeFbc(urlStr?: string | null): string | null {
	if (!urlStr) return null;
	try {
		const parsed = new URL(urlStr, 'https://wajom.co');
		const fbclid = parsed.searchParams.get('fbclid')?.trim();
		return fbclid ? `fb.1.${Date.now()}.${fbclid}` : null;
	} catch {
		return null;
	}
}

export const POST: APIRoute = async (context) => {
	const { request, cookies } = context;

	let body: any = null;
	try {
		body = await request.json();
	} catch {
		return new Response(JSON.stringify({ ok: false, error: 'invalid_json' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' }
		});
	}

	const rawName = typeof body?.event_name === 'string' ? body.event_name.trim() : '';
	const eventName = ALLOWED_EVENTS[rawName];
	const eventId = typeof body?.event_id === 'string' ? body.event_id.trim() : '';

	if (!eventName || !eventId || eventId.length > 128) {
		return new Response(JSON.stringify({ ok: false, error: 'invalid_event' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' }
		});
	}

	const enabled = process.env.META_CAPI_ENABLED !== 'false';
	const pixelId = process.env.META_PIXEL_ID?.trim();
	const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
	const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();

	if (!enabled || !pixelId || !accessToken) {
		return new Response(null, { status: 204 });
	}

	const eventSourceUrl =
		(typeof body?.event_source_url === 'string' && body.event_source_url.trim()) ||
		request.headers.get('referer') ||
		'https://wajom.co/';

	const fbp =
		(typeof body?.fbp === 'string' && body.fbp.trim()) ||
		cookies.get('_fbp')?.value ||
		undefined;
	const fbc =
		(typeof body?.fbc === 'string' && body.fbc.trim()) ||
		cookies.get('_fbc')?.value ||
		synthesizeFbc(eventSourceUrl) ||
		undefined;

	const clientIp =
		request.headers.get('cf-connecting-ip')?.trim() ||
		request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
		request.headers.get('x-real-ip')?.trim() ||
		(() => {
			try {
				return context.clientAddress;
			} catch {
				return undefined;
			}
		})();

	const clientUserAgent = request.headers.get('user-agent')?.trim() || undefined;

	const u = body?.user_data && typeof body.user_data === 'object' ? body.user_data : {};
	const userData: Record<string, unknown> = {};

	const email = normalizeEmail(u.email || u.em);
	if (email) userData.em = [sha256(email)];
	const phone = normalizePhone(u.phone || u.ph);
	if (phone) userData.ph = [sha256(phone)];
	const { fn, ln } = splitName(u.name);
	if (fn) userData.fn = [sha256(fn)];
	if (ln) userData.ln = [sha256(ln)];
	if (u.external_id) userData.external_id = [sha256(String(u.external_id).trim())];
	if (fbp) userData.fbp = fbp;
	if (fbc) userData.fbc = fbc;
	if (clientIp) userData.client_ip_address = clientIp;
	if (clientUserAgent) userData.client_user_agent = clientUserAgent;

	const item: Record<string, unknown> = {
		event_name: eventName,
		event_time: Math.floor(Date.now() / 1000),
		event_id: eventId,
		event_source_url: eventSourceUrl,
		action_source: 'website',
		user_data: userData
	};

	if (body?.custom_data && typeof body.custom_data === 'object') {
		const cleaned: Record<string, unknown> = {};
		for (const [k, v] of Object.entries(body.custom_data)) {
			if (v !== undefined && v !== null && v !== '') cleaned[k] = v;
		}
		if (Object.keys(cleaned).length > 0) item.custom_data = cleaned;
	}

	const payload: Record<string, unknown> = { data: [item] };
	if (testEventCode) payload.test_event_code = testEventCode;

	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 4000);

	void fetch(
		`https://graph.facebook.com/${META_GRAPH_API_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
		{
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload),
			signal: controller.signal
		}
	)
		.then(async (res) => {
			if (!res.ok) {
				const text = await res.text().catch(() => '');
				console.warn(`[meta-capi] failed (${eventName}/${eventId}):`, res.status, text);
			}
		})
		.catch((err) => {
			console.warn(`[meta-capi] error (${eventName}/${eventId}):`, err?.message || err);
		})
		.finally(() => clearTimeout(timer));

	return new Response(null, { status: 204 });
};
