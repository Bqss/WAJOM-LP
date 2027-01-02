<script lang="ts">
	import { onMount } from 'svelte';
	import { say, type Pair } from '$lib/components/course/copy';

	// A switchboard: everything flips on, one after another, when it scrolls into view.
	let { items }: { items: readonly (readonly [Pair, Pair])[] } = $props();
	let on = $state(true);
	let list: HTMLElement;
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		on = false;
		const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { on = true; io.disconnect(); } }, { threshold: 0.35 });
		io.observe(list);
		return () => io.disconnect();
	});
</script>

<ul class:on bind:this={list}>
	{#each items as [name, body], i (name[0])}<li style="--i:{i}"><span aria-hidden="true"><i></i></span><div><h3>{say(name)}</h3><p>{say(body)}</p></div></li>{/each}
</ul>

<style>
	ul { display: grid; grid-template-columns: 1fr 1fr; gap: 44px clamp(32px, 6vw, 88px); margin: 0; padding: 0; list-style: none; }
	li { display: grid; grid-template-columns: auto 1fr; gap: 24px; align-items: start; }
	span { display: block; width: 84px; height: 46px; padding: 6px; border-radius: 99px; background: rgb(255 255 255 / 0.22); transition: background-color 0.3s ease; transition-delay: calc(var(--i) * 170ms + 200ms); }
	i { display: block; width: 34px; height: 34px; border-radius: 50% 50% 50% 0; background: #fff; transition: translate 0.5s cubic-bezier(0.3, 1.5, 0.5, 1); transition-delay: inherit; }
	.on span { background: #4ec294; }
	.on i { translate: 38px 0; }
	h3 { margin: 0; color: inherit; font: 700 1.25rem/1.2 var(--serif); letter-spacing: -0.02em; }
	p { margin: 6px 0 0; }
	@media (max-width: 760px) { ul { grid-template-columns: minmax(0, 1fr); gap: 30px; } li { gap: 18px; } span { width: 68px; height: 38px; padding: 5px; } i { width: 28px; height: 28px; } .on i { translate: 30px 0; } }
	@media (prefers-reduced-motion: reduce) { span, i { transition: none; } }
</style>
