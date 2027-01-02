import { ACTIVE_COURSE, COURSE_FAQ_PAIRS } from '$lib/data/course';
import { COMPANY, LEGAL_LAST_UPDATED, LEGAL_LAST_UPDATED_EN, PRIVACY_LAST_UPDATED } from '$lib/data/company';
import { FEATURES } from '$lib/data/features';

/**
 * Central SEO / structured data helpers for the landing site.
 *
 * Every page emits ONE JSON-LD graph (see `toJsonLdGraph` in `SEO.astro`) whose
 * nodes are connected through stable `@id` values:
 *   - https://wajom.co/#organization
 *   - https://wajom.co/#website
 *   - <page url>#webpage
 *   - <page url>#breadcrumb
 *
 * Reusable API for new/updated pages:
 *   - `breadcrumbList(items)` builds a BreadcrumbList node.
 *   - `articleGraph(opts)` builds Article/WebPage/Breadcrumb graph (for tutorials or posts).
 *   - `howToGraph(opts)` builds HowTo/WebPage/Breadcrumb graph.
 *   - `tutorialGraph(tutorial)` and `getTutorialArticleJsonLd(tutorial)` build a tutorial Article graph.
 *   - `legalGraph({ path, name, description })` builds a legal/simple WebPage graph with the legal OG image.
 *   - `simplePageGraph({ path, name, description, ... })` builds a WebPage graph for any static page.
 *   - `DEFAULT_SEO_OG_IMAGE`, `OG_IMAGES` provide the default and named OG images.
 *
 * Only facts that are visible on the site or come from `lib/data` belong here.
 */

export interface JsonLdNode {
	'@type': string | string[];
	'@id'?: string;
	[key: string]: any;
}

export interface JsonLdGraph {
	'@context': 'https://schema.org';
	'@graph': JsonLdNode[];
}

export interface SEOProps {
	title?: string;
	description?: string;
	/** @deprecated Keywords are ignored in metadata; kept for backwards compatibility. */
	keywords?: string;
	canonical?: string;
	ogImage?: string;
	ogImageAlt?: string;
	ogType?: 'website' | 'article' | 'product';
	ogImageWidth?: number;
	ogImageHeight?: number;
	ogImageType?: string;
	publishedTime?: string;
	modifiedTime?: string;
	author?: string;
	robots?: string;
	noindex?: boolean;
	jsonLd?: JsonLdGraph | JsonLdNode | JsonLdNode[];
}

export const SITE_URL = 'https://wajom.co';
export const SITE_NAME = 'Wajom';
export const SITE_LOCALE = 'ms_MY';
export const SITE_LANG = 'ms-MY';
export const THEME_COLOR = '#0C5F48';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = `${SITE_URL}/logo.png`;
export const SOFTWARE_APPLICATION_ID = `${SITE_URL}/#software`;

export const OG_IMAGES = {
	home: `${SITE_URL}/og/home.jpg`,
	about: `${SITE_URL}/og/about.jpg`,
	features: `${SITE_URL}/og/features.jpg`,
	pricing: `${SITE_URL}/og/pricing.jpg`,
	course: `${SITE_URL}/og/course.jpg`,
	contact: `${SITE_URL}/og/contact.jpg`,
	tutorials: `${SITE_URL}/og/tutorials.jpg`,
	legal: `${SITE_URL}/og/legal.jpg`
} as const;

export const SOCIAL_LINKS = [
	{ name: 'Instagram', url: 'https://www.instagram.com/wajomco/' },
	{ name: 'Facebook', url: 'https://www.facebook.com/wajomco' }
] as const;

export const DEFAULT_SEO_TITLE = 'Wajom: automasi WhatsApp dan Agent AI untuk pasukan';
export const DEFAULT_SEO_DESCRIPTION =
	'Wajom automasikan WhatsApp untuk pemimpin pasukan: Smart Campaign, Agent AI, auto follow-up dan kempen evergreen. Cuba percuma, pelan dari RM49 sebulan.';
export const DEFAULT_SEO_KEYWORDS = '';
export const DEFAULT_SEO_CANONICAL = `${SITE_URL}/`;
export const DEFAULT_SEO_OG_IMAGE = OG_IMAGES.home;
export const DEFAULT_SEO_OG_IMAGE_ALT =
	'Wajom, platform automasi WhatsApp untuk pemimpin pasukan di Malaysia';
export const DEFAULT_SEO_AUTHOR = 'Wajom';

export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1';
export const NOINDEX_ROBOTS = 'noindex, nofollow';

/** Pricing exactly as shown on /pricing. */
export const PRICING_PLANS = [
	{
		id: 'free-trial',
		name: 'Trial Percuma',
		price: 0,
		description: 'RM0 selama 7 hari: 100 mesej, 5 auto reply, 1 nombor WhatsApp dan 10,000 token AI.'
	},
	{
		id: '1-whatsapp',
		name: 'Pelan 1 WhatsApp',
		price: 49,
		monthly: 49,
		yearly: 499,
		description: 'Semua ciri Wajom untuk 1 nombor WhatsApp. RM49 sebulan atau RM499 setahun.'
	},
	{
		id: '3-whatsapp',
		name: 'Pelan 3 WhatsApp',
		price: 89,
		monthly: 89,
		yearly: 899,
		description: 'Semua ciri Wajom untuk 3 nombor WhatsApp. RM89 sebulan atau RM899 setahun.'
	},
	{
		id: '5-whatsapp',
		name: 'Pelan 5 WhatsApp',
		price: 149,
		monthly: 149,
		yearly: 1499,
		description: 'Semua ciri Wajom untuk 5 nombor WhatsApp. RM149 sebulan atau RM1499 setahun.'
	}
] as const;

