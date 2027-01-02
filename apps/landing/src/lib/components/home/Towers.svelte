<script lang="ts">
	import { bar } from '../brand/bar';

	// The logo's three bars as towers. Each window is a chat bubble that lights up once `lit` passes it.
	let { lit = 1 }: { lit?: number } = $props();

	const SLOPE = 0.2554;
	const WIDTH = 190;
	const GROUND = 660;
	const towers = [
		{ right: 256, top: 372 },
		{ right: 506, top: 222 },
		{ right: 759, top: 62 }
	];

	// Fixed pseudo-random order, so the server and the browser draw the same night.
	const order = (n: number) => ((n * 61 + 17) % 97) / 97;
	let n = 0;
	const drawn = towers.map(({ right, top }) => {
		const height = GROUND - top;
		const windows: { x: number; y: number; at: number; white: boolean }[] = [];
		for (let row = 0; 26 + row * 48 < height - 60; row++) {
			for (let col = 0; col < 3; col++) {
				const up = 26 + row * 48;
				if (col < 2 && up > height - (col ? 92 : 150)) continue;
				n++;
				windows.push({ x: 23 + col * 51, y: -up - 27, at: 0.06 + order(n) * 0.86, white: n % 4 === 0 });
			}
		}
		return { d: bar(right, top, GROUND, WIDTH), x: right - WIDTH - SLOPE * height, windows };
	});
</script>

<svg class="towers" viewBox="0 0 760 660" aria-hidden="true">
	{#each drawn as tower (tower.x)}
		<g class="tower">
			<path d={tower.d} fill="#0c5f48" />
			<g transform="translate({tower.x} {GROUND}) skewX(-14.33)">
				{#each tower.windows as w (w.x + ':' + w.y)}
					<path class="w" class:on={lit > w.at} class:white={w.white} d="M{w.x} {w.y + 27}V{w.y + 9}a9 9 0 0 1 9-9h23a9 9 0 0 1 9 9v9a9 9 0 0 1-9 9z" />
				{/each}
			</g>
		</g>
	{/each}
</svg>

<style>
	svg { display: block; width: 100%; height: auto; overflow: visible; }
	.w { fill: #0a4a39; transition: fill 0.35s ease; }
	.w.on { fill: #4ec294; }
	.w.on.white { fill: #fff; }
	.tower { animation: rise 0.9s var(--ease-out) both; }
	.tower:nth-child(2) { animation-delay: 0.12s; }
	.tower:nth-child(3) { animation-delay: 0.24s; }
	@keyframes rise { from { transform: translate(-25%, 100%); } }
	@media (prefers-reduced-motion: reduce) { .tower { animation: none; } .w { transition: none; } }
</style>
