<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// Thirty days of follow-up. Pick a day, or watch the month go by.
	const loop = new Loop([2600, 2600, 2600, 2600, 4200], 2);
	let s = $derived(loop.step);
	const sends: { day: number; text: Pair }[] = [
		{ day: 1, text: ['Hai Nurul, ini info pakej yang awak tanya tadi.', 'Hi Nurul, here’s the package info you asked about.'] },
		{ day: 3, text: ['Ada bahagian yang kurang jelas? Tanya saja.', 'Anything unclear? Just ask.'] },
		{ day: 7, text: ['Ini video 2 minit cara ahli lain bermula.', 'Here’s a 2-minute video on how others started.'] },
		{ day: 14, text: ['Ada sesi Zoom minggu ini. Nak saya simpan tempat?', 'There’s a Zoom session this week. Shall I save you a seat?'] },
		{ day: 30, text: ['Masih berminat? Saya masih simpan info awak.', 'Still interested? I still have your details here.'] }
	];
	const days = Array.from({ length: 30 }, (_, i) => i + 1);
	const at = (day: number) => sends.findIndex((m) => m.day === day);
</script>

<div class="month" use:loop.watch>
	<div class="days">
		{#each days as d (d)}
			{@const i = at(d)}
			{#if i >= 0}<button type="button" class:now={s === i} class:past={s > i} aria-pressed={s === i} aria-label={copy(`Mesej hari ${d}`, `Day ${d} message`)} onclick={() => loop.stop(i)}>{d}</button>
			{:else}<span class:past={d < sends[s].day} aria-hidden="true">{d}</span>{/if}
		{/each}
	</div>
	<div class="out">
		{#key s}<div><strong>{copy('Hari', 'Day')} {sends[s].day}</strong><p>{say(sends[s].text)}</p></div>{/key}
	</div>
</div>

<style>
	.month { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(28px, 5vw, 80px); align-items: center; }
	.days { display: grid; grid-template-columns: repeat(6, 1fr); gap: clamp(6px, 0.8vw, 12px); }
	.days > * { display: grid; place-items: center; aspect-ratio: 5 / 3.6; min-width: 0; min-height: 44px; width: 100%; padding: 0; border: 0; border-radius: 34% 34% 34% 0 / 46% 46% 46% 0; background: #18241f; color: #8fa69b; font: 700 clamp(1rem, 1.6vw, 1.375rem)/1 var(--serif); transition: background-color 0.35s ease, color 0.35s ease, scale 0.5s cubic-bezier(0.3, 1.7, 0.5, 1); }
	.days .past { background: #0c5f48; color: #fff; }
	button { cursor: pointer; }
	.days button { background: #fff; color: #0a0f0d; }
	.days button.past { background: #189f77; color: #0a0f0d; }
	.days button.now { background: #4ec294; color: #0a0f0d; scale: 1.16; }
	.days button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
	.out { min-height: 210px; display: grid; align-items: center; }
	.out > div { animation: land 0.5s cubic-bezier(0.3, 1.4, 0.5, 1); transform-origin: 0 100%; }
	strong { font-weight: 600; color: #4ec294; }
	p { margin: 10px 0 0; padding: clamp(22px, 2.6vw, 34px); border-radius: 36px 36px 36px 0; background: #fff; color: #0a0f0d; font: 700 clamp(1.1875rem, 1.9vw, 1.5rem)/1.28 var(--serif); letter-spacing: -0.02em; }
	@keyframes land { from { opacity: 0; scale: 0.9; translate: 0 14px; } }
	@media (max-width: 860px) { .month { grid-template-columns: minmax(0, 1fr); } .out { min-height: 190px; } }
	@media (prefers-reduced-motion: reduce) { .days > * { transition: none; } .out > div { animation: none; } }
</style>
