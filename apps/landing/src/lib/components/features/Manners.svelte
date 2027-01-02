<script lang="ts">
	import { copy } from '$lib/components/course/copy';
	import Clock from '$lib/components/home/Clock.svelte';
	import { Loop } from '$lib/components/home/loop.svelte';

	// Each rule plays as before and after. All four follow the product's own tutorials.
	const loop = new Loop([2400, 3600]);
	let done = $derived(loop.step === 1);
</script>

<div class="rules" class:done use:loop.watch>
	<article class="draft">
		<div class="say">
			<h3>{copy('Anda semak dulu.', 'You check first.')}</h3>
			<p>{copy('Kempen yang AI sediakan masuk sebagai draf. Ia hanya berjalan selepas anda tekan Aktif.', 'Campaigns prepared by AI arrive as drafts. They only run after you press Active.')}</p>
		</div>
		<div class="paper" aria-hidden="true"><b>{copy('Kempen hujung minggu', 'Weekend campaign')}</b><i></i><i></i><i></i><span class="toggle"><em>{copy('Draf', 'Draft')}</em><em>{copy('Aktif', 'Active')}</em></span></div>
	</article>

	<article class="quiet">
		<div class="say">
			<h3>{copy('Orang balas, ia berhenti.', 'They reply, it stops.')}</h3>
			<p>{copy('Mesej susulan seterusnya dibatalkan sebaik prospek menjawab.', 'The next follow-up is dropped as soon as the prospect answers.')}</p>
		</div>
		<div class="thread" aria-hidden="true">
			<span>{copy('Hari 1', 'Day 1')}</span><span>{copy('Hari 3', 'Day 3')}</span><span class="them">{copy('Ya, saya berminat', 'Yes, I’m interested')}</span><span class="off">{copy('Hari 7', 'Day 7')}</span>
		</div>
	</article>

	<article class="night">
		<div class="say">
			<h3>{copy('Tengah malam, ia tunggu.', 'At midnight, it waits.')}</h3>
			<p>{copy('Tetapkan jam hantar. Susulan yang jatuh pada waktu malam disimpan sampai pagi.', 'Set the sending hours. Follow-ups due at night are held until morning.')}</p>
		</div>
		<div class="hold" aria-hidden="true"><div><Clock hours={done ? 9 : 0} face="#fff" /></div><span>{copy('Masih berminat?', 'Still interested?')}</span></div>
	</article>

	<article class="hand">
		<div class="say">
			<h3>{copy('Tak tahu, ia panggil anda.', 'If it doesn’t know, it calls you.')}</h3>
			<p>{copy('Komplen dan soalan di luar pengetahuannya diserahkan kepada anda atau admin.', 'Complaints and questions beyond its knowledge are handed to you or an admin.')}</p>
		</div>
		<div class="pass" aria-hidden="true"><span>{copy('Saya nak bercakap dengan orang', 'I want to talk to a person')}</span><div class="seat"><b>Agent AI</b><b>{copy('Anda', 'You')}</b></div></div>
	</article>
</div>

