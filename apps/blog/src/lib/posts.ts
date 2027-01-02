import { Marked } from 'marked';
import { SITE_URL, formatDate, toIsoTimestamp } from './site';

/* -------------------------------------------------------------------------- */
/*  Categories                                                                */
/* -------------------------------------------------------------------------- */

export interface Category {
	/** Display name as written in post frontmatter, e.g. "Automasi WhatsApp". */
	name: string;
	/** URL slug used by /kategori/[slug]. */
	slug: string;
	/** Short editorial description shown on category archives. */
	description: string;
}

export const CATEGORIES: Category[] = [
	{
		name: 'Automasi WhatsApp',
		slug: 'automasi-whatsapp',
		description:
			'Cara menyusun auto reply, kempen bersiri dan follow-up di WhatsApp supaya kerja berulang berjalan sendiri dan anda fokus kepada perbualan penting.'
	},
	{
		name: 'Pemasaran digital',
		slug: 'pemasaran-digital',
		description:
			'Iklan click-to-WhatsApp, broadcast dan aliran lead untuk peniaga di Malaysia, dari klik pertama sampai prospek yang benar-benar berbual dengan anda.'
	},
	{
		name: 'Tutorial',
		slug: 'tutorial',
		description:
			'Panduan langkah demi langkah untuk setting Wajom, dari warm up nombor baru dan Smart Campaign hingga berkongsi sistem kerja yang sama dengan pasukan.'
	},
	{
		name: 'Agent AI',
		slug: 'agent-ai',
		description:
			'Cara melatih Agent AI supaya menjawab ikut gaya anda, membaca data bisnes anda dan memanggil manusia apabila soalan itu bukan untuk AI.'
	},
	{
		name: 'Strategi bisnes',
		slug: 'strategi-bisnes',
		description:
			'Skrip, cara follow-up dan sistem kerja pasukan untuk peniaga, agensi dan leader yang mahu prospek dilayan dengan cara yang sama setiap hari.'
	}
];

export const CATEGORY_BY_NAME: ReadonlyMap<string, Category> = new Map(CATEGORIES.map((c) => [c.name, c]));

export const CATEGORY_BY_SLUG: ReadonlyMap<string, Category> = new Map(CATEGORIES.map((c) => [c.slug, c]));

const FALLBACK_CATEGORY: Category = {
	name: 'Artikel',
	slug: 'artikel',
	description: 'Himpunan artikel daripada Blog Wajom.'
};

/** Long editorial title used in <title> and collection metadata. */
export const CATEGORY_TITLES: Record<string, string> = {
	'automasi-whatsapp': 'Automasi WhatsApp untuk bisnes | Blog Wajom',
	'pemasaran-digital': 'Pemasaran digital dan iklan WhatsApp | Blog Wajom',
	tutorial: 'Tutorial Wajom langkah demi langkah | Blog Wajom',
	'agent-ai': 'Agent AI WhatsApp untuk jualan dan CS | Blog Wajom',
	'strategi-bisnes': 'Strategi bisnes dan follow-up WhatsApp | Blog Wajom'
};

export function getCategoryTitle(category: Category): string {
	return CATEGORY_TITLES[category.slug] ?? `${category.name} | Blog Wajom`;
}

export function getCategoryBySlug(slug: string): Category | undefined {
	return CATEGORY_BY_SLUG.get(slug);
}

function resolveCategory(name: string): Category {
	const known = CATEGORY_BY_NAME.get(name.trim());
	if (known) return known;
	return { ...FALLBACK_CATEGORY, name: name.trim() || FALLBACK_CATEGORY.name };
}

/* -------------------------------------------------------------------------- */
/*  Zero-dependency frontmatter parser                                        */
/* -------------------------------------------------------------------------- */

type FrontmatterValue = string | number | boolean | string[];

export interface ParsedMarkdown {
	data: Record<string, FrontmatterValue>;
	body: string;
}

