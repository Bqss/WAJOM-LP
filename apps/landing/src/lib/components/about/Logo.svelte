<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';
	import { BUBBLE, LEFT, MIDDLE, RIGHT } from './mark';

	// The logo comes apart, shows its pieces one by one, and goes back together.
	// Pressing a line holds that piece.
	const loop = new Loop([2600, 2900, 3200], 2);
	const parts: { name: Pair; body: Pair }[] = [
		{ name: ['Satu buih chat', 'One chat bubble'], body: ['Bentuk yang muncul setiap kali ada orang menegur.', 'The shape that pops up every time someone says hello.'] },
		{ name: ['Tiga bar yang menaik', 'Three rising bars'], body: ['Setiap satu lebih tinggi daripada yang sebelumnya.', 'Each one stands taller than the one before.'] },
		{ name: ['Rapatkan, jadi W', 'Close the gaps, and it’s a W'], body: ['W untuk Wajom. Sekarang anda takkan nampak bentuk lain.', 'W for Wajom. Now you can’t unsee it.'] }
	];
</script>

<div class="logo s{loop.step}" use:loop.watch>
	<div class="list">
		{#each parts as p, i (i)}
			<button type="button" aria-pressed={loop.step === i} onclick={() => loop.stop(i)}><b>{say(p.name)}</b><span>{say(p.body)}</span></button>
		{/each}
	</div>
	<svg viewBox="-60 0 1420 1120" role="img" aria-label={copy('Logo Wajom: buih chat dengan tiga bar menaik yang membentuk huruf W', 'The Wajom logo: a chat bubble with three rising bars that form a W')}>
		<path class="bubble" d={BUBBLE} />
		<g class="bars"><path class="l" d={LEFT} /><path class="m" d={MIDDLE} /><path class="r" d={RIGHT} /><path class="whole" d={LEFT + MIDDLE + RIGHT} /></g>
	</svg>
</div>

<style>
	.logo { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(24px, 5vw, 80px); align-items: center; }
	.list { display: grid; }
	button { position: relative; display: grid; gap: 4px; padding: 18px 0 18px 40px; border: 0; background: none; color: #fff; text-align: left; cursor: pointer; }
	button::before { content: ""; position: absolute; left: 8px; top: 22px; bottom: 22px; width: 12px; border-radius: 10px 0 0 0; background: #4ec294; transform: skewX(-14.3deg) scaleY(0.3); transform-origin: 50% 0; opacity: 0.45; transition: transform 0.5s var(--ease-out), opacity 0.3s ease; }
	button[aria-pressed="true"]::before { transform: skewX(-14.3deg); opacity: 1; }
	b { font: 700 clamp(1.25rem, 1.7vw, 1.5rem)/1.2 var(--serif); letter-spacing: -0.025em; transition: color 0.3s ease; }
	button[aria-pressed="true"] b, button:hover b { color: #4ec294; }
	span { max-width: 27em; color: #d5e2dc; line-height: 1.5; }

	svg { display: block; width: 100%; height: auto; overflow: visible; }
	path { transition: translate 0.9s var(--t), scale 0.9s var(--t), fill 0.4s ease, opacity 0.4s ease; --t: cubic-bezier(0.5, 0, 0.1, 1); transform-origin: 540px 1040px; }
	/* Assembled, centred in the drawing. */
	.bubble { fill: #189f77; translate: 110px 20px; }
	.bars path { fill: #fff; translate: 110px 20px; }
	/* Piece one: the bubble on its own, nothing inside yet. */
	.s0 .bubble { fill: #4ec294; }
	.s0 .bars path { translate: 110px -160px; scale: 0.4; opacity: 0; }
	/* Piece two: the bars stand apart, tall, and the bubble steps away. */
	.s1 .bubble { scale: 0.3; translate: 110px 20px; opacity: 0; }
	.s1 .l { translate: -50px 228px; scale: 1.5; transition-delay: 0s; }
	.s1 .m { translate: 150px 228px; scale: 1.5; transition-delay: 0.08s; }
	.s1 .r { translate: 350px 228px; scale: 1.5; transition-delay: 0.16s; }
	.s1 .l { fill: #189f77; }
	.s1 .m { fill: #4ec294; }

	/* One solid W on top hides the hairlines between the pieces. */
	.bars .whole { stroke: #fff; stroke-width: 3; transition: opacity 0.2s ease 0.9s; }
	:is(.s0, .s1) .whole { opacity: 0; transition-delay: 0s; }
	@media (max-width: 860px) { .logo { grid-template-columns: minmax(0, 1fr); } svg { order: -1; max-width: 560px; margin-inline: auto; } }
	@media (prefers-reduced-motion: reduce) { .logo * { transition: none; } }
</style>
