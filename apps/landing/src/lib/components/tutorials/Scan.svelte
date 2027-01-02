<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// Guide 2 acted out: what the instruction says, and what happens on the screen.
	const loop = new Loop([2400, 2600, 2200, 4200]);
	let s = $derived(loop.step);
	const says: Pair[] = [
		['Tekan New WhatsApp', 'Press New WhatsApp'],
		['Buka WhatsApp di telefon', 'Open WhatsApp on your phone'],
		['Scan kod QR', 'Scan the QR code'],
		['Siap, nombor bersambung!', 'Done, you’re connected!']
	];
	const qr = Array.from({ length: 121 }, (_, i) => {
		const x = i % 11, y = Math.floor(i / 11);
		// The three corner squares are drawn on top, with a clear ring around them.
		if ((x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6)) return false;
		return ((x * 31 + y * 17 + x * y * 7 + ((x * x) ^ (y * 5))) % 9) < 5;
	});
</script>

<div class="scan s{s}" use:loop.watch role="img" aria-label={copy('Contoh tutorial: tekan New WhatsApp, buka WhatsApp di telefon, scan kod QR, dan nombor anda bersambung.', 'A sample tutorial: press New WhatsApp, open WhatsApp on your phone, scan the QR code, and your number is connected.')}>
	<div class="window">
		<div class="bar"><i></i><i></i><i></i></div>
		<div class="stage">
			<span class="new">New WhatsApp</span>
			<div class="code">
				{#each qr as on, i (i)}<i class:on></i>{/each}
				<b class="a"></b><b class="b"></b><b class="c"></b>
				<em></em>
			</div>
		</div>
	</div>
	<div class="phone">
		<div class="screen">
			<svg class="frame" viewBox="0 0 88 88"><path d="M4 24V4H24M64 4H84V24M84 64V84H64M24 84H4V64" /><path class="seen" d="M24 64V36a12 12 0 0 1 12-12h16a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12z" /></svg>
			<div class="ok"><svg viewBox="0 0 60 60"><path d="M16 32l10 10 19-23" /></svg><span>{copy('Bersambung', 'Connected')}</span></div>
		</div>
	</div>
	{#key s}<p class="say"><span>{s + 1}</span>{say(says[s])}</p>{/key}
</div>

<style>
	.scan { position: relative; width: 100%; aspect-ratio: 100 / 98; container-type: inline-size; color: #0a0f0d; }
	.window { position: absolute; left: 2cqw; top: 15cqw; right: -30cqw; bottom: 0; border-radius: 17cqw 0 0 0; background: #0c5f48; }
	.bar { display: flex; gap: 1.6cqw; padding: 5cqw 0 0 16cqw; }
	.bar i { width: 2.3cqw; height: 4.4cqw; border-radius: 1.4cqw 0 0 0; background: #189f77; transform: skewX(-14.3deg); }
	.stage { position: absolute; left: 9cqw; top: 15cqw; width: 53cqw; bottom: 0; border-radius: 8cqw 8cqw 0 0; background: #e6f4ef; }

	.new { position: absolute; left: 50%; top: 50%; translate: -50% -50%; display: grid; place-items: center; height: 11cqw; padding: 0 5cqw; border-radius: 99px; background: #0c5f48; color: #fff; font: 700 clamp(0.9375rem, 3.8cqw, 1.625rem)/1 var(--sans); white-space: nowrap; transition: scale 0.35s var(--ease-out), opacity 0.25s ease; }
	.new::after { content: ''; position: absolute; inset: -1.6cqw; border: 0.7cqw solid #0a0f0d; border-radius: inherit; animation: press 1.2s ease-in-out infinite; }
	.scan:not(.s0) .new { scale: 0.6; opacity: 0; }
	@keyframes press { 50% { inset: -3cqw; } }

	.code { position: absolute; left: 6cqw; top: 6.5cqw; display: grid; grid-template-columns: repeat(11, 1fr); gap: 0.5cqw; width: 41cqw; height: 41cqw; transition: scale 0.5s var(--ease-out), opacity 0.3s ease; transform-origin: 50% 50%; }
	.s0 .code { scale: 0.7; opacity: 0; }
	.code i { border-radius: 0.9cqw 0.9cqw 0.9cqw 0; }
	.code i.on { background: #0a0f0d; }
	.code b { position: absolute; width: 12.6cqw; height: 12.6cqw; border: 2.4cqw solid #0a0f0d; border-radius: 3.4cqw 3.4cqw 3.4cqw 0; }
	.code b::after { content: ''; position: absolute; inset: 1.5cqw; border-radius: 1.5cqw 1.5cqw 1.5cqw 0; background: #189f77; }
	.code .a { left: 0; top: 0; } .code .b { right: 0; top: 0; } .code .c { left: 0; bottom: 0; }
	.code em { position: absolute; left: -3cqw; right: -3cqw; top: 0; height: 1.2cqw; border-radius: 9px; background: #189f77; opacity: 0; }
	.s2 .code em { opacity: 1; animation: sweep 1.1s ease-in-out 2 alternate; }
	@keyframes sweep { to { top: 40cqw; } }

	.phone { position: absolute; right: 1cqw; bottom: -6cqw; width: 37cqw; height: 66cqw; padding: 2.2cqw 2.2cqw 0; border-radius: 7cqw 7cqw 0 0; background: #0a0f0d; transition: translate 0.7s cubic-bezier(0.3, 1.25, 0.5, 1); }
	.s0 .phone { translate: 0 62cqw; }
	.screen { position: relative; height: 100%; overflow: hidden; border-radius: 5cqw 5cqw 0 0; background: #fff; transition: background-color 0.4s ease; }
	.s3 .screen { background: #189f77; }
	.frame { position: absolute; left: 50%; top: 14cqw; width: 22cqw; height: 22cqw; translate: -50% 0; fill: none; stroke: #0c5f48; stroke-width: 6; transition: opacity 0.2s ease; }
	.frame .seen { stroke: #4ec294; stroke-width: 9; }
	.s3 .frame { opacity: 0; }
	.ok { position: absolute; inset: 13cqw 0 auto; display: grid; justify-items: center; gap: 3cqw; color: #fff; opacity: 0; scale: 0.7; transition: opacity 0.2s ease, scale 0.55s cubic-bezier(0.3, 1.6, 0.5, 1); }
	.s3 .ok { opacity: 1; scale: 1; }
	.ok svg { width: 19cqw; height: 19cqw; border-radius: 50% 50% 50% 0; background: #fff; fill: none; stroke: #0c5f48; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
	.ok span { font: 700 clamp(0.9375rem, 4.3cqw, 1.625rem)/1.1 var(--serif); letter-spacing: -0.03em; }

	.say { position: absolute; z-index: 2; left: 9cqw; bottom: 86cqw; display: flex; align-items: center; gap: 2.4cqw; width: max-content; margin: 0; padding: 2.4cqw 4.6cqw 2.4cqw 2.4cqw; border-radius: 6cqw 6cqw 6cqw 0; background: #0a0f0d; color: #fff; font: 700 clamp(1.0625rem, 4.1cqw, 1.625rem)/1.15 var(--serif); letter-spacing: -0.025em; transform-origin: 0 100%; animation: land 0.5s cubic-bezier(0.3, 1.5, 0.5, 1); }
	.say span { display: grid; place-items: center; width: 7.4cqw; height: 7.4cqw; border-radius: 50% 50% 50% 0; background: #4ec294; color: #0a0f0d; }
	@keyframes land { from { opacity: 0; scale: 0.8; rotate: -3deg; } }
	@media (prefers-reduced-motion: reduce) { .scan * , .new::after { animation: none !important; transition: none !important; } }
</style>