/** Remove an unquoted trailing " # comment" from a YAML scalar. */
function stripInlineComment(raw: string): string {
	let inSingle = false;
	let inDouble = false;
	for (let i = 0; i < raw.length; i++) {
		const char = raw[i];
		if (char === "'" && !inDouble) {
			inSingle = !inSingle;
		} else if (char === '"' && !inSingle && raw[i - 1] !== '\\') {
			inDouble = !inDouble;
		} else if (char === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(raw[i - 1]))) {
			return raw.slice(0, i).trimEnd();
		}
	}
	return raw;
}

/** Parse a single YAML scalar: quoted strings, booleans, integers, floats or bare text. */
function parseScalar(raw: string): string | number | boolean {
	const value = stripInlineComment(raw).trim();
	if (value === '') return '';

	const quote = value[0];
	if ((quote === '"' || quote === "'") && value.length >= 2) {
		const end = value.lastIndexOf(quote);
		if (end > 0) {
			const inner = value.slice(1, end);
			if (quote === '"') {
				return inner
					.replace(/\\n/g, '\n')
					.replace(/\\t/g, '\t')
					.replace(/\\"/g, '"')
					.replace(/\\\\/g, '\\');
			}
			return inner.replace(/''/g, "'");
		}
	}

	if (/^(true|false)$/i.test(value)) return value.toLowerCase() === 'true';
	if (/^-?\d+$/.test(value)) return Number.parseInt(value, 10);
	if (/^-?\d+\.\d+$/.test(value)) return Number.parseFloat(value);
	return value;
}

/**
 * Minimal, forgiving frontmatter reader for the blog's flat schema.
 * Handles quoted/unquoted values, booleans, numbers, simple inline arrays,
 * block scalars (| and >) and dash lists.
 */
export function parseFrontmatter(source: string): ParsedMarkdown {
	const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
	const match = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(normalized);
	if (!match) return { data: {}, body: normalized.trim() };

	const data: Record<string, FrontmatterValue> = {};
	const lines = match[1].split('\n');

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (!line.trim() || line.trimStart().startsWith('#')) continue;
		if (/^\s/.test(line)) continue; // stray indented line handled by parent key

		const colon = line.indexOf(':');
		if (colon === -1) continue;
		const key = line.slice(0, colon).trim();
		if (!key) continue;
		const rest = line.slice(colon + 1);
		const trimmed = rest.trim();

		// Block scalar: key: | or key: >-
		if (/^[|>][+-]?$/.test(trimmed)) {
			const folded = trimmed.startsWith('>');
			const collected: string[] = [];
			let j = i + 1;
			while (j < lines.length && (lines[j].trim() === '' || /^\s/.test(lines[j]))) {
				collected.push(lines[j]);
				j++;
			}
			const indents = collected.filter((l) => l.trim()).map((l) => /^\s*/.exec(l)?.[0].length ?? 0);
			const indent = indents.length ? Math.min(...indents) : 0;
			const block = collected.map((l) => l.slice(Math.min(indent, l.length))).join('\n').trim();
			data[key] = folded ? block.replace(/\n+/g, ' ') : block;
			i = j - 1;
			continue;
		}

		// Inline array: key: [a, "b", c]
		if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
			const inner = trimmed.slice(1, -1).trim();
			data[key] =
				inner === ''
					? []
					: inner
							.split(',')
							.map((part) => String(parseScalar(part)))
							.filter(Boolean);
			continue;
		}

		// Dash list on following indented lines
		if (trimmed === '') {
			const list: string[] = [];
			let j = i + 1;
			while (j < lines.length) {
				const next = lines[j];
				const item = /^\s*-\s+(.*)$/.exec(next);
				if (item) {
					list.push(String(parseScalar(item[1])));
					j++;
				} else if (next.trim() === '') {
					j++;
				} else {
					break;
				}
			}
			if (list.length) {
				data[key] = list;
				i = j - 1;
			} else {
				data[key] = '';
			}
			continue;
		}

		data[key] = parseScalar(rest);
	}

	return { data, body: normalized.slice(match[0].length).trim() };
}

/* -------------------------------------------------------------------------- */
/*  Markdown rendering                                                        */
/* -------------------------------------------------------------------------- */

export interface TocItem {
	id: string;
	text: string;
	level: number;
}

const markdown = new Marked({ gfm: true, breaks: false });

function decodeEntities(value: string): string {
	return value
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&#x27;/gi, "'")
		.replace(/&nbsp;/g, ' ');
}

