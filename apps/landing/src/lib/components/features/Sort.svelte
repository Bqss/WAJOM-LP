<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// Every chat stays readable. Wajom answers the repeats one by one while the human ones nudge the leader.
	const loop = new Loop([1300, 1700, 1700, 5200]);
	let s = $derived(loop.step);

	const repeats: { ask: Pair; reply: Pair }[] = [
		{ ask: ['Harga pakej berapa?', 'How much is the package?'], reply: ['Ini senarai harga, sekali dengan link daftar.', 'Here’s the price list, with the sign-up link.'] },
		{ ask: ['Training malam ni pukul berapa?', 'What time is training tonight?'], reply: ['9 malam di Zoom. Link menyusul 8.30.', '9 pm on Zoom. The link follows at 8.30.'] },
		{ ask: ['Skrip hari ketiga mana?', 'Where’s the day three script?'], reply: ['Ini dia. Tinggal tukar nama prospek.', 'Here it is. Just change the prospect’s name.'] }
	];
	const human: { from: Pair; ask: Pair }[] = [
		{ from: ['Ahli baru', 'New member'], ask: ['Saya takut nak call orang pertama.', 'I’m scared to make my first call.'] },
		{ from: ['Agent senior', 'Senior agent'], ask: ['Prospek besar tu nak jumpa esok.', 'That big prospect wants to meet tomorrow.'] },
		{ from: ['Ahli lama', 'Long-time member'], ask: ['Boss, saya rasa nak berhenti.', 'Boss, I think I want to quit.'] }
	];
</script>

<div class="sort" use:loop.watch>
	<div class="wajom">
		<h3>{copy('Serahkan kepada Wajom', 'Leave to Wajom')}</h3>
		<ul>
			{#each repeats as m, i (m.ask[0])}
				<li><p class="ask">{say(m.ask)}</p><p class="reply" class:in={s > i}>{say(m.reply)}</p></li>
			{/each}
		</ul>
	</div>
	<div class="you">
		<h3>{copy('Simpan untuk anda', 'Keep for yourself')}</h3>
		<ul>
			{#each human as m, i (m.ask[0])}<li class="ask big" class:nudge={s === i + 1}><small>{say(m.from)}</small>{say(m.ask)}</li>{/each}
		</ul>
	</div>
</div>

<style>
	.sort { display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; border-radius: clamp(48px, 7vw, 104px) 0 0 0; }
	.sort > div { padding: clamp(32px, 4.4vw, 64px) clamp(22px, 4vw, 56px) clamp(36px, 4.4vw, 64px); }
	.wajom { background: #0c5f48; color: #fff; }
	.you { background: #4ec294; color: #0a0f0d; }
	h3 { margin: 0 0 clamp(26px, 3vw, 40px); color: inherit; font: 700 clamp(1.25rem, 1.9vw, 1.5rem)/1.15 var(--serif); letter-spacing: -0.025em; }
	.wajom h3 { padding-left: clamp(12px, 2vw, 28px); }
	ul { display: grid; gap: 22px; margin: 0; padding: 0; list-style: none; }
	.wajom li { display: grid; gap: 8px; }
	p { margin: 0; }
	.ask, .reply { width: fit-content; max-width: 92%; padding: 13px 20px; border-radius: 22px 22px 22px 0; background: #fff; color: #0a0f0d; font-weight: 500; line-height: 1.4; }
	.reply { justify-self: end; border-radius: 22px 22px 0 22px; background: #4ec294; opacity: 0; scale: 0.7; transform-origin: 100% 100%; transition: opacity 0.2s ease, scale 0.5s cubic-bezier(0.3, 1.5, 0.5, 1); }
	.in { opacity: 1; scale: 1; }
	.nudge { animation: nudge 0.7s var(--ease-out); }
	@keyframes nudge { 25% { transform: translateY(-7px) rotate(-1.5deg); } 55% { transform: rotate(1.5deg); } }
	.big { padding: 20px 26px 22px; border-radius: 30px 30px 30px 0; font: 700 clamp(1.1875rem, 1.9vw, 1.5rem)/1.22 var(--serif); letter-spacing: -0.02em; }
	.big:nth-child(2) { margin-left: auto; }
	small { display: block; margin-bottom: 5px; color: #0c5f48; font: 600 1rem/1.3 var(--sans); letter-spacing: 0; }
	@media (max-width: 860px) { .sort { grid-template-columns: minmax(0, 1fr); } }
	@media (prefers-reduced-motion: reduce) { .reply { transition: none; } .nudge { animation: none; } }
</style>
