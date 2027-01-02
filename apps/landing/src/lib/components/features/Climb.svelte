<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// One prospect hops up the logo's bars, from the first hello to a payment.
	const loop = new Loop([2000, 2300, 2300, 3200]);
	let s = $derived(loop.step);
	const steps: { name: Pair; says: Pair; wajom: Pair }[] = [
		{ name: ['Masuk', 'Arrives'], says: ['Hi, berapa harga?', 'Hi, how much?'], wajom: ['Nombor disimpan', 'Number saved'] },
		{ name: ['Dijawab', 'Answered'], says: ['Mahal juga ya', 'Bit pricey'], wajom: ['Chat AI menjawab', 'Chat AI replies'] },
		{ name: ['Disusul', 'Followed up'], says: ['Nanti saya fikir', 'Let me think'], wajom: ['Susulan hari ketiga', 'Day three follow-up'] },
		{ name: ['Bayar', 'Pays'], says: ['Okay, dah bayar!', 'Okay, I’ve paid!'], wajom: ['Masuk list pelanggan', 'Added to customers'] }
	];
</script>

<div class="climb" use:loop.watch role="img" aria-label={copy('Seorang prospek naik empat langkah: masuk, dijawab, disusul, kemudian bayar.', 'A prospect climbs four steps: arrives, answered, followed up, then pays.')}>
	{#each steps as step, i (i)}
		<div class="bar" class:on={s >= i} class:now={s === i} style="--i:{i}"><b>{say(step.name)}</b></div>
	{/each}
	<div class="hop" style="--s:{s}" class:right={s > 1}>
		{#key s}<p class:paid={s === 3}>{say(steps[s].says)}<small>{say(steps[s].wajom)}</small></p>{/key}
	</div>
</div>

<style>
	.climb { --h: 16%; position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.6%; align-items: end; aspect-ratio: 100 / 92; margin-right: 11%; container-type: inline-size; }
	.bar { position: relative; height: calc(25% + var(--i) * var(--h)); border-radius: 11cqw 0 0 0; background: #0c5f48; transform: skewX(-14.3deg); transform-origin: 0 100%; }
	.bar.on { background: #0a0f0d; }
	.bar.now { background: #fff; }
	b { position: absolute; inset: auto 0 4cqw; color: #fff; font: 700 clamp(0.875rem, 3.5cqw, 1.5rem)/1 var(--serif); letter-spacing: -0.03em; text-align: center; transform: skewX(14.3deg) translateX(-0.4cqw); }
	.now b { color: #0c5f48; }
	.hop { position: absolute; left: calc(var(--s) * 25.4% + 13.5% + var(--s) * 3.3%); bottom: calc(25% + var(--s) * var(--h) + 3.5cqw); width: 0; transition: left 0.6s cubic-bezier(0.4, 0, 0.3, 1), bottom 0.6s cubic-bezier(0.3, 1.5, 0.5, 1); }
	p { position: absolute; left: 0; bottom: 0; width: max-content; margin: 0; padding: 3.2cqw 4.4cqw; border-radius: 5cqw 5cqw 5cqw 0; background: #fff; color: #0a0f0d; font: 700 clamp(1.0625rem, 4.5cqw, 2rem)/1.1 var(--serif); letter-spacing: -0.03em; transform-origin: 0 100%; animation: land 0.55s cubic-bezier(0.3, 1.5, 0.5, 1); }
	.right p { left: auto; right: 0; border-radius: 5cqw 5cqw 0 5cqw; transform-origin: 100% 100%; }
	.paid { background: #0a0f0d; color: #fff; }
	small { display: block; margin-top: 1.2cqw; color: #0c5f48; font: 600 clamp(0.875rem, 2.6cqw, 1.125rem)/1.3 var(--sans); letter-spacing: 0; }
	.paid small { color: #4ec294; }
	@keyframes land { from { opacity: 0; scale: 0.75; rotate: -4deg; } }
	@media (prefers-reduced-motion: reduce) { .bar, .hop, b { transition: none; } p { animation: none; } }
</style>
