<script lang="ts">
	import { copy } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// The leader's way of working, stamped out once for every person in the team.
	const loop = new Loop([900, 1500, 1700, 3200]);
	let s = $derived(loop.step);
	const team = [1, 2, 3, 4, 5];
</script>

<div class="copies" use:loop.watch role="img" aria-label={copy('Cara kerja leader disalin kepada lima ahli pasukan.', 'The leader’s way of working, copied to five team members.')}>
	<div class="bar leader"><i></i><i></i><i></i><b>{copy('Anda', 'You')}</b></div>
	{#each team as n (n)}<div class="bar" class:out={s >= 1} class:lit={s >= 2} style="--n:{n}"><i></i><i></i><i></i></div>{/each}
</div>

<style>
	.copies { display: grid; grid-template-columns: 1.5fr repeat(5, 1fr); gap: clamp(8px, 1.4vw, 18px); align-items: end; height: clamp(230px, 30vw, 360px); padding-left: clamp(40px, 8vw, 96px); }
	.bar { position: relative; display: flex; flex-direction: column; gap: 9%; height: 74%; padding: 26% 16% 0; border-radius: clamp(24px, 4vw, 56px) 0 0 0; background: #189f77; transform: skewX(-14.3deg) translateX(calc(var(--n, 0) * -104%)); transform-origin: 0 100%; transition: transform 0.9s cubic-bezier(0.3, 1.2, 0.5, 1); }
	.bar:not(.leader) { transition-delay: calc(var(--n) * 70ms); }
	.bar.out { transform: skewX(-14.3deg); }
	.leader { z-index: 1; height: 100%; padding-top: 22%; background: #fff; transform: skewX(-14.3deg); }
	.bar i { height: clamp(9px, 1.5vw, 18px); border-radius: 99px 99px 99px 0; background: #0c5f48; transition: background-color 0.3s ease; transition-delay: calc(var(--n, 0) * 130ms); }
	.bar i:nth-child(2) { width: 72%; }
	.bar i:nth-child(3) { width: 88%; }
	.leader i { background: #4ec294; }
	.lit i { background: #fff; }
	b { position: absolute; left: 16%; bottom: 20px; color: #0c5f48; font: 700 clamp(1.125rem, 2.2vw, 1.75rem)/1 var(--serif); letter-spacing: -0.03em; transform: skewX(14.3deg); }
	@media (prefers-reduced-motion: reduce) { .bar, .bar i { transition: none; } }
</style>
