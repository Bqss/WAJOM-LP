declare global {
	interface Window {
		dataLayer: Array<Record<string, unknown>>;
		__WAJOM_PIXEL_ID__?: string;
	}
}

const DEFAULT_CURRENCY = 'MYR';
let lastTrackedHref: string | null = null;
let clickListenerInstalled = false;

function generateEventId(prefix = 'evt'): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return `${prefix}_${crypto.randomUUID()}`;
	}
	return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function getCookie(name: string): string | null {
	if (typeof document === 'undefined') return null;
	const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
	return match ? decodeURIComponent(match[1]) : null;
}

function setCrossSubdomainCookie(name: string, value: string, maxAgeSeconds: number): void {
	if (typeof document === 'undefined' || typeof window === 'undefined') return;
	const host = window.location.hostname;
	const domainAttr = host === 'wajom.co' || host.endsWith('.wajom.co') ? '; domain=.wajom.co' : '';
	const secureAttr = window.location.protocol === 'https:' ? '; Secure' : '';
	document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax${domainAttr}${secureAttr}`;
}

/**
 * Capture ?fbclid=... into first-party _fbc cookie shared across wajom.co & portal.wajom.co.
 */
export function syncFbcCookieFromUrl(): string | null {
	if (typeof window === 'undefined') return null;
	try {
		const params = new URLSearchParams(window.location.search);
		const fbclid = params.get('fbclid')?.trim();
		if (fbclid) {
			const existing = getCookie('_fbc');
			if (!existing || !existing.endsWith(`.${fbclid}`)) {
				const fbc = `fb.1.${Date.now()}.${fbclid}`;
				setCrossSubdomainCookie('_fbc', fbc, 60 * 60 * 24 * 90);
				return fbc;
			}
			return existing;
		}
	} catch {
		// ignore
	}
	return getCookie('_fbc');
}

function pushDataLayer(payload: Record<string, unknown>): void {
	if (typeof window === 'undefined') return;
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push(payload);
}

function relayToServerCapi(
	eventName: string,
	eventId: string,
	customData?: Record<string, unknown>,
	userData?: Record<string, unknown>
): void {
	if (typeof window === 'undefined' || typeof fetch !== 'function') return;
	const fbc = syncFbcCookieFromUrl();
	const fbp = getCookie('_fbp');
	try {
		void fetch('/api/tracking/event', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				event_name: eventName,
				event_id: eventId,
				fbp: fbp || undefined,
				fbc: fbc || undefined,
				event_source_url: window.location.href,
				custom_data: customData,
				user_data: userData
			}),
			keepalive: true,
			credentials: 'same-origin'
		}).catch(() => {});
	} catch {
		// non-fatal
	}
}

export function trackPageView(force = false): void {
	if (typeof window === 'undefined') return;
	const href = window.location.href;
	if (!force && lastTrackedHref === href) return;
	lastTrackedHref = href;

	syncFbcCookieFromUrl();
	const eventId = generateEventId('pv');

	pushDataLayer({
		event: 'virtual_pageview',
		event_id: eventId,
		page_path: window.location.pathname + window.location.search,
		page_location: href,
		page_title: document.title || 'Wajom'
	});

	relayToServerCapi('PageView', eventId);
}

export function trackViewContent(opts: {
	contentCategory: string;
	contentName: string;
	contentIds?: string[];
	value?: number;
}): void {
	const eventId = generateEventId('vc');
	const ids = opts.contentIds || [opts.contentCategory];

	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: 'view_content',
		event_id: eventId,
		currency: DEFAULT_CURRENCY,
		content_type: 'product',
		content_category: opts.contentCategory,
		content_name: opts.contentName,
		content_ids: ids,
		ecommerce: {
			currency: DEFAULT_CURRENCY,
			item_list_name: opts.contentCategory,
			items: [
				{
					item_id: ids[0] || opts.contentCategory,
					item_name: opts.contentName,
					item_category: opts.contentCategory,
					price: opts.value ?? 0
				}
			]
		}
	});

	relayToServerCapi('ViewContent', eventId, {
		currency: DEFAULT_CURRENCY,
		content_type: 'product',
		content_category: opts.contentCategory,
		content_name: opts.contentName,
		content_ids: ids,
		...(opts.value !== undefined ? { value: opts.value } : {})
	});
}

export function trackCtaClick(opts: { ctaName: string; ctaLocation?: string }): void {
	if (!opts.ctaName) return;
	const eventId = generateEventId('cta');
	const pagePath = typeof window !== 'undefined' ? window.location.pathname : '';

	pushDataLayer({
		event: 'cta_click',
		event_id: eventId,
		cta_name: opts.ctaName,
		cta_location: opts.ctaLocation || pagePath,
		page_path: pagePath
	});

	relayToServerCapi('CTAClick', eventId, {
		cta_name: opts.ctaName,
		cta_location: opts.ctaLocation || pagePath,
		page_path: pagePath
	});
}

export function trackContact(contactType = 'whatsapp_landing'): void {
	const eventId = generateEventId('cnt');

	pushDataLayer({
		event: 'contact',
		event_id: eventId,
		contact_type: contactType
	});

	relayToServerCapi('Contact', eventId, { contact_type: contactType });
}

export function trackInitiateCheckout(opts: {
	orderId?: string;
	itemId: string;
	itemName: string;
	value: number;
	userData?: { email?: string; phone?: string; name?: string };
}): void {
	const eventId = opts.orderId ? `ic_${opts.orderId}` : generateEventId('ic');

	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: 'initiate_checkout',
		event_id: eventId,
		transaction_id: opts.orderId || '',
		order_type: 'course',
		value: opts.value,
		currency: DEFAULT_CURRENCY,
		content_type: 'product',
		content_ids: [opts.itemId],
		content_name: opts.itemName,
		ecommerce: {
			currency: DEFAULT_CURRENCY,
			value: opts.value,
			items: [
				{
					item_id: opts.itemId,
					item_name: opts.itemName,
					item_category: 'course',
					price: opts.value,
					quantity: 1
				}
			]
		}
	});

	relayToServerCapi(
		'InitiateCheckout',
		eventId,
		{
			value: opts.value,
			currency: DEFAULT_CURRENCY,
			content_type: 'product',
			content_ids: [opts.itemId],
			content_name: opts.itemName,
			num_items: 1,
			...(opts.orderId ? { order_id: opts.orderId } : {})
		},
		opts.userData
	);
}

export function trackAddPaymentInfo(opts: {
	orderId?: string;
	itemId: string;
	itemName: string;
	value: number;
	paymentMethod?: string;
	userData?: { email?: string; phone?: string; name?: string };
}): void {
	const eventId = opts.orderId ? `api_${opts.orderId}` : generateEventId('api');

	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: 'add_payment_info',
		event_id: eventId,
		transaction_id: opts.orderId || '',
		payment_method: opts.paymentMethod || 'chip',
		order_type: 'course',
		value: opts.value,
		currency: DEFAULT_CURRENCY,
		content_type: 'product',
		content_ids: [opts.itemId],
		content_name: opts.itemName,
		ecommerce: {
			currency: DEFAULT_CURRENCY,
			value: opts.value,
			payment_type: opts.paymentMethod || 'chip',
			items: [
				{
					item_id: opts.itemId,
					item_name: opts.itemName,
					item_category: 'course',
					price: opts.value,
					quantity: 1
				}
			]
		}
	});

	relayToServerCapi(
		'AddPaymentInfo',
		eventId,
		{
			value: opts.value,
			currency: DEFAULT_CURRENCY,
			content_type: 'product',
			content_ids: [opts.itemId],
			content_name: opts.itemName,
			payment_method: opts.paymentMethod || 'chip',
			...(opts.orderId ? { order_id: opts.orderId } : {})
		},
		opts.userData
	);
}

export function trackPurchase(opts: {
	orderId: string;
	itemId: string;
	itemName: string;
	value: number;
}): void {
	if (!opts.orderId || typeof window === 'undefined') return;
	const key = `wajom_lp_tracked_purchase_${opts.orderId}`;
	try {
		if (window.sessionStorage.getItem(key)) return;
		window.sessionStorage.setItem(key, '1');
	} catch {
		// ignore
	}

	const eventId = `pur_${opts.orderId}`;
	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: 'purchase',
		event_id: eventId,
		transaction_id: opts.orderId,
		order_type: 'course',
		value: opts.value,
		currency: DEFAULT_CURRENCY,
		content_type: 'product',
		content_ids: [opts.itemId],
		content_name: opts.itemName,
		ecommerce: {
			transaction_id: opts.orderId,
			currency: DEFAULT_CURRENCY,
			value: opts.value,
			items: [
				{
					item_id: opts.itemId,
					item_name: opts.itemName,
					item_category: 'course',
					price: opts.value,
					quantity: 1
				}
			]
		}
	});
}

/**
 * Forward active UTM & fbclid params to outbound portal.wajom.co links
 * so attribution persists even across tabs or strict cookie settings.
 */
function decoratePortalHref(anchor: HTMLAnchorElement): void {
	if (typeof window === 'undefined') return;
	const currentParams = new URLSearchParams(window.location.search);
	const keysToForward = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
	const hasAny = keysToForward.some((k) => currentParams.has(k));
	if (!hasAny) return;

	try {
		const target = new URL(anchor.href);
		if (!target.hostname.endsWith('wajom.co')) return;
		for (const k of keysToForward) {
			const val = currentParams.get(k);
			if (val && !target.searchParams.has(k)) {
				target.searchParams.set(k, val);
			}
		}
		anchor.href = target.toString();
	} catch {
		// ignore invalid href
	}
}

export function installAutoLinkTracking(): void {
	if (clickListenerInstalled || typeof document === 'undefined') return;
	clickListenerInstalled = true;

	document.addEventListener(
		'click',
		(event) => {
			const target = event.target as HTMLElement | null;
			const anchor = target?.closest?.('a') as HTMLAnchorElement | null;
			if (!anchor || !anchor.href) return;

			const href = anchor.href;
			const pagePath = window.location.pathname;

			// 1. WhatsApp contact clicks (Floating button & Footer)
			if (href.includes('wa.me/')) {
				const contactType = anchor.classList.contains('wa-float-btn')
					? 'whatsapp_floating_button'
					: 'whatsapp_footer';
				trackContact(contactType);
				return;
			}

			// 2. Outbound portal links (decorate UTM/fbclid + track CTAClick)
			if (href.includes('portal.wajom.co')) {
				decoratePortalHref(anchor);
				let ctaName = 'portal_link';
				if (href.includes('/register')) ctaName = 'portal_register_free';
				else if (href.includes('/checkout')) ctaName = 'portal_checkout';
				else if (href.includes('/login')) ctaName = 'portal_login';
				trackCtaClick({ ctaName, ctaLocation: pagePath });
				return;
			}

			// 3. Primary landing CTAs (/checkout, /pricing, /course)
			if (
				anchor.classList.contains('cta-primary') ||
				anchor.classList.contains('tier-cta') ||
				anchor.classList.contains('trial-btn') ||
				anchor.classList.contains('mc-cta-btn') ||
				anchor.classList.contains('announce-bar')
			) {
				const text = (anchor.textContent || '').trim().slice(0, 60) || 'landing_cta';
				trackCtaClick({ ctaName: text, ctaLocation: pagePath });
			}
		},
		{ capture: true }
	);
}

export function initLandingTracking(): void {
	syncFbcCookieFromUrl();
	installAutoLinkTracking();
	trackPageView(true);
}