export function absoluteUrl(pathOrUrl: string): string {
	if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
	return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

const MS_MONTHS: Record<string, number> = {
	januari: 1,
	februari: 2,
	mac: 3,
	april: 4,
	mei: 5,
	jun: 6,
	julai: 7,
	ogos: 8,
	september: 9,
	oktober: 10,
	november: 11,
	disember: 12,
	january: 1,
	february: 2,
	march: 3,
	may: 5,
	june: 6,
	july: 7,
	august: 8,
	october: 10,
	december: 12
};

/** Parse dates shown on the site ("29 Oktober 2026") into ISO YYYY-MM-DD. Returns undefined when unknown. */
export function parseDisplayDate(input?: string): string | undefined {
	if (!input) return undefined;
	const match = input.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
	if (!match) return undefined;
	const month = MS_MONTHS[match[2].toLowerCase()];
	if (!month) return undefined;
	return `${match[3]}-${String(month).padStart(2, '0')}-${match[1].padStart(2, '0')}`;
}

export function offerNodes(): JsonLdNode[] {
	return PRICING_PLANS.map((plan) => ({
		'@type': 'Offer',
		'@id': `${SITE_URL}/pricing#offer-${plan.id}`,
		name: plan.name,
		description: plan.description,
		price: String(plan.price),
		priceCurrency: 'MYR',
		availability: 'https://schema.org/InStock',
		url: `${SITE_URL}/pricing`
	}));
}

export function organizationNode(): JsonLdNode {
	return {
		'@type': 'Organization',
		'@id': ORGANIZATION_ID,
		name: SITE_NAME,
		legalName: COMPANY.name,
		url: `${SITE_URL}/`,
		logo: {
			'@type': 'ImageObject',
			'@id': `${SITE_URL}/#logo`,
			url: LOGO_URL,
			contentUrl: LOGO_URL,
			width: 1080,
			height: 1080,
			caption: 'Logo Wajom'
		},
		image: { '@id': `${SITE_URL}/#logo` },
		email: COMPANY.email,
		telephone: COMPANY.phoneE164,
		address: {
			'@type': 'PostalAddress',
			streetAddress: COMPANY.addressLines[0],
			postalCode: '81900',
			addressLocality: 'Kota Tinggi',
			addressRegion: 'Johor',
			addressCountry: 'MY'
		},
		contactPoint: [
			{
				'@type': 'ContactPoint',
				'@id': `${SITE_URL}/#contact`,
				telephone: COMPANY.phoneE164,
				email: COMPANY.email,
				contactType: 'customer support',
				areaServed: 'MY',
				availableLanguage: ['Bahasa Melayu', 'English']
			}
		],
		founder: {
			'@type': 'Person',
			name: 'Hamizah Hamdan',
			jobTitle: 'Pengasas'
		},
		sameAs: SOCIAL_LINKS.map((link) => link.url),
		identifier: {
			'@type': 'PropertyValue',
			propertyID: 'SSM',
			value: COMPANY.registrationNo
		}
	};
}

export function websiteNode(): JsonLdNode {
	return {
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		url: `${SITE_URL}/`,
		name: SITE_NAME,
		alternateName: 'Wajom!',
		description: DEFAULT_SEO_DESCRIPTION,
		inLanguage: SITE_LANG,
		publisher: { '@id': ORGANIZATION_ID }
	};
}

export function softwareApplicationNode(): JsonLdNode {
	return {
		'@type': 'SoftwareApplication',
		'@id': SOFTWARE_APPLICATION_ID,
		name: SITE_NAME,
		alternateName: 'Wajom!',
		applicationCategory: 'BusinessApplication',
		operatingSystem: 'Web',
		url: `${SITE_URL}/`,
		description:
			'Platform automasi WhatsApp untuk pemimpin pasukan: Smart Campaign, Agent AI, auto follow-up, kempen evergreen dan CRM prospek.',
		publisher: { '@id': ORGANIZATION_ID },
		featureList: Object.values(FEATURES)
			.flat()
			.map((feature) => feature.title),
		offers: offerNodes()
	};
}

/** Breadcrumb helper. Items are `{ name, path }`; the last item is the current page. */
export function breadcrumbList(items: Array<{ name: string; path: string }>): JsonLdNode {
	const resolved = items.map((item) => ({ name: item.name, url: absoluteUrl(item.path) }));
	const pageUrl = resolved[resolved.length - 1].url;
	return {
		'@type': 'BreadcrumbList',
		'@id': `${pageUrl}#breadcrumb`,
		itemListElement: resolved.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url
		}))
	};
}

function primaryImageNode(image: string, imageAlt?: string): JsonLdNode {
	return {
		'@type': 'ImageObject',
		url: absoluteUrl(image),
		width: 1200,
		height: 630,
		...(imageAlt ? { caption: imageAlt } : {})
	};
}

export interface WebPageNodeOptions {
	type?: string;
	path: string;
	name: string;
	description: string;
	image?: string;
	imageAlt?: string;
	inLanguage?: string;
	dateModified?: string;
	breadcrumbId?: string;
	mainEntityIds?: string[];
}

export function webPageNode(options: WebPageNodeOptions): JsonLdNode {
	const url = absoluteUrl(options.path);
	const node: JsonLdNode = {
		'@type': options.type ?? 'WebPage',
		'@id': `${url}#webpage`,
		url,
		name: options.name,
		description: options.description,
		inLanguage: options.inLanguage ?? SITE_LANG,
		isPartOf: { '@id': WEBSITE_ID },
		about: { '@id': ORGANIZATION_ID },
		publisher: { '@id': ORGANIZATION_ID }
	};
	if (options.image) {
		node.primaryImageOfPage = primaryImageNode(options.image, options.imageAlt);
	}
	if (options.dateModified) {
		node.dateModified = options.dateModified;
	}
	if (options.breadcrumbId) {
		node.breadcrumb = { '@id': options.breadcrumbId };
	}
	if (options.mainEntityIds?.length) {
		node.mainEntity = options.mainEntityIds.map((id) => ({ '@id': id }));
	}
	return node;
}

export interface PageGraphOptions {
	path: string;
	name: string;
	description: string;
	type?: string;
	image?: string;
	imageAlt?: string;
	inLanguage?: string;
	dateModified?: string;
	breadcrumb?: Array<{ name: string; path: string }>;
	mainEntityIds?: string[];
	extraNodes?: JsonLdNode[];
}

/** Build a complete, connected page graph (Organization + WebSite + optional breadcrumb + WebPage + extras). */
export function pageGraph(options: PageGraphOptions): JsonLdGraph {
	const graph: JsonLdNode[] = [organizationNode(), websiteNode()];
	const crumbs = options.breadcrumb?.length ? breadcrumbList(options.breadcrumb) : undefined;
	if (crumbs) graph.push(crumbs);
	graph.push(
		webPageNode({
			type: options.type,
			path: options.path,
			name: options.name,
			description: options.description,
			image: options.image ?? DEFAULT_SEO_OG_IMAGE,
			imageAlt: options.imageAlt ?? DEFAULT_SEO_OG_IMAGE_ALT,
			inLanguage: options.inLanguage,
			dateModified: options.dateModified,
			breadcrumbId: crumbs?.['@id'],
			mainEntityIds: options.mainEntityIds
		})
	);
	if (options.extraNodes) graph.push(...options.extraNodes);
	return { '@context': 'https://schema.org', '@graph': graph };
}

/** Simple page graph for pages without a specific entity (checkout states, 404, etc). */
export function simplePageGraph(options: {
	path: string;
	name: string;
	description: string;
	type?: string;
	image?: string;
	imageAlt?: string;
	breadcrumb?: Array<{ name: string; path: string }>;
	extraNodes?: JsonLdNode[];
}): JsonLdGraph {
	return pageGraph(options);
}

