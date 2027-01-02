<script lang="ts">
	import { copy } from '$lib/components/course/copy';
	import { Loop } from './loop.svelte';
	import Clock from './Clock.svelte';

	// A quiet prospect, a clock that runs for 24 hours, and a reminder written from the last conversation.
	const loop = new Loop([1900, 2300, 1900, 3600]);
	let s = $derived(loop.step);
	let hours = $state(15);

	$effect(() => {
		if (s === 0) hours = 15;
		if (s !== 1) return;
		const start = performance.now();
		let frame = requestAnimationFrame(function run(time) {
			const k = Math.min(1, Math.max(0, (time - start) / 2100));
			hours = 15 + 24 * (k * k * (3 - 2 * k));
			if (k < 1) frame = requestAnimationFrame(run);
		});
		return () => cancelAnimationFrame(frame);
	});
</script>

<div class="demo" use:loop.watch role="img" aria-label={copy('Contoh: prospek senyap 24 jam, kemudian Agent AI menghantar mesej susulan dan prospek membalas.', 'Example: the prospect is quiet for 24 hours, then Agent AI sends a follow-up and the prospect replies.')}>
	<p class="us">{copy('Ini sebut harga untuk 20 orang. Boleh semak dulu ya.', 'Here is the quote for 20 people. Have a look first.')}<small>3:00</small></p>
	<div class="wait" class:run={s === 1}>
		<div><Clock {hours} face="#0c5f48" hand="#fff" /></div>
		<p>{s === 0 ? copy('Prospek senyap', 'The prospect goes quiet') : copy('24 jam tanpa balasan', '24 hours without a reply')}</p>
	</div>
	<p class="us" class:off={s < 2}>{copy('Salam Encik Farid, sebut harga 20 orang semalam dah sempat tengok? Kalau nak ubah menu, beritahu saya.', 'Hi Farid, did you get to see yesterday’s quote for 20? If you want to change the menu, tell me.')}<small>3:00</small></p>
	<p class="them" class:off={s < 3}>{copy('Maaf, sibuk tadi. Ok, kita teruskan.', 'Sorry, busy day. Okay, let us go ahead.')}<small>3:12</small></p>
</div>

<style>
	.demo { display: flex; flex-direction: column; gap: 12px; }
	p { margin: 0; font-size: 1rem; line-height: 1.4; }
	.us, .them { max-width: 80%; padding: 13px 18px; font-weight: 500; transition: opacity 0.2s ease, scale 0.5s var(--ease-out); }
	.us { align-self: flex-end; border-radius: 20px 20px 0 20px; background: #4ec294; color: #0a0f0d; transform-origin: 100% 100%; }
	.them { align-self: flex-start; border-radius: 20px 20px 20px 0; background: #0a0f0d; color: #fff; transform-origin: 0 100%; }
	.off { opacity: 0; scale: 0.75; }
	small { display: block; font-size: 0.875rem; }
	.wait { display: flex; align-items: center; gap: 20px; padding: 6px 0; }
	.wait div { width: 104px; transition: scale 0.5s var(--ease-out); }
	.wait.run div { scale: 1.1; }
	.wait p { font-weight: 600; }
	@media (prefers-reduced-motion: reduce) { .us, .them, .wait div { transition: none; } }
</style>