function stripTags(html: string): string {
	return decodeEntities(html.replace(/<[^>]*>/g, ''));
}

function escapeAttribute(value: string): string {
	return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Turn heading text into a URL-safe anchor id. */
export function slugifyHeading(text: string): string {
	const slug = text
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/['’"“”]/g, '')
		.replace(/&/g, ' dan ')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
	return slug || 'bahagian';
}

export interface RenderedMarkdown {
	html: string;
	toc: TocItem[];
	headings: TocItem[];
	wordCount: number;
}

/**
 * Render a markdown body with marked (GFM: tables, task lists, strikethrough)
 * and then enrich the HTML: heading ids + anchor links, wrapped tables and
 * lazy-loaded images.
 */
export function renderMarkdown(body: string): RenderedMarkdown {
	const rawHtml = markdown.parse(body, { async: false }) as string;

	const used = new Map<string, number>();
	const headings: TocItem[] = [];

	let html = rawHtml.replace(/<h([2-4])([^>]*)>([\s\S]*?)<\/h\1>/g, (_full, levelRaw: string, _attrs: string, inner: string) => {
		const level = Number(levelRaw);
		const text = stripTags(inner).replace(/\s+/g, ' ').trim();
		const base = slugifyHeading(text);
		const seen = used.get(base) ?? 0;
		used.set(base, seen + 1);
		const id = seen === 0 ? base : `${base}-${seen + 1}`;
		headings.push({ id, text, level });
		const anchor = `<a class="heading-anchor" href="#${id}" aria-label="Pautan ke bahagian: ${escapeAttribute(text)}" title="Pautan ke bahagian ini"><span aria-hidden="true">#</span></a>`;
		return `<h${level} id="${id}">${inner}${anchor}</h${level}>`;
	});

	// Wrap tables so they can scroll horizontally on small screens.
	html = html.replace(
		/<table>/g,
		'<div class="table-wrap" role="region" aria-label="Jadual" tabindex="0"><table>'
	);
	html = html.replace(/<\/table>/g, '</table></div>');

	// Lazy-load images embedded in markdown.
	html = html.replace(/<img\b([^>]*)>/g, (_full, attrs: string) => {
		let next = attrs;
		if (!/\bloading=/.test(next)) next += ' loading="lazy"';
		if (!/\bdecoding=/.test(next)) next += ' decoding="async"';
		return `<img${next}>`;
	});

	// Mark external links so they can be styled differently.
	html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, (full, href: string) => {
		if (href.startsWith(SITE_URL)) return full;
		return `<a href="${href}" rel="noopener noreferrer"`;
	});

	const toc = headings.filter((item) => item.level === 2);
	const plain = body
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`[^`]*`/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/[#>*_|~`-]/g, ' ');
	const words = plain.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];

	return { html, toc, headings, wordCount: words.length };
}

