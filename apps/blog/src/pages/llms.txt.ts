import type { APIRoute } from 'astro';
import { CATEGORIES, getAllPosts } from '../lib/posts';
import { EXTERNAL, SITE, SITE_URL, absoluteUrl } from '../lib/site';

export const GET: APIRoute = () => {
	const posts = getAllPosts();

	const lines: string[] = [
		'# Blog Wajom',
		'',
		`> ${SITE.description}`,
		'',
		`Ini blog Wajom, platform automasi WhatsApp di Malaysia. Alamatnya ${SITE_URL}. Artikel ditulis dalam Bahasa Melayu untuk peniaga, pasukan jualan, admin dan leader yang bekerja dengan WhatsApp.`,
		'',
		'## Artikel',
		'',
		...posts.map((post) => `- [${post.title}](${absoluteUrl(`/post/${post.slug}`)}): ${post.description}`),
		'',
		'## Kategori',
		'',
		...CATEGORIES.map(
			(category) => `- [${category.name}](${absoluteUrl(`/kategori/${category.slug}`)}): ${category.description}`
		),
		'',
		'## Halaman',
		'',
		`- [Utama](${SITE_URL}/): Artikel utama, carian dan artikel terbaru.`,
		`- [Semua artikel](${absoluteUrl('/posts')}): Arkib penuh dengan carian dan penapis kategori.`,
		`- [RSS](${absoluteUrl('/rss.xml')}): Suapan artikel penuh.`,
		`- [Teks penuh untuk LLM](${absoluteUrl('/llms-full.txt')}): Semua artikel dalam satu fail teks.`,
		'',
		'## Wajom',
		'',
		`- [Ciri-ciri Wajom](${EXTERNAL.features}): Setiap ciri mengikut langkah prospek, dari chat pertama hingga bayar.`,
		`- [Harga Wajom](${EXTERNAL.pricing}): Pelan RM49, RM89 dan RM149 sebulan untuk 1, 3 dan 5 nombor WhatsApp, dengan percubaan percuma.`,
		`- [Tutorial Wajom](${EXTERNAL.tutorials}): Panduan langkah demi langkah untuk setting Wajom.`,
		`- [Kelas Wajom](${EXTERNAL.course}): Kelas berbayar melalui Zoom, RM30, termasuk rakaman. Semak halaman ini untuk status pendaftaran.`,
		`- [Tentang Wajom](${EXTERNAL.about}): Pengasas, cerita dan butiran perniagaan Wajom.`
	];

	return new Response(`${lines.join('\n')}\n`, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
