<script lang="ts">
	import { copy, say } from '$lib/components/course/copy';
	import type { TutorialMeta } from '$lib/data/tutorials.ms';
	import { GUIDES, search } from './guides';
	import Scan from './Scan.svelte';

	// Type on the left, answers take the place of the scene on the right.
	let { list, onvideo }: { list: TutorialMeta[]; onvideo: () => void } = $props();
	let query = $state('');
	let all = $state(false);
	let field: HTMLInputElement | null = $state(null);
	let asking = $derived(query.trim().length > 0);
	let found = $derived(asking ? search(list, query) : []);
	const FIRST = 4;
	let shown = $derived(all ? found : found.slice(0, FIRST));
	const count = (n: number) => copy(`${n} panduan dijumpai`, n === 1 ? '1 guide found' : `${n} guides found`);
	const message = $derived(copy(`Hi, saya cari tutorial tentang: ${query.trim()}`, `Hi, I’m looking for a tutorial about: ${query.trim()}`));
	const askUrl = $derived(`https://wa.me/60108102455?text=${encodeURIComponent(message)}`);

	function clear() {
		query = '';
		all = false;
		field?.focus();
	}
	function go(event: SubmitEvent) {
		event.preventDefault();
		if (found.length) location.assign(`/tutorials/${found[0].slug}`);
	}
</script>

