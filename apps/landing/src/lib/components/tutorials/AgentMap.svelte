<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import type { TutorialMeta } from '$lib/data/tutorials.ms';
	import GuideLink from './GuideLink.svelte';
	import Piece from './Piece.svelte';
	import type { Part } from './guides';

	// One WhatsApp chat from top to bottom. Each group of guides sits beside the part it controls.
	let { list }: { list: TutorialMeta[] } = $props();
	const parts: { part: Part; name: Pair; job: Pair; ids: number[]; chat: number[] }[] = [
		{ part: 'start', name: ['Hidupkan', 'Switch it on'], job: ['Mula di sini, kemudian uji sebelum pelanggan guna.', 'Start here, then test it before customers do.'], ids: [14, 15, 16, 17], chat: [16] },
		{ part: 'teach', name: ['Ajar tentang bisnes anda', 'Teach it your business'], job: ['Apa yang ia tahu, dan cara ia bercakap.', 'What it knows, and how it talks.'], ids: [20, 21], chat: [20] },
		{ part: 'tools', name: ['Sambungkan alat anda', 'Connect your tools'], job: ['Supaya ia boleh semak dan catat sendiri.', 'So it can look things up and write them down.'], ids: [28, 27, 26], chat: [28] },
		{ part: 'talk', name: ['Atur susulan dan serahan', 'Set follow-ups and handovers'], job: ['Bila ia patut menegur, dan bila anda ambil alih.', 'When it should nudge, and when you take over.'], ids: [25, 24, 22, 23], chat: [25, 22] },
		{ part: 'check', name: ['Semak kerjanya', 'Check its work'], job: ['Apa yang dibalas, dan apa yang ia ingat.', 'What it answered, and what it remembers.'], ids: [18, 19], chat: [18] }
	];
	let lit = $state<Part | null>(null);
	const pick = (ids: number[]) => ids.map((id) => list.find((item) => item.id === id)).filter((item) => item !== undefined);
</script>

<section class="map" id="agent-ai">
	<div class="wrap" class:picking={lit}>
		<div class="intro">
			<h2 class="b-h2">{copy('Agent AI dalam satu chat. Setiap bahagian ada panduannya.', 'Agent AI in one chat. Every part has its guide.')}</h2>
			<p class="b-lead">{copy('Lima belas panduan, disusun di sebelah bahagian yang anda nak setting.', 'Fifteen guides, each beside the part you want to set up.')}</p>
		</div>
		{#each parts as g, i (g.part)}
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div class="chat {g.part}" class:on={lit === g.part} style="--row: {i + 2}" aria-hidden="true" onpointerenter={() => (lit = g.part)} onpointerleave={() => (lit = null)}>
				{#each g.chat as n (n)}<Piece {n} lit={lit === g.part} thread />{/each}
			</div>
			<div class="group" class:on={lit === g.part} style="--row: {i + 2}" role="group" aria-labelledby="ejen-{g.part}" onpointerenter={() => (lit = g.part)} onpointerleave={() => (lit = null)} onfocusin={() => (lit = g.part)} onfocusout={() => (lit = null)}>
				<h3 id="ejen-{g.part}">{say(g.name)}</h3>
				<p>{say(g.job)}</p>
				<ul>{#each pick(g.ids) as item (item.id)}<li><GuideLink {item} /></li>{/each}</ul>
			</div>
		{/each}
	</div>
</section>

<style>
	.map { overflow: hidden; padding: 0; background: #0a0f0d; color: #fff; }
	.wrap { --out: max(var(--gut), calc((100vw - var(--max)) / 2 + var(--gut))); --gap: clamp(32px, 5vw, 80px); --pad: clamp(28px, 4.6vw, 72px); display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 0 var(--gap); }
	.intro { grid-column: 1 / -1; grid-row: 1; padding: clamp(72px, 9vw, 128px) 0 clamp(36px, 4vw, 56px); }
	.intro h2 { max-width: 17em; color: inherit; }
	.intro .b-lead { color: #d5e2dc; }

	/* The chat runs off the right edge and the bottom of the section. */
	.chat { grid-column: 2; grid-row: var(--row); display: grid; gap: 16px; align-content: center; margin-right: calc(var(--out) * -1); padding: 18px max(28px, calc(var(--out) - 28px)) 18px var(--pad); background: #e6f4ef; }
	.chat.start { padding-block: 40px; border-radius: clamp(56px, 8vw, 120px) 0 0 0; background: #0c5f48; }
	.chat.start :global(.bar) { padding: 0; font-size: 1.35em; }
	.chat.start :global(.track) { scale: 1.45; transform-origin: 100% 50%; }
	.chat.teach { padding-top: 40px; }
	.chat.check { padding-bottom: clamp(56px, 7vw, 96px); }
	.chat :global(.piece) { transition: opacity 0.25s ease; }
	.picking .chat:not(.on) :global(.piece) { opacity: 0.25; }

	/* The rule above a group runs into the chat, at the height of the part it controls. */
	.group { grid-column: 1; grid-row: var(--row); margin-right: calc(var(--gap) * -1); padding: 26px var(--gap) 34px 0; border-top: 2px solid #0c5f48; transition: border-color 0.25s ease; }
	.group.on { border-color: #4ec294; }
	.group:last-child { padding-bottom: clamp(56px, 7vw, 96px); }
	h3 { margin: 0; color: inherit; font: 700 clamp(1.375rem, 2vw, 1.75rem)/1.15 var(--serif); letter-spacing: -0.03em; transition: color 0.25s ease; }
	.on h3 { color: #4ec294; }
	.group p { margin: 6px 0 12px; color: #d5e2dc; }
	ul { margin: 0; padding: 0; list-style: none; }
	.group :global(small) { color: #d5e2dc; }

	@media (max-width: 1280px) { .chat.start :global(.track) { scale: none; } }
	/* On a phone every group follows the piece of chat it controls. */
	@media (max-width: 760px) {
		.wrap { grid-template-columns: minmax(0, 1fr); }
		.intro, .chat, .group { grid-column: 1; grid-row: auto; }
		.chat, .chat.start, .chat.teach, .chat.check { margin: 0 calc(var(--gut) * -1) 0 0; padding: 28px var(--gut) 28px 24px; border-radius: 48px 0 0 0; }
		.chat.start { padding-top: 36px; }
		.chat.start :global(.bar) { font-size: 1.15em; }
		.group { margin: 0; padding: 24px 0 52px; border: 0; }
		.picking .chat:not(.on) :global(.piece) { opacity: 1; }
	}
	@media (prefers-reduced-motion: reduce) { .group, h3, .chat :global(.piece) { transition: none; } }
</style>
