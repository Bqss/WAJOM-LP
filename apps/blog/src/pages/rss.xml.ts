import type { APIRoute } from 'astro';
import { getAllPosts } from '../lib/posts';
import { COMPANY } from '../lib/company';
import { SITE, SITE_URL, absoluteUrl } from '../lib/site';

const escapeXml = (value: string): string =>
	value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');

const cdata = (value: string): string => value.replace(/]]>/g, ']]]]><![CDATA[>');

const absolutizeHtml = (html: string): string =>
	html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_match, attr: string, rest: string) => `${attr}="${SITE_URL}/${rest}"`);

export const GET: APIRoute = () => {
	const posts = getAllPosts();
	const newest = posts.reduce((latest, post) => {
		const time = Date.parse(post.modifiedIso);
		return Number.isFinite(time) && time > latest ? time : latest;
	}, 0);
	const lastBuildDate = new Date(newest || Date.now()).toUTCString();

	const items = posts
		.map((post) => {
			const link = absoluteUrl(`/post/${post.slug}`);
			const image = absoluteUrl(post.ogImage);
			const content = absolutizeHtml(post.html);
			return [
				'    <item>',
				`      <title>${escapeXml(post.title)}</title>`,
				`      <link>${link}</link>`,
				`      <guid isPermaLink="true">${link}</guid>`,
				`      <pubDate>${new Date(post.dateIso).toUTCString()}</pubDate>`,
				`      <dc:creator>${escapeXml(post.author)}</dc:creator>`,
				`      <category>${escapeXml(post.category.name)}</category>`,
				`      <description>${escapeXml(post.description)}</description>`,
				`      <media:content url="${escapeXml(image)}" medium="image" type="image/png" width="1200" height="630" />`,
				`      <content:encoded><![CDATA[${cdata(content)}]]></content:encoded>`,
				'    </item>'
			].join('\n');
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(SITE.name)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>ms-MY</language>
    <copyright>© ${new Date().getFullYear()} ${COMPANY.legalName}</copyright>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
    <image>
      <url>${absoluteUrl('/logo.png')}</url>
      <title>${escapeXml(SITE.name)}</title>
      <link>${SITE_URL}/</link>
    </image>
${items}
  </channel>
</rss>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
