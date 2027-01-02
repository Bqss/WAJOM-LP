<script lang="ts">
	import { copy, say, type Pair } from './copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// The old way walks through four chores for one message. With MCP, one voice note fills the week.
	const loop = new Loop([700, 900, 900, 900, 900, 900, 900, 900, 2600]);
	let s = $derived(loop.step);
	const chores: Pair[] = [
		['Fikir ayat, tulis mesej', 'Think up the words, write the message'],
		['Buka Wajom, cari menu yang betul', 'Open Wajom, find the right menu'],
		['Copy-paste, set jadual, simpan', 'Copy-paste, set the schedule, save'],
		['Ulang untuk setiap mesej', 'Repeat for every message']
	];
	const wave = [30, 55, 80, 45, 95, 60, 35, 70, 90, 50, 25, 65, 85, 40, 75, 55, 30, 60, 45, 20, 50, 80, 60, 35];
	const days = [1, 2, 3, 4, 5];
</script>

<div class="compare" use:loop.watch>
	<div class="old">
		<h3>{copy('Cara lama', 'The old way')}</h3>
		<ol>{#each chores as chore, i (chore[0])}<li class:now={s > 0 && (s - 1) % 4 === i}>{say(chore)}</li>{/each}</ol>
		<div class="days" aria-hidden="true">{#each days as d (d)}<i class:on={s >= d * 4}></i>{/each}</div>
	</div>
	<div class="new">
		<h3>{copy('Dengan MCP', 'With MCP')}</h3>
		<p class="one">{copy('Satu voice note.', 'One voice note.')}</p>
		<div class="wave" class:live={s > 0 && s < 3} aria-hidden="true">{#each wave as h, i (i)}<i style="height:{h}%; --i:{i}"></i>{/each}</div>
		<p>{copy('Selebihnya AI buat dalam Wajom, sebagai draf untuk anda semak.', 'AI does the rest in Wajom, as a draft for you to review.')}</p>
		<div class="days" aria-hidden="true">{#each days as d (d)}<i class:on={s >= 3} style="--d:{d}"></i>{/each}</div>
	</div>
</div>

<style>
	.compare { display: grid; grid-template-columns: 5fr 7fr; gap: 16px; align-items: end; }
	.compare > div { padding: clamp(28px, 3.6vw, 52px); }
	h3 { margin: 0; color: inherit; font: 600 1.0625rem/1.3 var(--sans); }
	.old { background: #fff; color: #0a0f0d; }
	.new { padding-top: clamp(40px, 5vw, 76px) !important; padding-left: clamp(36px, 5vw, 76px) !important; border-radius: clamp(64px, 9vw, 128px) 0 0 0; background: #0c5f48; color: #fff; }
	ol { display: grid; gap: 8px; margin: 18px 0 0; padding: 0; list-style: none; }
	li { padding: 13px 18px; border-radius: 18px 18px 18px 0; background: #e6f4ef; line-height: 1.35; transition: background-color 0.25s ease, translate 0.35s var(--ease-out); }
	li.now { translate: 10px 0; background: #a8443f; color: #fff; }
	.one { margin: 12px 0 0; font: 700 clamp(1.75rem, 3.2vw, 2.5rem)/1.08 var(--serif); letter-spacing: -0.035em; }
	.wave { display: flex; align-items: center; gap: 5px; height: 76px; margin: 22px 0; }
	.wave i { flex: 1; max-width: 9px; border-radius: 9px 9px 9px 0; background: #4ec294; }
	.live i { animation: talk 0.45s ease-in-out calc(var(--i) * -90ms) infinite alternate; }
	@keyframes talk { from { scale: 1 0.3; } }
	p { margin: 0; max-width: 28em; }
	.days { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; max-width: 380px; margin-top: 26px; }
	.days i { aspect-ratio: 5 / 4; border-radius: 32% 32% 32% 0; background: #dbe8e2; transition: background-color 0.2s ease, scale 0.45s cubic-bezier(0.3, 1.8, 0.5, 1); scale: 0.86; }
	.new .days i { background: #0a4a39; transition-delay: calc(var(--d) * 90ms); }
	.old .days i.on { background: #0a0f0d; scale: 1; }
	.new .days i.on { background: #fff; scale: 1; }
	@media (max-width: 860px) { .compare { grid-template-columns: minmax(0, 1fr); } .wave { gap: 4px; } }
	@media (prefers-reduced-motion: reduce) { .compare * { transition: none; animation: none; } }
</style>
