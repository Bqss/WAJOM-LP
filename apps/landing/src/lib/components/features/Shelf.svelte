<script lang="ts">
	import { say } from '$lib/components/course/copy';
	import type { Feature } from '$lib/data/features';
	import { icons } from './icons';

	// The features of one chapter: pictogram, name, one line.
	let { items }: { items: Feature[] } = $props();
</script>

<ul style="--col: {items.length % 3 ? 250 : 320}px">
	{#each items as item (item.id)}
		<li id="ciri-{item.id}"><span><svg viewBox="0 0 32 32" aria-hidden="true"><path d={icons[item.id][0]} />{#if icons[item.id][1]}<path class="fill" d={icons[item.id][1]} />{/if}</svg></span><div><h3>{item.title}</h3><p>{say(item.text)}</p></div></li>
	{/each}
</ul>

<style>
	ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--col)), 1fr)); gap: 34px clamp(24px, 3vw, 40px); margin: clamp(36px, 4.5vw, 60px) 0 0; padding: 0; list-style: none; }
	li { display: grid; grid-template-columns: auto 1fr; gap: 16px; align-items: start; scroll-margin-top: calc(var(--nav-h) + 40px); }
	span { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 18px 18px 18px 0; background: var(--tile, #0c5f48); transition: rotate 0.5s cubic-bezier(0.3, 2, 0.5, 1), scale 0.5s cubic-bezier(0.3, 2, 0.5, 1); }
	li:is(:hover, :target) span { rotate: -8deg; scale: 1.1; }
	svg { width: 29px; height: 29px; fill: none; stroke: var(--mark, #fff); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
	.fill { fill: var(--mark, #fff); stroke: none; }
	h3 { margin: 0; color: inherit; font: 600 1.1875rem/1.3 var(--sans); letter-spacing: -0.01em; }
	li:target h3 { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 5px; }
	p { margin: 3px 0 0; max-width: 28em; line-height: 1.5; }
	@media (prefers-reduced-motion: reduce) { span { transition: none; } }
</style>
