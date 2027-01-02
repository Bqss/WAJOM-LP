import type { Category, Post } from './posts';
import { LANDING_URL, SITE, SITE_URL, SOCIAL, absoluteUrl } from './site';

/**
 * Shared JSON-LD graph nodes. Every page emits one @graph built from these
 * global nodes plus the page-specific nodes below, all connected by stable @id.
 */

export const SCHEMA_IDS = {
	organization: `${LANDING_URL}/#organization`,
	logo: `${SITE_URL}/#logo`,
	website: `${SITE_URL}/#website`,
	blog: `${SITE_URL}/#blog`
} as const;

const LANGUAGE = 'ms-MY';

type Node = Record<string, unknown>;

/** Organization, logo, WebSite and Blog: included on every page. */
export function baseSchemaNodes(): Node[] {
	return [
		{
			'@type': 'Organization',
			'@id': SCHEMA_IDS.organization,
			name: 'Wajom',
			url: `${LANDING_URL}/`,
			logo: { '@id': SCHEMA_IDS.logo },
			sameAs: [SOCIAL.instagram, SOCIAL.facebook]
		},
		{
			'@type': 'ImageObject',
			'@id': SCHEMA_IDS.logo,
			url: absoluteUrl('/logo.png'),
			width: 512,
			height: 512,
			caption: 'Logo Wajom'
		},
		{
			'@type': 'WebSite',
			'@id': SCHEMA_IDS.website,
			url: `${SITE_URL}/`,
			name: SITE.name,
			description: SITE.description,
			inLanguage: LANGUAGE,
			publisher: { '@id': SCHEMA_IDS.organization },
			potentialAction: {
				'@type': 'SearchAction',
				target: {
					'@type': 'EntryPoint',
					urlTemplate: `${SITE_URL}/posts?q={search_term_string}`
				},
				'query-input': 'required name=search_term_string'
			}
		},
		{
			'@type': 'Blog',
			'@id': SCHEMA_IDS.blog,
			name: SITE.name,
			url: `${SITE_URL}/`,
			description: SITE.description,
			inLanguage: LANGUAGE,
			publisher: { '@id': SCHEMA_IDS.organization },
			isPartOf: { '@id': SCHEMA_IDS.website }
		}
	];
}

export function breadcrumbNode(url: string, crumbs: { name: string; url: string }[]): Node {
	return {
		'@type': 'BreadcrumbList',
		'@id': `${url}#breadcrumb`,
		itemListElement: crumbs.map((crumb, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: crumb.name,
			item: crumb.url
		}))
	};
}

export function homeSchemaNodes(options: { title: string; description: string }): Node[] {
	const url = `${SITE_URL}/`;
	return [
		{
			'@type': 'WebPage',
			'@id': `${url}#webpage`,
			url,
			name: options.title,
			description: options.description,
			inLanguage: LANGUAGE,
			isPartOf: { '@id': SCHEMA_IDS.website },
			about: { '@id': SCHEMA_IDS.organization },
			mainEntity: { '@id': SCHEMA_IDS.blog },
			breadcrumb: { '@id': `${url}#breadcrumb` }
		},
		breadcrumbNode(url, [{ name: 'Utama', url }])
	];
}

interface CollectionOptions {
	url: string;
	name: string;
	description: string;
	posts: Post[];
	/** Visible breadcrumb trail, matching the page. */
	crumbs: { name: string; url: string }[];
}

export function collectionSchemaNodes({ url, name, description, posts, crumbs }: CollectionOptions): Node[] {
	const itemListId = `${url}#itemlist`;
	return [
		{
			'@type': 'CollectionPage',
			'@id': `${url}#collection`,
			url,
			name,
			description,
			inLanguage: LANGUAGE,
			isPartOf: { '@id': SCHEMA_IDS.website },
			about: { '@id': SCHEMA_IDS.organization },
			publisher: { '@id': SCHEMA_IDS.organization },
			breadcrumb: { '@id': `${url}#breadcrumb` },
			mainEntity: { '@id': itemListId }
		},
		{
			'@type': 'ItemList',
			'@id': itemListId,
			numberOfItems: posts.length,
			itemListElement: posts.map((post, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				url: absoluteUrl(`/post/${post.slug}`),
				name: post.title
			}))
		},
		breadcrumbNode(url, crumbs)
	];
}