/** Legal or policy page graph with the legal OG image. */
export function legalGraph(options: {
	path: string;
	name: string;
	description: string;
	imageAlt?: string;
	inLanguage?: string;
	dateModified?: string;
	breadcrumbName?: string;
	extraNodes?: JsonLdNode[];
}): JsonLdGraph {
	return pageGraph({
		path: options.path,
		name: options.name,
		description: options.description,
		image: OG_IMAGES.legal,
		imageAlt: options.imageAlt ?? `${options.breadcrumbName ?? options.name}, Wajom`,
		inLanguage: options.inLanguage,
		dateModified: options.dateModified,
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: options.breadcrumbName ?? options.name, path: options.path }
		],
		extraNodes: options.extraNodes
	});
}

export function faqPageNode(
	faqs: ReadonlyArray<{ q: string; a: string }>,
	path: string
): JsonLdNode {
	const url = absoluteUrl(path);
	return {
		'@type': 'FAQPage',
		'@id': `${url}#faq`,
		isPartOf: { '@id': `${url}#webpage` },
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.q,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.a
			}
		}))
	};
}

/* -------------------------------------------------------------------------- */
/* Page-specific graphs (text matches what is rendered on each page)          */
/* -------------------------------------------------------------------------- */

// Visible FAQ on the home page (landing.ms.ts -> faqs).
export const HOME_FAQS = [
	{
		q: 'Berapa lama masa diperlukan untuk setup Wajom?',
		a: 'Dalam 15 minit anda sudah boleh mula guna sistem automasi kami. Team support akan bantu anda step-by-step sampai semuanya berjalan sempurna.'
	},
	{
		q: 'Adakah Wajom selamat digunakan dengan WhatsApp Business?',
		a: 'Ya. Wajom dibangunkan mengikut guidelines WhatsApp dan menggunakan WhatsApp Business API yang official. Ia telah digunakan oleh ribuan business owner tanpa masalah.'
	},
	{
		q: 'Boleh saya customize message dan campaign ikut bisnes saya?',
		a: 'Boleh sepenuhnya. Anda kawal semua message, campaign flow dan branding: set tone of voice, letak logo company, dan bina campaign khusus untuk industri anda.'
	},
	{
		q: 'Bagaimana jika saya tidak tech-savvy?',
		a: 'Wajom direka untuk sesiapa sahaja. Interface kami drag-and-drop, dan anda dapat training lengkap serta support 24/7 sepanjang perjalanan.'
	},
	{
		q: 'Ada trial period atau money-back guarantee?',
		a: 'Wajom ialah perkhidmatan langganan. Anda boleh memohon bayaran balik dalam 24 jam selepas pembayaran. Butiran penuh di Refund Policy (wajom.co/refund-policy).'
	},
	{
		q: 'Berapa banyak prospek yang boleh saya handle?',
		a: 'Tiada had. Sistem kami scale bersama bisnes anda, dari 100 prospek hingga 100,000 prospek, dengan efisiensi yang sama.'
	}
] as const;

// Visible FAQ on the class page (/course).
export const COURSE_FAQS = COURSE_FAQ_PAIRS.map((faq) => ({ q: faq.q[0], a: faq.a[0] }));

export function homeGraph(): JsonLdGraph {
	const title = DEFAULT_SEO_TITLE;
	const description = DEFAULT_SEO_DESCRIPTION;
	const video: JsonLdNode = {
		'@type': 'VideoObject',
		'@id': `${SITE_URL}/#demo-video`,
		name: 'Demo Wajom - Sistem Automasi WhatsApp',
		description: 'Demo paparan Wajom yang menerangkan cara sistem automasi WhatsApp berfungsi.',
		embedUrl: 'https://www.youtube.com/embed/8HbZVTGdzyc',
		contentUrl: 'https://www.youtube.com/watch?v=8HbZVTGdzyc',
		thumbnailUrl: 'https://i.ytimg.com/vi/8HbZVTGdzyc/hqdefault.jpg'
	};
	return pageGraph({
		path: '/',
		name: title,
		description,
		image: OG_IMAGES.home,
		imageAlt: DEFAULT_SEO_OG_IMAGE_ALT,
		mainEntityIds: [SOFTWARE_APPLICATION_ID],
		extraNodes: [softwareApplicationNode(), video, faqPageNode(HOME_FAQS, '/')]
	});
}

export function aboutGraph(): JsonLdGraph {
	const title = 'Tentang Wajom: pengasas, misi dan perniagaan berdaftar';
	const description =
		'Kenali Hamizah Hamdan, pengasas Wajom, kenapa kami membina automasi WhatsApp dari Kota Tinggi, Johor, cerita logo dan perniagaan berdaftar SSM.';
	const person: JsonLdNode = {
		'@type': 'Person',
		'@id': `${SITE_URL}/about#hamizah-hamdan`,
		name: 'Hamizah Hamdan',
		jobTitle: 'Pengasas Wajom',
		worksFor: { '@id': ORGANIZATION_ID },
		description:
			'Pengasas Wajom. Sebelum Wajom, Hamizah seorang jurutera dan kini mengajar orang lain menyusun WhatsApp mereka.'
	};
	return pageGraph({
		path: '/about',
		type: 'AboutPage',
		name: title,
		description,
		image: OG_IMAGES.about,
		imageAlt: 'Tentang Wajom: pengasas dan pasukan di Kota Tinggi, Johor',
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Tentang kami', path: '/about' }
		],
		mainEntityIds: [ORGANIZATION_ID, person['@id']!],
		extraNodes: [person]
	});
}

export function featuresGraph(): JsonLdGraph {
	const title = 'Ciri Wajom: setiap langkah prospek dari Hi hingga bayar';
	const description =
		'Lihat 34 ciri Wajom ikut langkah prospek: kumpul nombor dari borang dan group, Agent AI jawab soalan, Auto follow-up, Smart Campaign dan salin setting team.';
	return pageGraph({
		path: '/features',
		name: title,
		description,
		image: OG_IMAGES.features,
		imageAlt: 'Ciri Wajom dari prospek mula chat hingga bayar',
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Ciri-ciri', path: '/features' }
		],
		mainEntityIds: [SOFTWARE_APPLICATION_ID],
		extraNodes: [softwareApplicationNode()]
	});
}

export function pricingGraph(): JsonLdGraph {
	const title = 'Harga Wajom: pelan automasi WhatsApp dari RM49 sebulan';
	const description =
		'Semua ciri ada dalam setiap pelan Wajom. Pilih 1, 3 atau 5 nombor WhatsApp pada RM49, RM89 atau RM149 sebulan, atau bayar setahun dan jimat. Cuba RM0.';
	const product: JsonLdNode = {
		'@type': 'Product',
		'@id': `${SITE_URL}/pricing#product`,
		name: 'Langganan Wajom',
		description:
			'Langganan platform automasi WhatsApp Wajom. Semua ciri ada dalam setiap pelan; pilih 1, 3 atau 5 nombor WhatsApp, atau mula dengan trial percuma RM0.',
		brand: { '@type': 'Brand', name: SITE_NAME },
		image: [OG_IMAGES.pricing],
		url: `${SITE_URL}/pricing`,
		offers: offerNodes()
	};
	return pageGraph({
		path: '/pricing',
		name: title,
		description,
		image: OG_IMAGES.pricing,
		imageAlt: 'Pelan Wajom: 1, 3 dan 5 nombor WhatsApp dari RM49 sebulan',
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Harga', path: '/pricing' }
		],
		mainEntityIds: [product['@id']!],
		extraNodes: [product]
	});
}

