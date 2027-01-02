<script lang="ts">
	import { copy, say } from '$lib/components/course/copy';
	import type { TutorialMeta } from '$lib/data/tutorials.ms';
	import { GUIDES } from './guides';

	// Account, number, warm up: nothing else works before these three. Each bar is a link.
	let { list }: { list: TutorialMeta[] } = $props();
	let steps = $derived([1, 2, 3].map((id) => list.find((item) => item.id === id)).filter((item) => item !== undefined));
	let minutes = $derived(steps.reduce((sum, item) => sum + parseInt(item.duration, 10), 0));
	const dots = [[64, 64], [90, 64], [77, 77], [64, 90], [90, 90], [51, 77], [51, 29], [51, 51], [29, 51]];
</script>

<section class="first b-mint" id="mula">
	<div class="wrap">
		<div class="head">
			<h2 class="b-h2">{copy('Hari pertama? Panjat tiga ini dulu.', 'First day? Climb these three first.')}</h2>
			<p class="b-lead">{copy(`Lebih kurang ${minutes} minit membaca, dan nombor anda sedia untuk kempen pertama.`, `About ${minutes} minutes of reading, and your number is ready for its first campaign.`)}</p>
		</div>
		<ol>
			{#each steps as item, i (item.id)}
				<li style="--i:{i}">
					<a href="/tutorials/{item.slug}" title={item.title}>
						<span class="pic" aria-hidden="true">
							{#if i === 0}
								<svg viewBox="0 0 120 120"><path fill="#fff" d="M8 112V40A32 32 0 0 1 40 8h40a32 32 0 0 1 32 32v40a32 32 0 0 1-32 32z" /><circle cx="60" cy="46" r="16" fill="#189f77" /><path fill="#189f77" d="M30 96c0-20 12-28 30-28s30 8 30 28z" /></svg>
							{:else if i === 1}
								<svg viewBox="0 0 120 120"><path fill="#fff" d="M8 112V40A32 32 0 0 1 40 8h40a32 32 0 0 1 32 32v40a32 32 0 0 1-32 32z" />{#each [[24, 24], [68, 24], [24, 68]] as [x, y] (x + '-' + y)}<path fill="none" stroke="#0a0f0d" stroke-width="7" d="M{x + 3.5} {y + 24.500}v-15a6 6 0 0 1 6-6h9a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6z" />{/each}{#each dots as [x, y] (x + '-' + y)}<rect {x} {y} width="9" height="9" rx="2.5" fill="#0a0f0d" />{/each}</svg>
							{:else}
								<svg viewBox="0 0 120 120"><path fill="#0a0f0d" d="M66 4c0 26 36 36 36 70a42 42 0 0 1-84 0c0-20 9-32 18-41 0 14 5 23 14 23 10-14 4-34 16-52z" /><path fill="#fff" d="M62 58c0 12 16 18 16 34a18 18 0 0 1-36 0c0-14 14-18 20-34z" /></svg>
							{/if}
						</span>
						<span class="text"><strong>{i + 1}. {say(GUIDES[item.id].label)}</strong><span>{say(GUIDES[item.id].note)}</span><small>{item.duration}</small></span>
					</a>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.first { overflow: hidden; padding: clamp(64px, 8vw, 104px) 0 0; }
	.wrap { position: relative; }
	.head { position: absolute; z-index: 1; left: var(--gut); top: 0; width: min(30em, 40%); }
	/* Bars lean 14.3 degrees, so the tallest needs a quarter of its height as room on the right. */
	ol { --h: clamp(650px, 48vw, 690px); display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: end; height: var(--h); margin: 0; padding: 0 calc(var(--h) * 0.2) 0 0; list-style: none; }
	li { --tall: calc(var(--h) * (0.55 + var(--i) * 0.225)); height: var(--tall); }
	a { position: relative; display: block; height: 100%; color: #fff; }
	a::before { content: ''; position: absolute; inset: 0 0 -20px; border-radius: clamp(64px, 7vw, 100px) 0 0 0; background: #0c5f48; transform: skewX(-14.3deg); transform-origin: 0 100%; transition: translate 0.45s var(--ease-out); }
	li:nth-child(2) a::before { background: #189f77; }
	li:nth-child(3) a::before { background: #4ec294; }
	li:nth-child(3) a { color: #0a0f0d; }
	.pic { position: absolute; top: calc(26px + var(--i) * 14px); left: calc((var(--tall) - 110px) * 0.2549 + 40px); width: calc(88px + var(--i) * 34px); transition: translate 0.45s var(--ease-out); }
	@media (hover: hover) { a:hover::before, a:hover .pic { translate: 4px -16px; } }
	.text { position: absolute; left: clamp(76px, 6.4vw, 90px); right: 20px; bottom: 30px; }
	strong { display: block; font: 700 clamp(1.25rem, 1.8vw, 1.625rem)/1.15 var(--serif); letter-spacing: -0.025em; text-wrap: balance; }
	a:hover strong { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	.text span { display: block; margin-top: 8px; font-weight: 600; font-size: 1.1875rem; line-height: 1.35; }
	small { display: block; margin-top: 10px; font-weight: 600; font-size: 1.1875rem; }

	@media (max-width: 1080px) {
		.head { position: static; width: auto; margin-bottom: 32px; }
		ol { grid-template-columns: minmax(0, 1fr); gap: 10px; height: auto; padding: 0; }
		li { height: auto; margin-right: calc((2 - var(--i)) * 7%); }
		li:last-child { margin-right: calc(var(--gut) * -1); }
		a { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 28px 24px 28px 34px; }
		a::before { inset: 0; border-radius: 56px 0 0 0; transform: none; }
		a:hover::before, a:hover .pic { translate: none; }
		.pic, .text { position: relative; inset: auto; }
		.pic { order: 2; width: clamp(64px, 18vw, 96px); }
	}
	@media (prefers-reduced-motion: reduce) { a::before, .pic { transition: none; } }
</style>