export function categorySchemaNodes(category: Category, posts: Post[]): Node[] {
	const url = absoluteUrl(`/kategori/${category.slug}`);
	return collectionSchemaNodes({
		url,
		name: category.name,
		description: category.description,
		posts,
		crumbs: [
			{ name: 'Utama', url: `${SITE_URL}/` },
			{ name: 'Semua artikel', url: absoluteUrl('/posts') },
			{ name: category.name, url }
		]
	});
}

export function archiveSchemaNodes(description: string, posts: Post[]): Node[] {
	const url = absoluteUrl('/posts');
	return collectionSchemaNodes({
		url,
		name: 'Semua artikel',
		description,
		posts,
		crumbs: [
			{ name: 'Utama', url: `${SITE_URL}/` },
			{ name: 'Semua artikel', url }
		]
	});
}

export function postSchemaNodes(post: Post): Node[] {
	const url = absoluteUrl(`/post/${post.slug}`);
	const imageId = `${url}#primaryimage`;
	const webpageId = `${url}#webpage`;
	const articleId = `${url}#article`;
	const imageUrl = absoluteUrl(post.ogImage || post.cover || SITE.defaultImage);

	const author =
		post.author === 'Wajom Team'
			? { '@type': 'Organization', name: post.author, url: `${LANDING_URL}/` }
			: { '@type': 'Person', name: post.author };

	const nodes: Node[] = [
		{
			'@type': 'ImageObject',
			'@id': imageId,
			url: imageUrl,
			width: 1200,
			height: 630,
			caption: post.coverAlt
		},
		{
			'@type': 'WebPage',
			'@id': webpageId,
			url,
			name: post.title,
			description: post.description,
			inLanguage: LANGUAGE,
			isPartOf: { '@id': SCHEMA_IDS.website },
			about: { '@id': SCHEMA_IDS.organization },
			primaryImageOfPage: { '@id': imageId },
			breadcrumb: { '@id': `${url}#breadcrumb` }
		},
		{
			'@type': 'BlogPosting',
			'@id': articleId,
			url,
			mainEntityOfPage: { '@id': webpageId },
			headline: post.title,
			description: post.description,
			image: { '@id': imageId },
			thumbnailUrl: imageUrl,
			datePublished: post.dateIso,
			dateModified: post.modifiedIso,
			author,
			publisher: { '@id': SCHEMA_IDS.organization },
			articleSection: post.category.name,
			inLanguage: LANGUAGE,
			wordCount: post.wordCount,
			timeRequired: `PT${post.readTime}M`,
			isPartOf: { '@id': SCHEMA_IDS.blog },
			breadcrumb: { '@id': `${url}#breadcrumb` }
		},
		breadcrumbNode(url, [
			{ name: 'Utama', url: `${SITE_URL}/` },
			{ name: 'Semua artikel', url: absoluteUrl('/posts') },
			{ name: post.category.name, url: absoluteUrl(`/kategori/${post.category.slug}`) },
			{ name: post.title, url }
		])
	];

	if (post.faq.length > 0) {
		nodes.push({
			'@type': 'FAQPage',
			'@id': `${url}#faq`,
			url: `${url}#faq`,
			name: `Soalan lazim: ${post.title}`,
			inLanguage: LANGUAGE,
			isPartOf: { '@id': webpageId },
			about: { '@id': articleId },
			mainEntity: post.faq.map((item) => ({
				'@type': 'Question',
				name: item.question,
				acceptedAnswer: {
					'@type': 'Answer',
					text: item.answer
				}
			}))
		});
	}

	return nodes;
}