export function courseGraph(): JsonLdGraph {
	const price = ACTIVE_COURSE.price;
	const title = `Kelas Wajom RM${price}: hantar voice note, AI buat kerja`;
	const description = `Kelas Wajom RM${price} bersama Hamizah Hamdan. Hantar voice note, dan AI siapkan copywriting, follow-up serta Agent AI dalam Wajom. Rakaman video disertakan.`;
	const course: JsonLdNode = {
		'@type': 'Course',
		'@id': `${SITE_URL}/course#course`,
		name: 'Kelas Wajom: Voice Note Je, AI Buat Kerja',
		description: `Kelas RM${price} untuk pemilik perniagaan: hantar voice note kepada Claude atau ChatGPT, dan melalui MCP ia menulis copywriting serta membuat setting follow-up dan Agent AI dalam Wajom. Rakaman video disertakan.`,
		url: `${SITE_URL}/course`,
		provider: { '@id': ORGANIZATION_ID },
		inLanguage: SITE_LANG,
		offers: {
			'@type': 'Offer',
			'@id': `${SITE_URL}/course#offer`,
			price: String(price),
			priceCurrency: 'MYR',
			availability: ACTIVE_COURSE.registrationOpen
				? 'https://schema.org/InStock'
				: 'https://schema.org/SoldOut',
			url: `${SITE_URL}/course`
		},
		...(ACTIVE_COURSE.registrationOpen
			? {
					hasCourseInstance: {
						'@type': 'CourseInstance',
						courseMode: 'online',
						startDate: ACTIVE_COURSE.sessionDateTime,
						location: { '@type': 'VirtualLocation', name: 'Zoom' },
						instructor: { '@type': 'Person', name: 'Hamizah Hamdan' }
					}
				}
			: {})
	};
	return pageGraph({
		path: '/course',
		name: title,
		description,
		image: OG_IMAGES.course,
		imageAlt: `Kelas Wajom RM${price}: voice note je, AI buat kerja`,
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Kelas', path: '/course' }
		],
		mainEntityIds: [course['@id']!],
		extraNodes: [course, faqPageNode(COURSE_FAQS, '/course')]
	});
}

export function contactGraph(): JsonLdGraph {
	const title = 'Hubungi Wajom: WhatsApp, e-mel dan alamat pejabat';
	const description = `Hubungi Wajom (${COMPANY.name}) melalui WhatsApp ${COMPANY.phoneDisplay} atau e-mel ${COMPANY.email}. Pejabat di Kota Tinggi, Johor, Isnin hingga Jumaat.`;
	return pageGraph({
		path: '/contact',
		type: 'ContactPage',
		name: title,
		description,
		image: OG_IMAGES.contact,
		imageAlt: 'Hubungi Wajom melalui WhatsApp, e-mel dan pejabat Kota Tinggi, Johor',
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Hubungi kami', path: '/contact' }
		],
		mainEntityIds: [ORGANIZATION_ID]
	});
}

/** Title and description of /checkout; both follow the registration switch. */
export const CHECKOUT_META: { title: string; description: string } = ACTIVE_COURSE.registrationOpen
	? {
			title: `Daftar ${ACTIVE_COURSE.displayNameMs}`,
			description: `Daftar ${ACTIVE_COURSE.displayNameMs}, RM${ACTIVE_COURSE.price}. Isi butiran anda dan bayar dengan selamat melalui CHIP.`
		}
	: {
			title: 'Checkout kelas Wajom: pendaftaran ditutup sementara',
			description:
				'Halaman checkout kelas Wajom. Pendaftaran Kelas Setting Smart Campaign dan Agent AI Wajom ditutup buat sementara waktu. Hubungi kami di WhatsApp.'
		};

export function checkoutGraph(): JsonLdGraph {
	const { title, description } = CHECKOUT_META;
	return pageGraph({
		path: '/checkout',
		name: title,
		description,
		image: OG_IMAGES.course,
		imageAlt: 'Halaman checkout kelas Wajom',
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Checkout', path: '/checkout' }
		]
	});
}

/* -------------------------------------------------------------------------- */
/* Reusable article / how-to / tutorial helpers (for tutorials & legal follow-up) */
/* -------------------------------------------------------------------------- */

export interface ArticleGraphOptions {
	path: string;
	headline: string;
	description: string;
	image?: string;
	imageAlt?: string;
	datePublished?: string;
	dateModified?: string;
	section?: string;
	authorName?: string;
	authorType?: 'Person' | 'Organization';
	breadcrumb?: Array<{ name: string; path: string }>;
}

/** Build an Article page graph with default tutorial OG image and breadcrumbs. */
export function articleGraph(options: ArticleGraphOptions): JsonLdGraph {
	const url = absoluteUrl(options.path);
	const image = options.image ?? OG_IMAGES.tutorials;
	const article: JsonLdNode = {
		'@type': 'Article',
		'@id': `${url}#article`,
		headline: options.headline,
		description: options.description,
		url,
		mainEntityOfPage: { '@id': `${url}#webpage` },
		image: { '@type': 'ImageObject', url: absoluteUrl(image), width: 1200, height: 630 },
		inLanguage: SITE_LANG,
		publisher: { '@id': ORGANIZATION_ID },
		author: {
			'@type': options.authorType ?? 'Person',
			name: options.authorName ?? 'Hamizah Hamdan'
		}
	};
	if (options.section) article.articleSection = options.section;
	if (options.datePublished) article.datePublished = options.datePublished;
	if (options.dateModified) article.dateModified = options.dateModified;
	return pageGraph({
		path: options.path,
		name: options.headline,
		description: options.description,
		image,
		imageAlt: options.imageAlt ?? options.headline,
		breadcrumb: options.breadcrumb ?? [
			{ name: 'Utama', path: '/' },
			{ name: options.headline, path: options.path }
		],
		mainEntityIds: [article['@id']!],
		extraNodes: [article]
	});
}

export interface HowToGraphOptions {
	path: string;
	name: string;
	description: string;
	steps: Array<string | { name?: string; text: string }>;
	image?: string;
	imageAlt?: string;
	breadcrumb?: Array<{ name: string; path: string }>;
}

