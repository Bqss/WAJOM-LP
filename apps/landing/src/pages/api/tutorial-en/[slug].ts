import type { APIRoute } from 'astro';
import { tutorialsEn, toTutorialMeta } from '$lib/data/tutorialLoader';

// Served only when a detail page switches to English, so the client bundle never
// carries every English tutorial body.
export const GET: APIRoute = ({ params }) => {
	const slug = (params.slug ?? '').toLowerCase().trim();
	const index = tutorialsEn.findIndex((item) => item.slug.toLowerCase() === slug);
	if (index === -1) {
		return new Response(JSON.stringify({ error: 'not_found' }), {
			status: 404,
			headers: { 'Content-Type': 'application/json; charset=utf-8' }
		});
	}
	const { markdown: _markdown, ...tutorial } = tutorialsEn[index];
	const prevTutorial = index > 0 ? toTutorialMeta(tutorialsEn[index - 1]) : null;
	const nextTutorial = index < tutorialsEn.length - 1 ? toTutorialMeta(tutorialsEn[index + 1]) : null;
	return new Response(JSON.stringify({ tutorial, prevTutorial, nextTutorial }), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