<section class="finder under-nav" class:asking>
	<div class="wrap">
		<div class="ask">
			<h1 class="b-h1">{copy('Nak setting apa hari ini?', 'What do you want to set up today?')}</h1>
			<p class="b-lead">{copy('Taip masalah anda. Setiap panduan tunjuk langkah demi langkah, dengan gambar skrin.', 'Type your problem. Every guide goes step by step, with screenshots.')}</p>
			<form class="b-search" role="search" onsubmit={go}>
				<input type="search" name="q" autocomplete="off" bind:this={field} bind:value={query} oninput={() => (all = false)} onkeydown={(e) => { if (e.key === 'Escape') clear(); }} placeholder={copy('Contoh: scan QR, kena banned', 'Try: scan QR, banned number')} aria-label={copy('Cari tutorial', 'Search tutorials')} aria-controls="jawapan" />
				{#if asking}<button type="button" onclick={clear}>{copy('Padam', 'Clear')}</button>{/if}
			</form>
			<p class="else"><a href="#mula">{copy('Baru mula? Ikut tiga ini', 'New here? Start with three')}</a><button type="button" onclick={onvideo}>{copy('Tonton video demo', 'Watch the demo video')}</button></p>
		</div>

		<div class="side" id="jawapan">
			<p class="sr" role="status">{#if asking}{found.length ? count(found.length) : copy('Tiada panduan yang sepadan', 'No matching guides')}{/if}</p>
			{#if !asking}
				<Scan />
			{:else}
				<div class="answers" class:empty={!found.length}>
					{#if found.length}
						<p class="n" aria-hidden="true">{count(found.length)}</p>
						<ol>
							{#each shown as item (item.id)}
								<li><a href="/tutorials/{item.slug}"><strong>{item.title}</strong><span>{item.duration}<i></i>{say(GUIDES[item.id].note)}</span></a></li>
							{/each}
						</ol>
						{#if found.length > shown.length}<button type="button" onclick={() => (all = true)}>{copy(`Papar ${found.length - shown.length} lagi`, `Show ${found.length - shown.length} more`)}</button>{/if}
					{:else}
						<h2>{copy('Belum ada panduan untuk itu.', 'There’s no guide for that yet.')}</h2>
						<p class="none">{copy('Cuba perkataan lain, atau tanya kami terus. Soalan anda sudah kami isikan dalam mesej.', 'Try another word, or ask us directly. We’ve already put your question in the message.')}</p>
						<p class="draft" aria-hidden="true">{message}</p>
						<a class="b-btn white" href={askUrl} target="_blank" rel="noopener">{copy('Tanya di WhatsApp', 'Ask on WhatsApp')}</a>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	.finder { overflow: hidden; padding: 0; background: #4ec294; color: #0a0f0d; }
	.wrap { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 7fr); gap: clamp(28px, 5vw, 80px); min-height: min(calc(100svh - var(--nav-h)), 770px); }
	.ask { align-self: center; padding: 32px 0 clamp(48px, 6vw, 84px); }
	h1 { max-width: 9.5em; }
	.b-lead { max-width: 27em; color: inherit; }
	.b-search { margin-top: 32px; }
	.else { display: flex; flex-wrap: wrap; gap: 4px 28px; margin: 22px 0 0; }
	.else :is(a, button) { padding: 8px 0; border: 0; background: none; color: #0a0f0d; font: 600 1.0625rem/1.4 var(--sans); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; cursor: pointer; }
	.else :is(a, button):hover { text-decoration-thickness: 3px; }
	.ask :is(a, button):focus-visible { outline-color: #0a0f0d; }

	.side { align-self: end; min-width: 0; }
	.side:has(.answers) { align-self: stretch; }
	.sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
	/* Runs off the right edge of the page; its content stays on the page grid. */
	.answers { position: relative; overflow: hidden; --out: max(var(--gut), calc((100vw - var(--max)) / 2 + var(--gut))); height: calc(100% - clamp(20px, 3vw, 44px)); margin: clamp(20px, 3vw, 44px) calc(var(--out) * -1) 0 0; padding: clamp(36px, 4vw, 56px) var(--out) 56px clamp(28px, 4vw, 56px); border-radius: clamp(56px, 8vw, 120px) 0 0 0; background: #0c5f48; color: #fff; animation: up 0.35s var(--ease-out); }
	@keyframes up { from { translate: 0 24px; opacity: 0; } }
	.empty { background: #0a0f0d; }
	.n { margin: 0 0 18px clamp(8px, 2.2vw, 32px); font-weight: 600; }
	ol { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
	li a { display: block; padding: 17px 24px 18px; border-radius: 24px 24px 24px 0; background: #e6f4ef; color: #0a0f0d; }
	li:first-child a { padding: 24px 28px 26px; background: #fff; }
	li strong { display: block; font: 700 1.25rem/1.25 var(--serif); letter-spacing: -0.02em; text-wrap: balance; }
	li:first-child strong { font-size: clamp(1.375rem, 2vw, 1.75rem); line-height: 1.15; }
	li a:hover strong { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	li span { display: block; margin-top: 6px; line-height: 1.45; }
	li i { display: inline-block; width: 5px; height: 11px; margin: 0 10px 0 11px; border-radius: 3px 0 0 0; background: #189f77; transform: skewX(-14.3deg); }
	.answers > button { min-height: 48px; margin-top: 14px; padding: 8px 22px; border: 0; border-radius: 99px; background: #4ec294; color: #0a0f0d; font: 600 1.0625rem var(--sans); cursor: pointer; }
	h2 { margin: clamp(16px, 4vw, 48px) 0 0; font: 700 clamp(1.5rem, 2.4vw, 2rem)/1.15 var(--serif); letter-spacing: -0.03em; }
	.none { max-width: 28em; margin: 14px 0 28px; }

	/* The message that is already written for them. */
	.draft { width: fit-content; max-width: min(100%, 24em); max-height: 9.4em; margin: 0 0 22px; padding: 18px 24px 20px; overflow: hidden; border-radius: 26px 26px 26px 0; background: #4ec294; color: #0a0f0d; font-weight: 600; font-size: 1.1875rem; line-height: 1.4; overflow-wrap: anywhere; }

	@media (max-width: 960px) {
		.asking .else { display: none; }
		.wrap { grid-template-columns: minmax(0, 1fr); gap: 0; min-height: 0; }
		.ask { padding: 36px 0 32px; }
		.side { width: 100%; max-width: 620px; margin-inline: auto; }
		.side:has(.answers) { max-width: none; }
		.answers { height: auto; min-height: 420px; margin: 0 calc(var(--gut) * -1); padding: 36px var(--gut) 48px; }
		.n { margin-left: 40px; }
	}
	@media (max-width: 480px) { li a { padding: 16px 18px 17px; } li:first-child a { padding: 20px 20px 22px; } }
	@media (prefers-reduced-motion: reduce) { .answers { animation: none; } }
</style>