/** Build a HowTo page graph. Steps can be plain strings or `{ name, text }`. */
export function howToGraph(options: HowToGraphOptions): JsonLdGraph {
	const url = absoluteUrl(options.path);
	const image = options.image ?? OG_IMAGES.tutorials;
	const howTo: JsonLdNode = {
		'@type': 'HowTo',
		'@id': `${url}#howto`,
		name: options.name,
		description: options.description,
		image: { '@type': 'ImageObject', url: absoluteUrl(image), width: 1200, height: 630 },
		inLanguage: SITE_LANG,
		step: options.steps.map((step, index) => {
			const item = typeof step === 'string' ? { text: step } : step;
			return {
				'@type': 'HowToStep',
				position: index + 1,
				name: item.name ?? `Langkah ${index + 1}`,
				text: item.text
			};
		})
	};
	return pageGraph({
		path: options.path,
		name: options.name,
		description: options.description,
		image,
		imageAlt: options.imageAlt ?? options.name,
		breadcrumb: options.breadcrumb ?? [
			{ name: 'Utama', path: '/' },
			{ name: options.name, path: options.path }
		],
		mainEntityIds: [howTo['@id']!],
		extraNodes: [howTo]
	});
}

export interface TutorialLike {
	slug: string;
	title: string;
	description: string;
	category?: string;
	date?: string;
	author?: string;
	duration?: string;
	contentHtml?: string;
}

export interface TutorialSeoEntry {
	title: string;
	description: string;
}

/**
 * Search/social metadata and the answer-first summary for every guide.
 * Kept here (not in the tutorial data files) so weak or auto-generated
 * descriptions never leak into <meta>, JSON-LD or the visible lead.
 */
export const TUTORIAL_SEO: Record<string, TutorialSeoEntry> = {
	'cara-cipta-akaun-free-trial-wajom': {
		title: 'Cara Cipta Akaun Trial Percuma dengan Google di Wajom',
		description:
			'Cara daftar akaun Trial Percuma Wajom melalui Google di portal, sahkan akaun baharu dan fahami had 7 hari atau sehingga kuota habis sebelum naik taraf.'
	},
	'cara-sambungkan-nomor-whatsapp': {
		title: 'Cara Sambungkan Nombor WhatsApp dengan Kod QR di Wajom',
		description:
			'Cara sambungkan nombor WhatsApp ke Wajom melalui kod QR atau pairing code, pilih nombor pertama dan pastikan status sambungan aktif di portal.'
	},
	'cara-setting-warm-up-untuk-nombor-baru': {
		title: 'Cara Setting Warm Up Nombor WhatsApp Baharu di Wajom',
		description:
			'Cara gunakan WhatsApp Training Circle di Wajom untuk panaskan nombor baharu: tetapkan nombor sender, tambah nombor receiver dan aktifkan warm up.'
	},
	'cara-upgrade-wajom-membership': {
		title: 'Cara Upgrade Membership kepada Pelan Berbayar di Wajom',
		description:
			'Cara naik taraf akaun Trial Percuma Wajom kepada pelan berbayar: pilih pakej, isi maklumat pembeli, semak terma dan selesaikan pembayaran sehingga disahkan.'
	},
	'cara-settings-evergreen-campaign': {
		title: 'Cara Setting Evergreen Campaign Auto Follow Up di Wajom',
		description:
			'Cara bina Evergreen Campaign di Wajom: cipta senarai, tetapkan Send After dan unit masa, tambah teks atau media, import JSON dan aktifkan kempen bersiri.'
	},
	'cara-beli-token-ai': {
		title: 'Cara Beli Token AI untuk Chat AI melalui Portal di Wajom',
		description:
			'Cara semak baki token AI Chat Wajom, buka halaman pembelian melalui Riwayat Token, pilih jumlah token dan selesaikan pembayaran sebelum baki habis.'
	},
	'cara-setting-chat-ai': {
		title: 'Cara Setting Chat AI dengan Training Data Sendiri di Wajom',
		description:
			'Cara setting Chat AI Wajom: isi Training Data dan AI Behaviour, pilih bahasa serta gaya jawapan, tetapkan kata kunci dan uji balasan automatik kepada prospek.'
	},
	'cara-install-wajom-grabber': {
		title: 'Cara Install Contact Grabber untuk Chrome di Wajom',
		description:
			'Cara install Wajom Contact Grabber sebagai extension Chrome: muat turun fail, extract, aktifkan Developer mode, load unpacked dan sahkan akaun Wajom anda.'
	},
	'cara-sedut-contact-number': {
		title: 'Cara Sedut Contact Number dari Group WhatsApp di Wajom',
		description:
			'Cara guna Wajom Group Grabber di WhatsApp Web untuk pilih group, sedut nombor telefon ahli dan eksport fail CSV ke dalam senarai kenalan Wajom.'
	},
	'cara-upload-csv': {
		title: 'Cara Import Nombor Telefon dari Fail CSV ke List di Wajom',
		description:
			'Cara masukkan beribu-ribu nombor telefon dari fail CSV ke dalam List Wajom melalui List Management, semak format lajur dan sahkan import berjaya.'
	},
	'cara-setting-kempen': {
		title: 'Cara Setting Kempen WhatsApp Sekali Hantar di Wajom',
		description:
			'Cara bina kempen WhatsApp di Wajom: pilih list atau group sasaran, tulis mesej dengan gambar atau video, tetapkan jeda dan hantar kepada ramai prospek.'
	},
	'cara-integrate-google-form': {
		title: 'Cara Integrate Google Forms untuk Prospek di Wajom',
		description:
			'Cara sambungkan Google Forms dengan Wajom melalui Google Sheets dan Apps Script: petakan nama serta nombor, tambah auto-reply, notifikasi admin dan follow up.'
	},
	'ccara-setting-loop-message': {
		title: 'Cara Setting Loop Message untuk Group WhatsApp di Wajom',
		description:
			'Cara setting Loop Message Wajom: cipta senarai, pilih jadual Every Week atau Every Month, tambah teks dan media, aktifkan loop dan semak Queue mesej.'
	},
	'gambaran-keseluruhan-agent-ai': {
		title: 'Cara Kenali Agent AI dan Antara Muka Lengkap di Wajom',
		description:
			'Kenali Agent AI Wajom: fungsi setiap tab, status suis dan baki token, langkah awal menyediakan persona, knowledge, Playground dan cara baca ringkasan 24 jam.'
	},
	'cara-membeli-token-agent-ai': {
		title: 'Cara Beli Token Agent AI dan Semak Baki Token di Wajom',
		description:
			'Cara semak baki token Agent AI di tab Ringkasan, buka halaman pembelian token, pilih pakej yang sesuai, buat pembayaran dan sahkan baki token ditambah.'
	},
	'cara-mengaktifkan-agent-ai': {
		title: 'Cara Mengaktifkan dan Konfigurasi Asas Agent AI di Wajom',
		description:
			'Cara aktifkan Agent AI di Wajom: hidupkan suis, tetapkan identiti dan ketelitian, skop, waktu operasi, sela masa balas, senarai kecuali dan kata kunci kawalan.'
	},
	'simulasi-playground-agent-ai': {
		title: 'Cara Menguji Interaksi Agent AI dalam Playground di Wajom',
		description:
			'Cara guna Playground Agent AI Wajom untuk simulasi perbualan: uji soalan FAQ, harga, handover dan Custom Action, hantar gambar serta set semula sesi ujian.'
	},
	'cara-melihat-rekod-trace-agent-ai': {
		title: 'Cara Semak Rekod Trace dan Analitik Token Agent AI di Wajom',
		description:
			'Cara buka menu Trace Agent AI di Wajom, tapis rekod ikut status, kontak dan tarikh, periksa token digunakan serta baca metrik di tab Analitik.'
	},
	'pengurusan-memori-pelanggan-agent-ai': {
		title: 'Cara Urus dan Padam Memori Pelanggan Agent AI di Wajom',
		description:
			'Cara faham memori dua lapisan Agent AI Wajom, cari profil pelanggan, betulkan fakta yang tersimpan, padam memori ejen dan set semula konteks Playground.'
	},
	'cara-mengatur-knowledge-agent-ai': {
		title: 'Cara Mengatur Knowledge Agent AI untuk FAQ di Wajom',
		description:
			'Cara urus Knowledge Agent AI di Wajom: faham had kapasiti token, cipta bahagian bertopik, tampal teks panjang untuk FAQ, SOP dan harga produk.'
	},
	'cara-mengatur-persona-gaya-chat-agent-ai': {
		title: 'Cara Tetapkan Persona dan Gaya Jawapan Agent AI di Wajom',
		description:
			'Cara tetapkan persona Agent AI Wajom: isi identiti bisnes, tulis arahan tingkah laku, pilih bahasa dan gaya manusia, tambah mesej alu-aluan serta pratonton.'
	},
	'cara-menetapkan-handover-agent-ai': {
		title: 'Cara Tetapkan Handover Agent AI kepada Admin di Wajom',
		description:
			'Cara tetapkan handover Agent AI Wajom: panggil admin bila pelanggan minta manusia atau bot gagal menjawab, pilih penerima, templat mesej dan hentikan bot.'
	},
	'cara-mengatur-add-to-list-agent-ai': {
		title: 'Cara Masukkan Kenalan ke Senarai Automatik di Wajom',
		description:
			'Cara atur Add to List Agent AI Wajom: pilih keadaan pencetus, tentukan senarai kenalan destinasi, isi data tambahan dan aktifkan automasi simpan prospek.'
	},
	'cara-mengurus-abandoned-chat-agent-ai': {
		title: 'Cara Kesan dan Urus Abandoned Chat Agent AI di Wajom',
		description:
			'Cara urus Abandoned Chat Agent AI Wajom: tetapkan had masa pelanggan senyap, pilih senarai susulan, tambah konteks dan aktifkan pemindahan prospek terabai.'
	},
	'cara-mengatur-pesan-susulan-agent-ai': {
		title: 'Cara Setting Mesej Susulan Automatik Agent AI di Wajom',
		description:
			'Cara tetapkan mesej susulan Agent AI Wajom: pilih jenis mesej dan pengirim terakhir, susun urutan dengan jeda waktu, tetapkan jam kirim dan aktifkan daily list.'
	},
	'cara-mengatur-custom-action-agent-ai': {
		title: 'Cara Bina Custom Action REST API dan Webhook di Wajom',
		description:
			'Cara bina Custom Action Agent AI Wajom: beri nama dan penerangan, tetapkan parameter input, isi kaedah serta URL REST API atau webhook dan uji jawapan.'
	},
	'cara-mengatur-web-extractor-agent-ai': {
		title: 'Cara Guna Web Extractor untuk Baca Laman Web di Wajom',
		description:
			'Cara sambungkan Web Extractor Agent AI Wajom: tambah integrasi, benarkan hos, tetapkan URL, ambil sampel, petakan JSON serta tetapkan had masa dan cache.'
	},
	'cara-mengintegrasikan-google-sheets-agent-ai': {
		title: 'Cara Sambungkan Google Sheets kepada Agent AI di Wajom',
		description:
			'Cara sambungkan Google Sheets kepada Agent AI Wajom: pilih operasi Lookup, Append, Update atau Delete, tetapkan parameter AI dan petakan lajur lembaran.'
	},
	'cara-setting-smart-campaign': {
		title: 'Cara Setting Smart Campaign Follow Up Automatik di Wajom',
		description:
			'Cara bina Smart Campaign Wajom: cipta langkah dan mesej, tetapkan waktu hantar jeda atau masa tetap, aktifkan kempen dan semak setiap penghantaran di Jejak.'
	}
};

