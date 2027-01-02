import type { APIRoute } from 'astro';
import { getAllPosts } from '../lib/posts';
import { SITE, absoluteUrl } from '../lib/site';

export const GET: APIRoute = () => {
	const posts = getAllPosts();

	const header = [
		'# Blog Wajom',
		'',
		`> ${SITE.description}`,
		'',
		`Sumber: ${absoluteUrl('/')}`,
		''
	];

	const articles = posts.map((post) =>
		[
			'---',
			'',
			`# ${post.title}`,
			'',
			`URL: ${absoluteUrl(`/post/${post.slug}`)}`,
			`Tarikh terbit: ${post.date}`,
			`Kategori: ${post.category.name}`,
			`Penulis: ${post.author}`,
			`Penerangan: ${post.description}`,
			'',
			post.body,
			''
		].join('\n')
	);

	return new Response([...header, ...articles].join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
