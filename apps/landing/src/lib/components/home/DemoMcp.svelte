<script lang="ts">
	import { copy } from '$lib/components/course/copy';
	import { Loop } from './loop.svelte';

	// Voice note in any MCP app, then the campaign appears in Wajom as a draft, then the leader turns it on.
	const loop = new Loop([500, 2400, 1700, 2600, 3600]);
	let s = $derived(loop.step);
	// Each round plays in another app.
	let apps = $derived(['Claude', 'ChatGPT', copy('AI lain', 'Other AI')]);
	let round = $state(0);
	let last = 0;
	$effect(() => {
		const step = loop.step;
		if (step < last) round++;
		last = step;
	});
	const wave = [10, 18, 30, 22, 38, 26, 14, 32, 40, 24, 16, 34, 28, 12, 22, 36, 20, 30, 14, 24, 10];
	const days = [1, 2, 3, 4, 5];
</script>

<div class="demo" use:loop.watch role="img" aria-label={copy('Contoh: voice note di Claude atau ChatGPT menjadi kempen lima hari dalam Wajom, sebagai draf untuk disemak.', 'Example: a voice note in Claude or ChatGPT becomes a five-day campaign in Wajom, as a draft to review.')}>
	<div class="gpt">
		<ul class="apps">{#each apps as app, i (i)}<li class:now={i === round % apps.length}>{app}</li>{/each}</ul>
		<div class="voice" class:on={s >= 1} class:live={s === 1}>
			<div class="wave">{#each wave as h, i (i)}<i style="height:{h}px; --i:{i}"></i>{/each}<span>0:07</span></div>
			<p>{copy('“Prospek yang tanya pakej minggu ni, follow-up 5 hari, pukul 9 pagi.”', '“Follow up this week’s package enquiries for 5 days, at 9 am.”')}</p>
		</div>
		<p class="reply" class:on={s >= 2}>{copy('Siap. Saya dah masukkan 5 mesej ke Wajom sebagai draf.', 'Done. I have added 5 messages to Wajom as a draft.')}</p>
	</div>
	<div class="link" class:on={s >= 2} aria-hidden="true"><b>MCP</b><i></i><i></i><i></i></div>
	<div class="wajom" class:on={s >= 2}>
		<h4>{copy('Follow-up prospek pakej', 'Package follow-up')}<span class:live={s >= 4}>{s >= 4 ? copy('Aktif', 'Active') : copy('Draf', 'Draft')}</span></h4>
		<ol>{#each days as d (d)}<li class:on={s >= 3} style="--i:{d}">{copy('Hari', 'Day')} {d}<span>9:00</span></li>{/each}</ol>
	</div>
</div>

<style>
	.demo { display: grid; grid-template-columns: minmax(0, 1fr) 72px minmax(0, 0.85fr); align-items: center; }
	h4 { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 0 0 14px; font: 600 1rem/1.3 var(--sans); }
	.gpt { display: grid; gap: 12px; }
	.apps { display: flex; gap: 4px; margin: 0; padding: 0; list-style: none; }
	.apps li { padding: 5px 12px; border-radius: 14px 14px 14px 0; color: #c9d6d0; white-space: nowrap; font-weight: 600; font-size: 0.9375rem; line-height: 1.4; transition: background-color 0.3s ease, color 0.3s ease; }
	.apps .now { background: #fff; color: #0a0f0d; }
	.voice, .reply { opacity: 0; scale: 0.85; transform-origin: 100% 100%; transition: opacity 0.2s ease, scale 0.5s var(--ease-out); }
	.voice.on, .reply.on { opacity: 1; scale: 1; }
	.voice { padding: 16px 18px; border-radius: 20px 20px 0 20px; background: #fff; color: #0a0f0d; }
	.wave { display: flex; align-items: center; gap: 3px; height: 42px; }
	.wave i { width: 4px; border-radius: 2px; background: #189f77; }
	.live .wave i { animation: talk 0.5s ease-in-out calc(var(--i) * -70ms) infinite alternate; }
	@keyframes talk { from { scale: 1 0.35; } }
	.wave span { margin-left: auto; font-size: 0.9375rem; font-variant-numeric: tabular-nums; }
	p { margin: 0; font-size: 1rem; line-height: 1.4; }
	.voice p { margin-top: 8px; font-weight: 600; }
	.reply { padding: 13px 18px; border-radius: 20px 20px 20px 0; background: #1d2a25; transform-origin: 0 100%; }
	.link { position: relative; display: flex; justify-content: center; gap: 8px; }
	.link b { position: absolute; bottom: 18px; color: #4ec294; font-size: 1rem; }
	.link i { width: 9px; height: 20px; border-radius: 6px 0 0 0; background: #24342e; transform: skewX(-14.3deg); }
	.link.on i { animation: pass 0.9s ease-in-out infinite; }
	.link.on i:nth-of-type(2) { animation-delay: 0.15s; }
	.link.on i:nth-of-type(3) { animation-delay: 0.3s; }
	@keyframes pass { 30% { background: #4ec294; } }
	.wajom { padding: 22px 22px 24px; border-radius: 48px 0 0 0; background: #4ec294; color: #0a0f0d; opacity: 0.85; transition: opacity 0.4s ease; }
	.wajom.on { opacity: 1; }
	.wajom h4 { padding-left: 14px; }
	h4 span { padding: 4px 12px; border-radius: 99px; background: #fff; font-size: 0.9375rem; transition: background-color 0.3s ease, color 0.3s ease; }
	h4 span.live { background: #0a0f0d; color: #fff; }
	ol { display: grid; gap: 7px; margin: 0; padding: 0; list-style: none; }
	ol li { display: flex; justify-content: space-between; padding: 9px 16px; border-radius: 14px 14px 14px 0; background: #fff; font-weight: 600; font-size: 1rem; line-height: 1.3; opacity: 0; translate: -26px 0; transition: opacity 0.2s ease, translate 0.5s var(--ease-out); }
	ol li.on { opacity: 1; translate: none; transition-delay: calc(var(--i) * 130ms); }
	ol li span { font-weight: 500; }
	@media (max-width: 620px) { .demo { grid-template-columns: minmax(0, 1fr); } .link { padding: 40px 0 16px; } .link b { bottom: 42px; } ol li { padding-block: 7px; } }
	@media (prefers-reduced-motion: reduce) { .demo * { transition: none !important; animation: none !important; } }
</style>