export const TUTORIALS_INDEX_SEO = {
	title: 'Cara Setting WhatsApp dan Agent AI untuk Pasukan di Wajom',
	description:
		'Koleksi 29 tutorial Wajom dalam Bahasa Melayu: akaun trial, sambung nombor WhatsApp, warm up, kempen, Chat AI, Agent AI, integrasi dan panduan asas lain.'
} as const;

export function getTutorialSeo(
	slug: string,
	fallback?: { title?: string; description?: string }
): TutorialSeoEntry {
	return (
		TUTORIAL_SEO[slug] ?? {
			title: fallback?.title ?? 'Tutorial Wajom',
			description: fallback?.description ?? DEFAULT_SEO_DESCRIPTION
		}
	);
}

export function applyTutorialSeo<T extends { slug: string; title: string; description: string }>(
	tutorial: T
): T {
	const entry = TUTORIAL_SEO[tutorial.slug];
	return entry ? { ...tutorial, title: entry.title, description: entry.description } : tutorial;
}

function decodeHtmlText(value: string): string {
	const named: Record<string, string> = {
		amp: '&',
		lt: '<',
		gt: '>',
		quot: '"',
		apos: "'",
		nbsp: ' '
	};
	return value
		.replace(/<br\s*\/?>/gi, ' ')
		.replace(/<\/(?:p|li|h[1-6]|div)>/gi, ' ')
		.replace(/<[^>]+>/g, '')
		.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
			if (code[0] === '#') {
				const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
				return Number.isFinite(point) ? String.fromCodePoint(point) : match;
			}
			return named[code.toLowerCase()] ?? match;
		})
		.replace(/\s+/g, ' ')
		.trim();
}

function htmlAttr(tag: string, name: string): string | undefined {
	const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
	return match ? (match[1] ?? match[2]) : undefined;
}

function isMeaningfulAlt(alt?: string | null): boolean {
	if (!alt) return false;
	const value = decodeHtmlText(alt);
	if (value.length < 3) return false;
	if (/^[^\s]+\.(?:png|jpe?g|gif|webp|svg)$/i.test(value)) return false;
	if (/^(?:image|img|screenshot|gambar|photo)(?:\s*\d+)?$/i.test(value)) return false;
	return true;
}

interface HtmlBlock {
	start: number;
	end: number;
	html: string;
}

