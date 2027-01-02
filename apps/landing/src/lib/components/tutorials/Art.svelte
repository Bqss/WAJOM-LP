<script lang="ts">
	import { bar } from '$lib/components/brand/bar';
	import { copy } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// One flat drawing per goal. `n` lights one of the three first-day bars.
	let { topic, n = 0 }: { topic: 'first' | 'gather' | 'send' | 'chat' | 'plan'; n?: number } = $props();
	const loop = new Loop([900, 1100, 1100, 1100, 3600]);
	let s = $derived(loop.step);
	const bub = (x: number, y: number, w: number, h: number, r = 20) => `M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1-${r} ${r}z`;
	// Same bubble, tail on the right: sent by you.
	const mine = (x: number, y: number, w: number, h: number, r = 20) => `M${x + w} ${y + h}V${y + r}a${r} ${r} 0 0 0-${r}-${r}h${-(w - 2 * r)}a${r} ${r} 0 0 0-${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 0 ${r} ${r}z`;
	const crowd = Array.from({ length: 15 }, (_, i) => ({ x: (i % 3) * 86, y: Math.floor(i / 3) * 86 }));
	const picked: Record<number, number> = { 4: 1, 2: 2, 9: 3, 13: 4 };
	const names = ['Aina', 'Farid', 'Mei Ling', 'Kumar'];
</script>

<div class="art" use:loop.watch>
	{#if topic === 'gather'}
		<svg viewBox="0 0 560 430" aria-hidden="true">
			{#each crowd as p, i (i)}
				<g class="who" class:on={picked[i] && s >= picked[i]} transform="translate({p.x} {p.y})"><path d={bub(0, 0, 74, 74, 22)} /><circle cx="37" cy="29" r="11" /><path class="b" d="M17 60c0-14 8-19 20-19s20 5 20 19z" /></g>
			{/each}
			<path fill="#fff" d="M1400 24H374a84 84 0 0 0-84 84V432H1400z" />
			<text class="h" x="352" y="92">{copy('List anda', 'Your list')}</text>
			{#each names as name, i (name)}
				<g class="row" class:on={s > i}><path fill="#4ec294" d={bub(322, 124 + i * 74, 50, 50, 16)} /><text x="347" y={158 + i * 74} text-anchor="middle">{name[0]}</text><text class="name" x="390" y={157 + i * 74}>{name}</text></g>
			{/each}
		</svg>
	{:else if topic === 'send'}
		<svg viewBox="0 0 520 430" aria-hidden="true">
			{#each [1, 3, 7, 30] as day, i (day)}
				<g class="msg" class:on={s > i}><path d={mine(20 + i * 62, 14 + i * 104, 296, 88, 26)} /><text x={48 + i * 62} y={68 + i * 104}>{copy('Hari', 'Day')} {day}</text><path class="tick" d="M{244 + i * 62} {58 + i * 104}l9 9 18-20m-3 15l5 5 18-20" /></g>
			{/each}
		</svg>
	{:else if topic === 'chat'}
		<svg viewBox="0 0 480 300" aria-hidden="true">
			<path fill="#fff" d={bub(0, 10, 288, 78, 26)} /><text x="28" y="58">{copy('Ada warna hitam?', 'Do you have black?')}</text>
			<g class="pop" class:on={s === 1 || s === 2}><path fill="#189f77" d={mine(330, 108, 150, 74, 26)} /><circle cx="375" cy="146" r="8" /><circle cx="405" cy="146" r="8" /><circle cx="435" cy="146" r="8" /></g>
			<g class="pop" class:on={s > 2}><path fill="#4ec294" d={mine(184, 108, 296, 78, 26)} /><text x="212" y="156">{copy('Ada! Nak saiz apa?', 'We do! What size?')}</text></g>
			<g class="pop" class:on={s > 3}><path fill="#fff" d={bub(0, 206, 206, 78, 26)} /><text x="28" y="254">{copy('Saiz M ya', 'Size M please')}</text></g>
		</svg>
	{:else if topic === 'plan'}
		<svg viewBox="0 0 420 300" aria-hidden="true">
			<path class="bar" d={bar(196, 196, 320, 104)} /><path class="bar" d={bar(330, 116, 320, 104)} /><path fill="#d4af37" d={bar(470, 10, 320, 104)} />
		</svg>
	{:else}
		<svg viewBox="0 0 470 330" aria-hidden="true">
			{#each [0, 1, 2] as i (i)}<path class="step" class:lit={i + 1 === n} d={bar(190 + i * 138, 206 - i * 92, 350, 118)} /><text class="num" x={96 + i * 138} y="316" text-anchor="middle">{i + 1}</text>{/each}
		</svg>
	{/if}
</div>

<style>
	svg { display: block; width: 100%; height: auto; overflow: visible; }
	text { font: 700 26px var(--serif); letter-spacing: -0.03em; fill: #0a0f0d; }
	.who path, .who circle { transition: fill 0.35s ease; }
	.who path { fill: #189f77; } .who :is(circle, .b) { fill: #0c5f48; }
	.who.on path { fill: #4ec294; } .who.on :is(circle, .b) { fill: #0a0f0d; }
	.h { font-size: 28px; }
	.name { font: 600 24px var(--sans); }
	.row { opacity: 0; translate: -46px 0; transition: opacity 0.25s ease, translate 0.5s var(--ease-out); }
	.row.on { opacity: 1; translate: 0; }
	.msg path:first-child { fill: #189f77; transition: fill 0.35s ease; }
	.msg text { font-size: 30px; fill: #fff; transition: fill 0.35s ease; }
	.msg.on path:first-child { fill: #fff; } .msg.on text { fill: #0a0f0d; }
	.msg .tick { fill: none; stroke: #189f77; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity 0.3s ease; }
	.msg.on .tick { opacity: 1; }
	.pop { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; scale: 0.8; transition: opacity 0.15s ease, scale 0.45s cubic-bezier(0.3, 1.5, 0.5, 1); }
	.pop.on { opacity: 1; scale: 1; }
	.pop circle { fill: #fff; }
	.bar { fill: var(--bar, #0c5f48); }
	.step { fill: #189f77; } .step.lit { fill: #fff; }
	.num { font-size: 34px; fill: #0c5f48; }
	@media (prefers-reduced-motion: reduce) { .art * { transition: none !important; } }
</style>