/** Lowercase, strip diacritics and collapse whitespace for client-side search. */
export function normalizeSearch(value: string): string {
	return value
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

function plainTextFromMarkdown(body: string): string {
	return body
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`([^`]*)`/g, '$1')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/^#{1,6}\s+/gm, '')
		.replace(/[>*_|~]/g, ' ')
		.replace(/^\s*[-+]\s+/gm, ' ')
		.replace(/^\s*\d+\.\s+/gm, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

export interface FaqItem {
	question: string;
	answer: string;
}

/**
 * Read the visible "Soalan lazim" (FAQ) section of a post.
 * FAQPage structured data is only emitted when real questions and answers are
 * present in the article body.
 */
function extractFaq(body: string): FaqItem[] {
	const lines = body.replace(/\r\n?/g, '\n').split('\n');
	const items: FaqItem[] = [];
	let inFaq = false;
	let question: string | null = null;
	let answerLines: string[] = [];

	const flush = () => {
		if (!question) return;
		const answer = plainTextFromMarkdown(answerLines.join('\n')).replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
		if (answer) items.push({ question, answer });
		question = null;
		answerLines = [];
	};

	for (const line of lines) {
		const h2 = /^##\s+(.+?)\s*$/.exec(line);
		if (h2) {
			if (inFaq) {
				flush();
				inFaq = false;
			}
			const heading = plainTextFromMarkdown(h2[1]).toLowerCase();
			inFaq = heading.includes('faq') || heading.includes('soalan lazim');
			continue;
		}
		if (!inFaq) continue;
		const h3 = /^###\s+(.+?)\s*$/.exec(line);
		if (h3) {
			flush();
			question = plainTextFromMarkdown(h3[1]).trim();
			continue;
		}
		if (question) answerLines.push(line);
	}
	flush();
	return items;
}

/* -------------------------------------------------------------------------- */
/*  Post loading                                                              */
/* -------------------------------------------------------------------------- */

export interface Post {
	slug: string;
	title: string;
	description: string;
	/** Publication date as YYYY-MM-DD. */
	date: string;
	/** Malay long date, e.g. "20 Disember 2026". */
	dateLabel: string;
	/** ISO timestamp for structured data and RSS. */
	dateIso: string;
	modifiedIso: string;
	category: Category;
	author: string;
	cover: string;
	/** Descriptive alt text for the cover illustration. */
	coverAlt: string;
	/** Social preview image: rasterised PNG when available, otherwise the cover. */
	ogImage: string;
	featured: boolean;
	popular: boolean;
	readTime: number;
	/** Raw markdown body (frontmatter removed). */
	body: string;
	/** Rendered HTML with heading ids/anchors. */
	html: string;
	toc: TocItem[];
	headings: TocItem[];
	wordCount: number;
	/** Questions and answers parsed from the visible FAQ section, if any. */
	faq: FaqItem[];
	/** Pre-normalised haystack for client-side search. */
	searchText: string;
}

const rawPostFiles = import.meta.glob('/src/content/posts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

// Pre-rasterised 1200x630 social cards (public/og/<slug>.png). Most social
// networks ignore SVG og:image files, so covers are converted when available.
const ogPngFiles = new Set(
	Object.keys(import.meta.glob('/public/og/*.png')).map((filePath) => `/og/${filePath.split('/').pop()}`)
);

function resolveOgImage(slug: string, cover: string): string {
	const png = `/og/${slug}.png`;
	return ogPngFiles.has(png) ? png : cover;
}

function normalizeDate(value: FrontmatterValue | undefined): string {
	const raw = String(value ?? '').trim();
	const match = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(raw);
	if (match) {
		return `${match[1]}-${match[2].padStart(2, '0')}-${match[3].padStart(2, '0')}`;
	}
	const parsed = new Date(raw);
	if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
	return '1970-01-01';
}

function toBoolean(value: FrontmatterValue | undefined): boolean {
	if (typeof value === 'boolean') return value;
	if (typeof value === 'number') return value !== 0;
	return /^(true|yes|1)$/i.test(String(value ?? '').trim());
}

function toInteger(value: FrontmatterValue | undefined): number | null {
	if (typeof value === 'number' && Number.isFinite(value)) return Math.round(value);
	const parsed = Number.parseInt(String(value ?? ''), 10);
	return Number.isFinite(parsed) ? parsed : null;
}

function normalizeCover(value: FrontmatterValue | undefined): string {
	const raw = typeof value === 'string' ? value.trim() : '';
	if (!raw) return '';
	if (/^(https?:)?\/\//i.test(raw) || raw.startsWith('/')) return raw;
	return `/${raw}`;
}

function slugFromPath(filePath: string): string {
	return filePath.split('/').pop()?.replace(/\.md$/i, '') ?? filePath;
}

function buildPost(filePath: string, source: string): Post | null {
	const { data, body } = parseFrontmatter(source);
	if (toBoolean(data.draft)) return null;

	const title = String(data.title ?? '').trim();
	if (!title) return null;

	const slug = slugFromPath(filePath);
	const date = normalizeDate(data.date);
	const updatedRaw = data.updated ? normalizeDate(data.updated) : date;
	const category = resolveCategory(String(data.category ?? 'Artikel'));
	const rendered = renderMarkdown(body);
	const description = String(data.description ?? '').replace(/\s+/g, ' ').trim();
	const readTimeFromFrontmatter = toInteger(data.readTime);
	const readTime =
		readTimeFromFrontmatter && readTimeFromFrontmatter > 0
			? readTimeFromFrontmatter
			: Math.max(1, Math.round(rendered.wordCount / 200));
	const author = String(data.author ?? 'Wajom Team').trim() || 'Wajom Team';
	const tags = Array.isArray(data.tags) ? data.tags.join(' ') : '';
	const searchSource = [title, description, category.name, author, tags, plainTextFromMarkdown(body)].join(' ');
	const cover = normalizeCover(data.cover);
	const coverAlt = String(data.coverAlt ?? data.imageAlt ?? '').replace(/\s+/g, ' ').trim() || title;

	return {
		slug,
		title,
		description,
		date,
		dateLabel: formatDate(date),
		dateIso: toIsoTimestamp(date),
		modifiedIso: toIsoTimestamp(updatedRaw),
		category,
		author,
		cover,
		coverAlt,
		ogImage: resolveOgImage(slug, cover),
		featured: toBoolean(data.featured),
		popular: toBoolean(data.popular),
		readTime,
		body,
		html: rendered.html,
		toc: rendered.toc,
		headings: rendered.headings,
		wordCount: rendered.wordCount,
		faq: extractFaq(body),
		searchText: normalizeSearch(searchSource).slice(0, 4500)
	};
}

let cachedPosts: Post[] | null = null;

function loadPosts(): Post[] {
	if (cachedPosts) return cachedPosts;

	const posts: Post[] = [];
	for (const [filePath, source] of Object.entries(rawPostFiles)) {
		if (typeof source !== 'string') continue;
		try {
			const post = buildPost(filePath, source);
			if (post) posts.push(post);
		} catch (error) {
			console.warn(`[posts] Skipping ${filePath}:`, error);
		}
	}

	posts.sort((a, b) => {
		if (a.date !== b.date) return a.date < b.date ? 1 : -1;
		return a.title.localeCompare(b.title, 'ms');
	});

	cachedPosts = posts;
	return posts;
}

/* -------------------------------------------------------------------------- */
/*  Query helpers                                                             */
/* -------------------------------------------------------------------------- */

/** All published posts, newest first. */
export function getAllPosts(): Post[] {
	return loadPosts();
}

export function getPostBySlug(slug: string): Post | undefined {
	return loadPosts().find((post) => post.slug === slug);
}

/** Featured posts first; falls back to the newest posts if fewer than `limit` are flagged. */
export function getFeaturedPosts(limit = 4): Post[] {
	const posts = loadPosts();
	const featured = posts.filter((post) => post.featured);
	const rest = posts.filter((post) => !post.featured);
	return [...featured, ...rest].slice(0, limit);
}

/** Newest posts, optionally excluding slugs (e.g. the featured stories). */
export function getLatestPosts(limit = 6, excludeSlugs: string[] = []): Post[] {
	const posts = loadPosts();
	const excluded = new Set(excludeSlugs);
	const fresh = posts.filter((post) => !excluded.has(post.slug));
	if (fresh.length >= limit) return fresh.slice(0, limit);
	// Not enough remaining posts: top up with excluded ones so the grid stays full.
	return [...fresh, ...posts.filter((post) => excluded.has(post.slug))].slice(0, limit);
}

export function getPostsByCategory(categorySlug: string): Post[] {
	return loadPosts().filter((post) => post.category.slug === categorySlug);
}

export interface CategoryCount {
	category: Category;
	count: number;
}

/** Category counts in the canonical category order. */
export function getCategoryCounts(): CategoryCount[] {
	const posts = loadPosts();
	return CATEGORIES.map((category) => ({
		category,
		count: posts.filter((post) => post.category.slug === category.slug).length
	}));
}

/**
 * Related reading: same category first (newest first), topped up with the
 * latest posts from other categories so the section always shows `limit` cards.
 */
export function getRelatedPosts(post: Post, limit = 3): Post[] {
	const posts = loadPosts();
	const same = posts.filter((p) => p.slug !== post.slug && p.category.slug === post.category.slug);
	const others = posts.filter((p) => p.slug !== post.slug && p.category.slug !== post.category.slug);
	return [...same, ...others].slice(0, limit);
}