function findStepBlocks(html: string): HtmlBlock[] {
	const blocks: HtmlBlock[] = [];
	const open = /<div\b[^>]*class="[^"]*\bstep-unit\b[^"]*"[^>]*>/gi;
	let match: RegExpExecArray | null;
	while ((match = open.exec(html))) {
		const start = match.index;
		let depth = 1;
		const div = /<\/?div\b[^>]*>/gi;
		div.lastIndex = open.lastIndex;
		let tag: RegExpExecArray | null;
		let end = -1;
		while ((tag = div.exec(html))) {
			depth += /^<\/div/i.test(tag[0]) ? -1 : 1;
			if (depth === 0) {
				end = div.lastIndex;
				break;
			}
		}
		if (end === -1) break;
		blocks.push({ start, end, html: html.slice(start, end) });
		open.lastIndex = end;
	}
	return blocks;
}

function firstStepImage(blockHtml: string, fallbackAlt: string): { url: string; alt: string } | undefined {
	const tag = blockHtml.match(/<img\b[^>]*>/i)?.[0];
	if (!tag) return undefined;
	const src = htmlAttr(tag, 'src');
	if (!src) return undefined;
	const rawAlt = htmlAttr(tag, 'alt');
	const alt = isMeaningfulAlt(rawAlt) ? decodeHtmlText(rawAlt!) : fallbackAlt;
	return { url: absoluteUrl(decodeHtmlText(src)), alt };
}

export interface HowToStepData {
	name: string;
	text: string;
	image?: string;
	imageAlt?: string;
}

/** Extract the real numbered steps from the rendered tutorial HTML. */
export function extractHowToSteps(html?: string): HowToStepData[] {
	if (!html) return [];
	const steps: HowToStepData[] = [];
	for (const block of findStepBlocks(html)) {
		const titleMatch =
			block.html.match(/<h3\b[^>]*class="[^"]*step-title-text[^"]*"[^>]*>([\s\S]*?)<\/h3>/i) ??
			block.html.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i);
		if (!titleMatch) continue;
		const title = decodeHtmlText(titleMatch[1]);
		if (!title) continue;
		const subtexts = [...block.html.matchAll(/<p\b[^>]*class="[^"]*step-subtext[^"]*"[^>]*>([\s\S]*?)<\/p>/gi)]
			.map((m) => decodeHtmlText(m[1]))
			.filter((text) => text && text !== title);
		const image = firstStepImage(block.html, title);
		steps.push({
			name: title,
			text: [title, ...subtexts].join(' '),
			...(image ? { image: image.url, imageAlt: image.alt } : {})
		});
	}
	if (steps.length) return steps;

	// Overview guides can describe the steps as subheadings with a short paragraph each.
	const start = html.search(/<h2\b[^>]*>[^<]*Langkah Memulai/i);
	if (start >= 0) {
		const region = html.slice(start);
		const nextSection = region.slice(1).search(/<h2\b/i);
		const section = nextSection >= 0 ? region.slice(0, nextSection + 1) : region;
		const headingSteps: HowToStepData[] = [];
		for (const heading of section.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)) {
			const name = decodeHtmlText(heading[1]);
			if (!name) continue;
			const after = section.slice((heading.index ?? 0) + heading[0].length);
			const paragraph = after.match(/^\s*<p\b[^>]*>([\s\S]*?)<\/p>/i);
			const body = paragraph ? decodeHtmlText(paragraph[1]) : '';
			headingSteps.push({ name, text: body ? `${name}: ${body}` : name });
		}
		if (headingSteps.length) return headingSteps;
	}

	// A few guides keep their steps as ordinary ordered lists instead of step cards.
	const listSteps: HowToStepData[] = [];
	for (const list of html.matchAll(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi)) {
		for (const item of list[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
			const text = decodeHtmlText(item[1].replace(/<ol\b[\s\S]*?<\/ol>/gi, ''));
			if (!text) continue;
			listSteps.push({
				name: text.length > 110 ? `${text.slice(0, 107).trimEnd()}...` : text,
				text
			});
		}
	}
	return listSteps;
}

/** Full graph for a tutorial detail page: TechArticle + HowTo + BreadcrumbList. */
export function tutorialGraph(tutorial: TutorialLike, options?: { path?: string }): JsonLdGraph {
	const path = options?.path ?? `/tutorials/${tutorial.slug}`;
	const url = absoluteUrl(path);
	const meta = getTutorialSeo(tutorial.slug, tutorial);
	const modified = parseDisplayDate(tutorial.date);
	const isOrg = tutorial.author === 'Wajom Academy';
	const authorName = tutorial.author ?? 'Hamizah Hamdan';
	const imageNode = {
		'@type': 'ImageObject',
		url: absoluteUrl(OG_IMAGES.tutorials),
		width: 1200,
		height: 630,
		caption: meta.title
	};
	const article: JsonLdNode = {
		'@type': 'TechArticle',
		'@id': `${url}#article`,
		headline: meta.title,
		name: meta.title,
		description: meta.description,
		url,
		mainEntityOfPage: { '@id': `${url}#webpage` },
		image: imageNode,
		inLanguage: SITE_LANG,
		publisher: { '@id': ORGANIZATION_ID },
		author: {
			'@type': isOrg ? 'Organization' : 'Person',
			name: authorName
		}
	};
	if (tutorial.category) article.articleSection = tutorial.category;
	if (modified) article.dateModified = modified;

	const howToSteps = extractHowToSteps(tutorial.contentHtml);
	const howTo: JsonLdNode = {
		'@type': 'HowTo',
		'@id': `${url}#howto`,
		name: meta.title,
		description: meta.description,
		image: imageNode,
		inLanguage: SITE_LANG,
		mainEntityOfPage: { '@id': `${url}#webpage` },
		step: howToSteps.map((step, index) => ({
			'@type': 'HowToStep',
			position: index + 1,
			name: step.name,
			text: step.text,
			...(step.image
				? {
						image: {
							'@type': 'ImageObject',
							url: step.image,
							...(step.imageAlt ? { caption: step.imageAlt } : {})
						}
					}
				: {})
		}))
	};

	return pageGraph({
		path,
		name: meta.title,
		description: meta.description,
		image: OG_IMAGES.tutorials,
		imageAlt: meta.title,
		inLanguage: SITE_LANG,
		dateModified: modified,
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Tutorial', path: '/tutorials' },
			{ name: meta.title, path }
		],
		mainEntityIds: [article['@id']!, howTo['@id']!],
		extraNodes: [article, howTo]
	});
}