<style>
	.rules { display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; }
	article { display: flex; flex-direction: column; justify-content: space-between; gap: 32px; min-height: 400px; overflow: hidden; }
	.draft, .hand { grid-column: span 7; }
	.quiet, .night { grid-column: span 5; }
	.draft { border-radius: clamp(48px, 7vw, 104px) 0 0 0; background: #0c5f48; color: #fff; }
	.quiet { background: #fff; color: #0a0f0d; }
	.night { background: #0a0f0d; color: #fff; }
	.hand { background: #4ec294; color: #0a0f0d; }
	.say { padding: clamp(28px, 3.4vw, 48px) clamp(24px, 3.4vw, 48px) 0; }
	h3 { margin: 0; color: inherit; font: 700 clamp(1.3125rem, 2vw, 1.625rem)/1.15 var(--serif); letter-spacing: -0.025em; }
	p { margin: 12px 0 0; max-width: 30em; }
	span, b { transition: opacity 0.35s ease, translate 0.6s cubic-bezier(0.3, 1.35, 0.5, 1), background-color 0.35s ease, color 0.35s ease, scale 0.5s cubic-bezier(0.3, 1.5, 0.5, 1); }
	.thread span, .hold span, .pass span { width: fit-content; padding: 11px 18px; border-radius: 20px 20px 20px 0; font-weight: 600; line-height: 1.35; }

	.paper { position: relative; align-self: flex-end; display: grid; gap: 13px; width: min(76%, 400px); padding: 30px 32px 36px 44px; border-radius: 72px 0 0 0; background: #fff; color: #0a0f0d; }
	.paper > b { margin-bottom: 4px; font: 700 1.1875rem/1.2 var(--serif); letter-spacing: -0.02em; }
	.paper i { height: 12px; border-radius: 12px 12px 12px 0; background: #e6f4ef; }
	.paper i:nth-of-type(2) { width: 84%; }
	.paper i:nth-of-type(3) { width: 56%; }
	.toggle { position: relative; display: grid; grid-template-columns: 1fr 1fr; width: 190px; margin-top: 10px; padding: 4px; border-radius: 99px; background: #e6f4ef; text-align: center; }
	.toggle::before { content: ''; position: absolute; inset: 4px 50% 4px 4px; border-radius: 99px; background: #0a0f0d; transition: translate 0.45s cubic-bezier(0.3, 1.3, 0.5, 1), background-color 0.3s ease; }
	.done .toggle::before { translate: 100% 0; background: #189f77; }
	.toggle em { position: relative; padding: 8px 0; color: #0c5f48; font-style: normal; font-weight: 600; line-height: 1.3; transition: color 0.3s ease; }
	.toggle em:first-child { color: #fff; }
	.done .toggle em:first-child { color: #0c5f48; }
	.done .toggle em:last-child { color: #0a0f0d; }

	.thread { display: grid; gap: 9px; padding: 0 clamp(24px, 3.4vw, 48px) 40px; }
	.thread span { justify-self: end; border-radius: 20px 20px 0 20px; background: #0c5f48; color: #fff; }
	.thread .them { justify-self: start; border-radius: 20px 20px 20px 0; background: #4ec294; color: #0a0f0d; opacity: 0; translate: 0 14px; }
	.done .thread .them { opacity: 1; translate: none; }
	.done .thread .off { background: transparent; color: #4c5e57; text-decoration: line-through; box-shadow: inset 0 0 0 2px #c9d8d1; }

	.hold { display: flex; align-items: flex-end; gap: 16px; padding: 0 clamp(24px, 3.4vw, 48px) 40px; }
	.hold > div { flex: none; width: 158px; }
	.hold span { margin-bottom: 22px; background: #1d2a25; color: #a9bbb3; }
	.done .hold span { background: #4ec294; color: #0a0f0d; translate: 0 -10px; }

	.pass { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; padding-left: clamp(24px, 3.4vw, 48px); }
	.pass span { margin-bottom: 44px; background: #fff; }
	.seat { position: relative; flex: none; width: min(44%, 260px); height: 170px; margin-right: clamp(24px, 3.4vw, 48px); overflow: hidden; }
	.seat b { position: absolute; inset: 0; display: grid; place-content: center; border-radius: 76px 0 0 0; background: #0c5f48; color: #fff; font: 700 clamp(1.25rem, 2.2vw, 1.75rem)/1 var(--serif); letter-spacing: -0.03em; }
	.seat b:last-child { background: #0a0f0d; translate: 0 101%; }
	.done .seat b:last-child { translate: none; }

	@media (max-width: 860px) {
		article { grid-column: 1 / -1 !important; min-height: 350px; }
	}
	@media (max-width: 560px) { .pass { gap: 12px; } .pass span { font-size: 1rem; } .seat { height: 130px; } .hold > div { width: 126px; } .paper { width: 88%; } }
	@media (prefers-reduced-motion: reduce) { .rules *, .toggle::before { transition: none; } }
</style>
