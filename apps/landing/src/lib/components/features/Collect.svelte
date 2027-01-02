<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// Five doors in, one list.
	const loop = new Loop([700, 1100, 1100, 1100, 1100, 4200]);
	let s = $derived(loop.step);
	const doors: { from: Pair; who: string }[] = [
		{ from: ['Google Form', 'Google Form'], who: 'Nurul' },
		{ from: ['Fail CSV', 'CSV file'], who: 'Farid' },
		{ from: ['Group WhatsApp', 'WhatsApp group'], who: 'Mei Ling' },
		{ from: ['Salin dari Excel', 'Pasted from Excel'], who: 'Kumar' },
		{ from: ['Chat terus', 'Direct chat'], who: 'Aina' }
	];
</script>

<div class="collect" use:loop.watch role="img" aria-label={copy('Prospek dari lima tempat masuk ke dalam satu list.', 'Prospects from five places land in one list.')}>
	<div class="doors">{#each doors as d, i (d.who)}<span class:on={s === i + 1} class:done={s > i + 1}>{say(d.from)}</span>{/each}</div>
	<div class="list">
		<b>{copy('Prospek baru', 'New prospects')}<em>{s}</em></b>
		{#each doors as d, i (d.who)}<p class:in={s > i}><i>{d.who[0]}</i><strong>{d.who}</strong><small>{say(d.from)}</small></p>{/each}
	</div>
</div>

<style>
	.collect { display: grid; grid-template-columns: 1fr 1.25fr; align-items: end; overflow: hidden; border-radius: clamp(48px, 7vw, 104px) 0 0 0; background: #e6f4ef; color: #0a0f0d; }
	.doors { display: grid; gap: 11px; justify-items: start; align-self: center; padding: 40px 12px 40px clamp(24px, 4vw, 56px); }
	span { padding: 12px 19px; border-radius: 20px 20px 20px 0; background: #fff; font-weight: 600; line-height: 1.3; transition: background-color 0.3s ease, color 0.3s ease, translate 0.5s cubic-bezier(0.3, 1.5, 0.5, 1); }
	.done { background: #0c5f48; color: #fff; }
	.on { background: #4ec294; translate: 18px 0; }
	.list { margin-top: clamp(36px, 4vw, 56px); padding: clamp(28px, 3.4vw, 44px) clamp(20px, 3vw, 40px) 22px clamp(32px, 4.4vw, 60px); border-radius: clamp(48px, 6vw, 84px) 0 0 0; background: #0c5f48; color: #fff; }
	b { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font: 700 clamp(1.125rem, 1.7vw, 1.4375rem)/1.2 var(--serif); letter-spacing: -0.025em; }
	em { display: grid; place-items: center; min-width: 46px; height: 40px; border-radius: 14px 14px 14px 0; background: #4ec294; color: #0a0f0d; font-style: normal; font-variant-numeric: tabular-nums; }
	p { display: grid; grid-template-columns: auto 1fr auto; gap: 14px; align-items: center; margin: 0; padding: 11px 0; border-top: 1px solid rgb(255 255 255 / 0.22); opacity: 0; translate: -46px 0; transition: opacity 0.25s ease, translate 0.55s cubic-bezier(0.3, 1.25, 0.5, 1); }
	.in { opacity: 1; translate: none; }
	i { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50% 50% 50% 0; background: #fff; color: #0c5f48; font: 700 1rem/1 var(--serif); }
	strong { font-weight: 600; }
	small { font-size: 1rem; }
	@media (max-width: 680px) {
		.collect { grid-template-columns: minmax(0, 1fr); }
		.doors { display: flex; flex-wrap: wrap; gap: 8px; padding: 44px 20px 0 30px; }
		span { padding: 9px 14px; }
		.on { translate: 0 6px; }
		.list { margin-top: 28px; }
	}
	@media (prefers-reduced-motion: reduce) { span, p { transition: none; } }
</style>
