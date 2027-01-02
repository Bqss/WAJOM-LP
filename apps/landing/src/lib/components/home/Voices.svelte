<script lang="ts">
	import { onMount } from 'svelte';
	import { copy } from '$lib/components/course/copy';
	import { t } from '$lib/i18n.svelte';

	let { metrics }: { metrics: { pre: string; value: number; suffix: string; label: string }[] } = $props();

	const voices = [
		{ big: '300%', quote: 'Dulu 4 jam sehari untuk follow-up. Sekarang sistem buat semua, saya fokus coaching. Income naik 300% dalam 6 bulan.', name: 'Ahmad Syafiq', role: 'Team Leader, Kuala Lumpur' },
		{ big: '250%', quote: 'Team saya tak konsisten follow-up. Sekarang semua guna sistem sama, conversion naik 250%.', name: 'Siti Hajar', role: 'Network Leader, Johor Bahru' },
		{ big: '2 bulan', quote: 'Balik modal dalam 2 bulan. Sekarang saya fokus strategi dan scaling, bukan kerja admin.', name: 'Muhammad Rizal', role: 'Business Owner, Penang' }
	];

	// Each message types for a moment, then lands, as it scrolls into view.
	let stage = $state(voices.map(() => 2));
	let list: HTMLElement;
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const timers: ReturnType<typeof setTimeout>[] = [];
		const items = [...list.children];
		stage = voices.map(() => 0);
		const seen = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const i = items.indexOf(entry.target);
				seen.unobserve(entry.target);
				stage[i] = 1;
				timers.push(setTimeout(() => (stage[i] = 2), 900));
			}
		}, { threshold: 0.35 });
		items.forEach((item) => seen.observe(item));
		return () => {
			seen.disconnect();
			timers.forEach(clearTimeout);
		};
	});
</script>

<section class="b-sec b-deep" id="testimoni">
	<div class="wrap">
		<div class="side">
			<h2 class="b-h2">{t('home.testimonialsTitle')}</h2>
			<dl aria-label={copy('Ringkasan Wajom', 'Wajom at a glance')}>
				{#each metrics as m (m.label)}<div><dt>{m.label}</dt><dd>{m.pre}{m.value}{m.suffix}</dd></div>{/each}
			</dl>
		</div>
		<ul bind:this={list}>
			{#each voices as v, i (v.name)}
				<li class:wait={stage[i] === 0} class:typing={stage[i] === 1}>
					<span class="face" aria-hidden="true">{v.name.split(' ').map((w) => w[0]).join('')}</span>
					<figure>
						<div class="dots" aria-hidden="true"><i></i><i></i><i></i></div>
						<blockquote lang="ms"><strong aria-hidden="true">{v.big}</strong>{v.quote}</blockquote>
						<figcaption><b>{v.name}</b>, {v.role}</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.b-deep { overflow: clip; }
	.wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: clamp(40px, 6vw, 96px); align-items: start; }
	.side { position: sticky; top: calc(var(--nav-h) + 48px); }
	dl { display: grid; grid-template-columns: 1fr 1fr; gap: 26px 20px; margin: 36px 0 0; }
	dl div { display: flex; flex-direction: column-reverse; justify-content: flex-end; }
	dt { line-height: 1.4; }
	dd { margin: 0; color: #4ec294; font: 700 1.75rem/1.15 var(--serif); letter-spacing: -0.03em; }
	.wrap > ul { display: grid; gap: 28px; margin: 0; padding: 0; list-style: none; }
	li { display: flex; align-items: flex-end; gap: 14px; width: min(100%, 590px); }
	li:nth-child(even) { flex-direction: row-reverse; justify-self: end; }
	.face { display: grid; flex: none; place-items: center; width: 52px; height: 52px; margin-bottom: 36px; border-radius: 50% 50% 50% 0; background: #0a0f0d; font: 700 1.125rem/1 var(--serif); }
	li:nth-child(even) .face { border-radius: 50% 50% 0 50%; }
	figure { position: relative; flex: 1; margin: 0; }
	blockquote { margin: 0; padding: 30px 34px 32px; border-radius: 34px 34px 34px 0; background: #fff; color: #0a0f0d; font-weight: 500; font-size: 1.0625rem; line-height: 1.5; transform-origin: 0 100%; transition: opacity 0.2s ease, scale 0.6s var(--ease-out); }
	li:nth-child(even) blockquote { border-radius: 34px 34px 0 34px; background: #4ec294; transform-origin: 100% 100%; }
	li:nth-child(3) blockquote { background: #e6f4ef; }
	strong { display: block; margin-bottom: 12px; color: #0c5f48; font: 700 clamp(2.5rem, 4.6vw, 3.75rem)/0.95 var(--serif); letter-spacing: -0.045em; }
	li:nth-child(even) strong { color: inherit; }
	figcaption { margin-top: 12px; }
	li:nth-child(even) figcaption { text-align: right; }
	figcaption, .face { transition: opacity 0.3s ease; }
	.dots { position: absolute; left: 0; bottom: 38px; display: flex; gap: 7px; padding: 20px 22px; border-radius: 22px 22px 22px 0; background: #fff; opacity: 0; }
	li:nth-child(even) .dots { right: 0; left: auto; border-radius: 22px 22px 0 22px; }
	.dots i { width: 9px; height: 9px; border-radius: 50%; background: #0c5f48; animation: dot 0.8s ease-in-out infinite; }
	.dots i:nth-child(2) { animation-delay: 0.13s; }
	.dots i:nth-child(3) { animation-delay: 0.26s; }
	@keyframes dot { 50% { translate: 0 -6px; } }
	.typing .dots { opacity: 1; }
	:is(.wait, .typing) blockquote { opacity: 0; scale: 0.6; }
	:is(.wait, .typing) figcaption, .wait .face { opacity: 0; }
	@media (max-width: 860px) { .wrap { grid-template-columns: minmax(0, 1fr); } .side { position: static; } dl { grid-template-columns: repeat(4, 1fr); } }
	@media (max-width: 620px) { dl { grid-template-columns: 1fr 1fr; } blockquote { padding: 24px 24px 26px; } .face { width: 42px; height: 42px; font-size: 1rem; } li { gap: 10px; } }
	@media (prefers-reduced-motion: reduce) { .dots { display: none; } blockquote { transition: none; } }
</style>