/** CollectionPage graph for /tutorials with an ItemList of every guide. */
export function tutorialsCollectionGraph(tutorials: TutorialLike[]): JsonLdGraph {
	const url = `${SITE_URL}/tutorials`;
	const list: JsonLdNode = {
		'@type': 'ItemList',
		'@id': `${url}#list`,
		name: TUTORIALS_INDEX_SEO.title,
		numberOfItems: tutorials.length,
		itemListElement: tutorials.map((tutorial, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			url: absoluteUrl(`/tutorials/${tutorial.slug}`),
			name: getTutorialSeo(tutorial.slug, tutorial).title
		}))
	};
	return pageGraph({
		path: '/tutorials',
		type: 'CollectionPage',
		name: TUTORIALS_INDEX_SEO.title,
		description: TUTORIALS_INDEX_SEO.description,
		image: OG_IMAGES.tutorials,
		imageAlt: 'Koleksi tutorial dan dokumentasi Wajom',
		breadcrumb: [
			{ name: 'Utama', path: '/' },
			{ name: 'Tutorial', path: '/tutorials' }
		],
		mainEntityIds: [list['@id']!],
		extraNodes: [list]
	});
}

/* -------------------------------------------------------------------------- */
/* Legal page metadata and graphs                                             */
/* -------------------------------------------------------------------------- */

export const LEGAL_SEO = {
	privacy: {
		path: '/privacy-policy',
		name: 'Polisi Privasi Wajom',
		title: 'Polisi Privasi Wajom: Perlindungan Data Peribadi APDP 2010',
		description:
			'Polisi Privasi Wajom menerangkan data peribadi yang dikumpul, cara ia digunakan dan dikongsi, hak anda di bawah APDP 2010 serta tempoh penyimpanan rekod.',
		ogAlt: 'Polisi Privasi Wajom, Wajom',
		inLanguage: 'ms-MY',
		dateModified: parseDisplayDate(PRIVACY_LAST_UPDATED)
	},
	terms: {
		path: '/term-of-service',
		name: 'Terma Perkhidmatan Wajom',
		title: 'Terma Perkhidmatan Wajom: Syarat Penggunaan Platform',
		description:
			'Terma perkhidmatan Wajom meliputi akaun pengguna, larangan spam dan promosi haram, harga serta AI Token, pembayaran CHIP, penafian liabiliti dan undang-undang.',
		ogAlt: 'Terma Perkhidmatan Wajom, Wajom',
		inLanguage: 'ms-MY',
		dateModified: parseDisplayDate(LEGAL_LAST_UPDATED)
	},
	refund: {
		path: '/refund-policy',
		name: 'Refund Policy',
		title: 'Wajom Refund Policy: 24-Hour Refund Window and Process',
		description:
			'Wajom Refund Policy explains the 24-hour refund window, exceptions for double charges or undelivered service, how to request a refund and how processing works.',
		ogAlt: 'Wajom Refund Policy, Wajom',
		inLanguage: 'en',
		dateModified: parseDisplayDate(LEGAL_LAST_UPDATED_EN)
	},
	shipping: {
		path: '/shipping-policy',
		name: 'Polisi Penghantaran & Pemulangan',
		title: 'Polisi Penghantaran Wajom: Produk Digital dan Pemulangan',
		description:
			'Polisi Penghantaran Wajom menerangkan penghantaran digital pelan, AI Token dan kelas, tempoh aktif selepas bayaran, langkah jika lewat 24 jam dan pemulangan.',
		ogAlt: 'Polisi Penghantaran dan Pemulangan Wajom, Wajom',
		inLanguage: 'ms-MY',
		dateModified: parseDisplayDate(LEGAL_LAST_UPDATED)
	},
	detail: {
		path: '/detail-of-service',
		name: 'Butiran Perkhidmatan Wajom',
		title: 'Butiran Perkhidmatan Wajom: Modul dan Keselamatan Data',
		description:
			'Butiran perkhidmatan Wajom menerangkan modul utama: kempen follow-up automatik, Customer Service AI, duplikasi pasukan melalui JSON dan pengurusan data prospek.',
		ogAlt: 'Butiran perkhidmatan Wajom, Wajom',
		inLanguage: 'ms-MY',
		dateModified: undefined as string | undefined
	}
} as const;

export function legalPageGraph(key: keyof typeof LEGAL_SEO): JsonLdGraph {
	const meta = LEGAL_SEO[key];
	const extraNodes: JsonLdNode[] =
		key === 'detail'
			? [
					{
						'@type': 'Service',
						'@id': `${SITE_URL}/detail-of-service#service`,
						name: 'Perkhidmatan automasi WhatsApp Wajom',
						provider: { '@id': ORGANIZATION_ID },
						url: `${SITE_URL}/detail-of-service`,
						description:
							'Perkhidmatan automasi WhatsApp Wajom: Smart Campaign, Agent AI, kempen evergreen dan integrasi API.'
					}
				]
			: [];
	return legalGraph({
		path: meta.path,
		name: meta.title,
		description: meta.description,
		breadcrumbName: meta.name,
		imageAlt: meta.ogAlt,
		inLanguage: meta.inLanguage,
		dateModified: meta.dateModified,
		extraNodes
	});
}

export const detailServiceJsonLd: JsonLdGraph = legalPageGraph('detail');

/** Tutorial detail graph (kept under the old name for existing tutorial pages). */
export function getTutorialArticleJsonLd(tutorial: TutorialLike): JsonLdGraph {
	return tutorialGraph(tutorial);
}

/** Convert a graph, node, or node array into exactly one @graph object. */
export function toJsonLdGraph(
	value: JsonLdGraph | JsonLdNode | JsonLdNode[] | undefined
): JsonLdGraph | null {
	if (!value) return null;
	const nodes: JsonLdNode[] = [];
	const add = (item: JsonLdGraph | JsonLdNode) => {
		if ('@graph' in item && Array.isArray(item['@graph'])) {
			nodes.push(...item['@graph']);
			return;
		}
		const { '@context': _context, ...rest } = item as JsonLdNode & { '@context'?: string };
		nodes.push(rest as JsonLdNode);
	};
	if (Array.isArray(value)) {
		for (const item of value) add(item);
	} else {
		add(value);
	}
	return { '@context': 'https://schema.org', '@graph': nodes };
}

/* -------------------------------------------------------------------------- */
/* Sitemap XML helpers (used by the sitemap endpoints)                         */
/* -------------------------------------------------------------------------- */

export interface SitemapEntry {
	loc: string;
	/** ISO date (YYYY-MM-DD). Only pass a date that is genuinely known. */
	lastmod?: string;
}

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export function renderUrlSet(entries: SitemapEntry[]): string {
	const urls = entries
		.map((entry) => {
			const lastmod = entry.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod)
				? `\n    <lastmod>${entry.lastmod}</lastmod>`
				: '';
			return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmod}\n  </url>`;
		})
		.join('\n');
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function renderSitemapIndex(sitemaps: Array<{ loc: string; lastmod?: string }>): string {
	const items = sitemaps
		.map((item) => {
			const lastmod = item.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(item.lastmod)
				? `\n    <lastmod>${item.lastmod}</lastmod>`
				: '';
			return `  <sitemap>\n    <loc>${escapeXml(item.loc)}</loc>${lastmod}\n  </sitemap>`;
		})
		.join('\n');
	return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}
