<script lang="ts">
	import { bar } from '$lib/components/brand/bar';
	import { Loop } from '$lib/components/home/loop.svelte';
	import { copy } from './copy';

	// She speaks, the draft arrives, she presses Active.
	const loop = new Loop([500, 3400, 2600, 3600]);
	let s = $derived(loop.step);

	// Bar heights of the voice-note waveform, in percent.
	const wave = [30, 55, 80, 45, 95, 60, 35, 70, 90, 50, 25, 65, 85, 40, 75, 55, 30, 60, 45, 20];
</script>

<!-- Hamizah, a voice note, and the draft it turns into. -->
<div class="flow" use:loop.watch>
	<svg viewBox="0 0 640 680" aria-hidden="true"><path d={bar(620, 40, 680, 440)} fill="#189f77" /></svg>
	<picture style="display: contents">
		<source type="image/avif" srcset="/brand/hamizah-hamdan-1-258.avif" />
		<source type="image/webp" srcset="/brand/hamizah-hamdan-1-258.webp" />
		<img src="/brand/hamizah-hamdan-1.png" alt={copy('Hamizah Hamdan sedang mengajar dengan mikrofon', 'Hamizah Hamdan teaching with a microphone')} width="258" height="478" decoding="async" fetchpriority="high" />
	</picture>
	<div class="voice" class:on={s >= 1} class:live={s === 1} role="img" aria-label={copy('Contoh voice note 18 saat: prospek yang tanya pakej minggu ini, follow-up 5 hari, hantar pukul 9 pagi.', 'Example 18-second voice note: prospects who asked about the package this week, follow up for 5 days, send at 9 am.')}>
		<div><svg class="play" viewBox="0 0 16 16"><path d="M3 1.5v13l11-6.5z" fill="currentColor" /></svg><span class="bars">{#each wave as h, i (i)}<i style="height: {h}%; --i: {i}"></i>{/each}</span><small>0:18</small></div>
		<p>{copy('“Prospek yang tanya pakej minggu ni, follow-up 5 hari. Hantar pukul 9 pagi.”', '“Prospects who asked about the package this week, follow up for 5 days. Send at 9 am.”')}</p>
	</div>
	<div class="draft" class:on={s >= 2} class:active={s >= 3}>
		<strong>{copy('Follow-up prospek', 'Prospect follow-up')}</strong>
		<p>{copy('5 mesej siap ditulis, 9:00 pagi', '5 messages written, 9:00 am')}</p>
		<span><b aria-hidden="true"><i></i></b>{s >= 3 ? copy('Aktif, anda yang tekan', 'Active, switched on by you') : copy('Draf, tunggu anda semak', 'Draft, waiting for your review')}</span>
	</div>
</div>

<style>
	.flow { position: relative; aspect-ratio: 640 / 680; container-type: inline-size; }
	.flow > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
	/* The cut-out is cropped square on its right edge; the clip follows the bar's lean. */
	.flow picture img { position: absolute; right: 12%; bottom: 0; width: auto; height: 84%; clip-path: polygon(0 0, 100% 0, 100% 42%, 83% 100%, 0 100%); }
	.voice, .draft { position: absolute; color: #0a0f0d; line-height: 1.4; }
	.voice { left: 0; top: 33%; width: 49%; padding: 3.4cqw 3.8cqw; border-radius: 24px 24px 0 24px; background: #fff; }
	.voice div { display: flex; align-items: center; gap: 10px; color: #0c5f48; }
	.play { flex: none; width: 18px; height: 18px; }
	.bars { display: flex; flex: 1; align-items: center; gap: 2px; height: 30px; min-width: 0; }
	.bars i { flex: 1; max-width: 4px; border-radius: 2px; background: currentColor; }
	small { font-size: 0.9375rem; font-variant-numeric: tabular-nums; }
	.voice p { margin: 8px 0 0; font-weight: 500; font-size: clamp(0.9375rem, 2.9cqw, 1.125rem); }
	.draft { right: 0; bottom: 7%; width: 47%; padding: 3.4cqw 3.8cqw; border-radius: 24px 24px 24px 0; background: #e6f4ef; }
	.draft strong { font: 700 clamp(1.125rem, 4cqw, 1.5rem)/1.15 var(--serif); letter-spacing: -0.02em; }
	.draft p { margin: 4px 0 10px; font-size: clamp(0.9375rem, 2.9cqw, 1.0625rem); }
	.draft span { color: #0c5f48; font-weight: 600; font-size: clamp(0.9375rem, 2.9cqw, 1.0625rem); }

	.voice, .draft { opacity: 0; scale: 0.7; transform-origin: 100% 100%; transition: opacity 0.2s ease, scale 0.6s cubic-bezier(0.3, 1.5, 0.5, 1), background-color 0.35s ease; }
	.draft { transform-origin: 0 100%; }
	.on { opacity: 1; scale: 1; }
	.live .bars i { animation: talk 0.45s ease-in-out calc(var(--i) * -80ms) infinite alternate; }
	@keyframes talk { from { scale: 1 0.3; } }
	.draft.active { background: #4ec294; }
	.draft span { display: flex; align-items: center; gap: 10px; }
	.draft.active span { color: #0a0f0d; }
	.draft b { flex: none; width: 44px; height: 25px; padding: 3px; border-radius: 99px; background: #b9d2c6; transition: background-color 0.3s ease; }
	.draft b i { display: block; width: 19px; height: 19px; border-radius: 50% 50% 50% 0; background: #fff; transition: translate 0.5s cubic-bezier(0.3, 1.6, 0.5, 1); }
	.active b { background: #0c5f48; }
	.active b i { translate: 19px 0; }
	@media (prefers-reduced-motion: reduce) { .flow * { transition: none; animation: none; } }
</style>
