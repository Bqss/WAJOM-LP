<script lang="ts">
	import { onMount } from 'svelte';
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { LEFT, MIDDLE, RIGHT } from './mark';

	// Our reason, told the way we would tell it on WhatsApp. Each message types, then lands.
	const lines: Pair[] = [
		['Kami nampak ramai leader hebat di Malaysia.', 'We see so many great leaders in Malaysia.'],
		['Tapi hari mereka habis dengan kerja admin yang sama, berulang-ulang.', 'But their days go to the same admin work, over and over.'],
		['Semangat nak bina team tu ada. Yang kurang cuma sistem.', 'The will to build a team is there. What’s missing is a system.'],
		['Jadi kami bina sistem itu.', 'So we built it.']
	];

	let shown = $state(lines.length);
	let list: HTMLElement;
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (list.getBoundingClientRect().top < innerHeight) return;
		let timer: ReturnType<typeof setTimeout>;
		shown = -1;
		const next = () => {
			shown += 1;
			if (shown < lines.length) timer = setTimeout(next, 1150);
		};
		const seen = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			seen.disconnect();
			next();
		}, { rootMargin: '0px 0px -30% 0px' });
		seen.observe(list);
		return () => {
			seen.disconnect();
			clearTimeout(timer);
		};
	});
</script>

<ol bind:this={list}>
	{#each lines as line, i (i)}
		<li class={[`m${i}`, { wait: shown < i, typing: shown === i }]}>
			<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
			<p>{say(line)}</p>
			<svg viewBox="0 0 120 96" aria-hidden="true">
				{#if i === 0}
					{#each [[22, 50, 11, '#4ec294'], [60, 30, 15, '#0c5f48'], [98, 46, 12, '#189f77']] as [x, y, r, c] (x)}
						<g fill={c as string} class="nod" style="--d:{-Number(x) * 20}ms"><circle cx={x} cy={y} {r} /><path d="M{+x - 17} 96V{+y + 34}a17 17 0 0 1 17-17h17V96Z" /></g>
					{/each}
				{:else if i === 1}
					<g class="ring">{#each [0, 1, 2, 3, 4, 5, 6] as n (n)}<path transform="rotate({n * 51.43} 60 48) translate(60 9)" opacity={1 - n * 0.11} fill="#0a0f0d" d="M-10 8V-1A7 7 0 0 1-3-8H3A7 7 0 0 1 3 8Z" />{/each}</g>
				{:else}
					<g transform="translate(5 -2) scale(.17) translate(-231 -240)" class={['w', { built: i === 3 }]}>
						<path fill="#fff" d={LEFT} /><path fill="#fff" d={MIDDLE} />
						<path class="third" d={RIGHT} />
					</g>
				{/if}
			</svg>
		</li>
	{/each}
</ol>

<style>
	ol { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
	li { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) clamp(76px, 9vw, 120px); gap: clamp(16px, 3vw, 40px); align-items: center; min-height: clamp(112px, 12vw, 148px); padding: 20px clamp(20px, 2.4vw, 32px); border-radius: clamp(28px, 3.2vw, 44px) clamp(28px, 3.2vw, 44px) clamp(28px, 3.2vw, 44px) 0; background: #e6f4ef; color: #0a0f0d; transform-origin: 0 100%; transition: scale 0.45s var(--ease-out), opacity 0.2s ease; }
	/* Each message reaches further, leaning like the bars in the logo. */
	.m0 { margin-left: 45%; }
	.m1 { margin-left: 30%; background: #4ec294; }
	.m2 { margin-left: 15%; background: #189f77; color: #fff; }
	.m3 { background: #0c5f48; color: #fff; }
	p { margin: 0; font: 600 clamp(1.1875rem, 1.8vw, 1.5625rem)/1.35 var(--sans); letter-spacing: -0.01em; text-wrap: balance; }
	svg { display: block; width: 100%; height: auto; overflow: visible; }
	.wait { opacity: 0; scale: 0.6; }
	.typing > :not(.dots) { opacity: 0; }
	li > :not(.dots) { transition: opacity 0.3s ease; }
	.dots { position: absolute; left: clamp(20px, 2.4vw, 32px); display: flex; gap: 7px; opacity: 0; }
	.typing .dots { opacity: 1; }
	.dots i { width: 11px; height: 11px; border-radius: 50%; background: currentColor; animation: dot 0.8s ease-in-out infinite alternate; }
	.dots i:nth-child(2) { animation-delay: 0.18s; }
	.dots i:nth-child(3) { animation-delay: 0.36s; }
	@keyframes dot { from { opacity: 0.3; } to { opacity: 1; translate: 0 -4px; } }

	.nod { animation: nod 1.6s ease-in-out var(--d) infinite alternate; }
	@keyframes nod { to { translate: 0 -4px; } }
	.ring { transform-origin: 60px 48px; animation: spin 7s linear infinite; }
	@keyframes spin { to { rotate: 360deg; } }
	.third { fill: none; stroke: #fff; stroke-width: 14; stroke-dasharray: 34 30; }
	.built .third { fill: #4ec294; stroke: none; }
	.m3:not(.wait, .typing) .third { animation: drop 0.8s var(--ease-out); }
	@keyframes drop { from { translate: 90px -340px; } }

	@media (max-width: 860px) { .m0 { margin-left: 12%; } .m1 { margin-left: 8%; } .m2 { margin-left: 4%; } }
	@media (max-width: 560px) { .m0, .m1, .m2 { margin-left: 0; } }
	@media (prefers-reduced-motion: reduce) { li *, li { animation: none !important; transition: none; } }
</style>
