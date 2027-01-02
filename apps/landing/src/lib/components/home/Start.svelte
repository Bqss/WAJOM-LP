<script lang="ts">
	import { copy } from '$lib/components/course/copy';
	import { TRIAL_URL } from '$lib/data/course';
	import { Loop } from './loop.svelte';

	// Scan, write, switch on. The three pictures take turns.
	const loop = new Loop([700, 2200, 2400, 3200]);
	let s = $derived(loop.step);
	const qr = Array.from({ length: 81 }, (_, i) => {
		const x = i % 9, y = Math.floor(i / 9);
		const corner = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
		return corner || (i * 7 + y * 3) % 5 < 2;
	});
</script>

<section class="b-sec b-mint" id="mula">
	<div class="wrap">
		<div class="head">
			<h2 class="b-h2">{copy('Mula dalam tiga langkah.', 'Get started in three steps.')}</h2>
			<a class="b-btn" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
		</div>
		<ol use:loop.watch>
			<li class:on={s >= 1}>
				<div class="pic"><div class="qr">{#each qr as q, i (i)}<i class:fill={q} style="--i:{(i * 13) % 27}"></i>{/each}</div></div>
				<h3>{copy('1. Imbas kod QR', '1. Scan the QR code')}</h3>
				<p>{copy('Sambungkan nombor WhatsApp anda, macam log masuk WhatsApp Web.', 'Connect your WhatsApp number, just like logging in to WhatsApp Web.')}</p>
			</li>
			<li class:on={s >= 2}>
				<div class="pic"><p class="msg"><span>{copy('Salam [nama], terima kasih berminat. Boleh saya bantu?', 'Hi [name], thanks for your interest. How can I help?')}</span></p></div>
				<h3>{copy('2. Tulis mesej anda', '2. Write your messages')}</h3>
				<p>{copy('Susun langkah follow-up, atau cakap sahaja dan biar AI anda tulis melalui MCP.', 'Lay out the follow-up steps, or just speak and let your AI write them through MCP.')}</p>
			</li>
			<li class:on={s >= 3}>
				<div class="pic"><span class="toggle"><i></i></span></div>
				<h3>{copy('3. Hidupkan', '3. Switch it on')}</h3>
				<p>{copy('Tekan Aktif. Setiap prospek baru terus masuk ke jadual anda.', 'Press Active. Every new prospect goes straight onto your schedule.')}</p>
			</li>
		</ol>
	</div>
</section>

<style>
	.head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 48px; margin-bottom: clamp(32px, 4vw, 48px); }
	ol { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; margin: 0; padding: 0; list-style: none; }
	.pic { display: grid; place-items: center; height: 250px; border-radius: 48px 0 0 0; background: #0c5f48; }
	li:nth-child(2) .pic { background: #4ec294; }
	li:nth-child(3) .pic { background: #0a0f0d; }
	h3 { margin: 22px 0 6px; font: 700 1.25rem/1.2 var(--serif); letter-spacing: -0.02em; }
	li > p { margin: 0; max-width: 24em; color: var(--ink-2); line-height: 1.5; }
	.qr { display: grid; grid-template-columns: repeat(9, 15px); gap: 3px; padding: 15px; border-radius: 20px 20px 20px 0; background: #fff; }
	.qr i { width: 15px; height: 15px; border-radius: 4px 4px 4px 0; scale: 0; transition: scale 0.35s var(--ease-out); }
	.qr i.fill { background: #0a0f0d; }
	.on .qr i { scale: 1; transition-delay: calc(var(--i) * 32ms); }
	.msg { width: 245px; min-height: 98px; margin: 0; padding: 15px 18px; border-radius: 20px 20px 0 20px; background: #fff; color: #0a0f0d; font-weight: 600; line-height: 1.4; }
	.msg span { display: inline; color: transparent; background: linear-gradient(#0a0f0d, #0a0f0d) no-repeat 0 0 / 0 100%; -webkit-background-clip: text; background-clip: text; transition: background-size 0.3s ease; }
	.on .msg span { background-size: 100% 100%; transition: background-size 1.5s linear; }
	.toggle { display: block; width: 168px; height: 90px; padding: 11px; border-radius: 99px; background: #2b3b35; transition: background-color 0.4s ease; }
	.toggle i { display: block; width: 68px; height: 68px; border-radius: 50% 50% 50% 0; background: #fff; transition: translate 0.55s var(--ease-out); }
	.on .toggle { background: #189f77; }
	.on .toggle i { translate: 78px 0; }
	@media (max-width: 860px) { ol { grid-template-columns: minmax(0, 1fr); gap: 36px; } .pic { height: 210px; } }
	@media (prefers-reduced-motion: reduce) { ol * { transition: none !important; } }
</style>
