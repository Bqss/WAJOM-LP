<script lang="ts">
	import { say } from '$lib/components/course/copy';
	import type { TutorialMeta } from '$lib/data/tutorials.ms';
	import { GUIDES } from './guides';

	// One guide inside a panel: pictogram or slanted tick, short name, what it does, how long it takes.
	let { item, icon, note = false }: { item: TutorialMeta; icon?: [string, string?]; note?: boolean } = $props();
	let guide = $derived(GUIDES[item.id]);
</script>

<a href="/tutorials/{item.slug}" title={item.title} class:icon class:note>
	{#if icon}<span class="tile"><svg viewBox="0 0 32 32" aria-hidden="true"><path d={icon[0]} />{#if icon[1]}<path class="fill" d={icon[1]} />{/if}</svg></span>{:else}<i aria-hidden="true"></i>{/if}
	<span class="words"><strong>{say(guide.label)}</strong>{#if note}<span>{say(guide.note)}</span>{/if}</span>
	<small>{item.duration}</small>
</a>

<style>
	a { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 16px; align-items: baseline; padding: 9px 0; color: inherit; }
	a.icon { align-items: start; padding: 11px 0; }
	i { width: 8px; height: 17px; margin-left: 4px; border-radius: 5px 0 0 0; background: var(--mark, #4ec294); transform: skewX(-14.3deg); transform-origin: 0 100%; align-self: start; margin-top: 4px; transition: scale 0.35s var(--ease-out); }
	a:hover i { scale: 1.5 1.25; }
	.tile { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 18px 18px 18px 0; background: var(--tile, #4ec294); transition: rotate 0.5s cubic-bezier(0.3, 2, 0.5, 1); }
	a:hover .tile { rotate: -8deg; }
	svg { width: 29px; height: 29px; fill: none; stroke: var(--tile-ink, #0a0f0d); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
	.fill { fill: var(--tile-ink, #0a0f0d); stroke: none; }
	strong { display: block; font-weight: 600; font-size: 1.1875rem; line-height: 1.35; letter-spacing: -0.01em; }
	a:hover strong { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	.words > span { display: block; margin-top: 2px; line-height: 1.45; }
	small { padding-top: 3px; font-size: 1rem; font-weight: 500; white-space: nowrap; }
	/* On a phone the sentence needs the full width, so the time goes underneath. */
	@media (max-width: 480px) { a { gap: 0 14px; } strong { font-size: 1.125rem; } .note small { grid-column: 2; } }
	@media (prefers-reduced-motion: reduce) { i, .tile { transition: none; } }
</style>
