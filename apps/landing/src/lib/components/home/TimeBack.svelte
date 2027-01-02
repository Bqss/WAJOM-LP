<script lang="ts">
	import { copy } from '$lib/components/course/copy';

	// Plain arithmetic the visitor can check: prospects x minutes x 26 working days.
	let prospects = $state(40);
	let minutes = $state(3);
	let hours = $derived(Math.round((prospects * minutes * 26) / 60));
	let days = $derived(Math.round(hours / 8));
	const windows = Array.from({ length: 260 }, (_, i) => i);
</script>

<section class="b-sec calc" id="kira-masa">
	<div class="wrap">
		<div class="ask">
			<h2 class="b-h2">{copy('Berapa jam anda boleh ambil balik?', 'How many hours could you take back?')}</h2>
			<label>{copy('Prospek yang perlu dibalas sehari', 'Prospects to answer each day')}<output>{prospects}</output>
				<input type="range" min="5" max="120" step="5" bind:value={prospects} style:--v="{((prospects - 5) / 115) * 100}%" />
			</label>
			<label>{copy('Minit untuk setiap prospek', 'Minutes for each prospect')}<output>{minutes}</output>
				<input type="range" min="1" max="5" bind:value={minutes} style:--v="{((minutes - 1) / 4) * 100}%" />
			</label>
		</div>
		<div class="answer">
			<p aria-live="polite"><strong>{hours} {copy('jam', 'hours')}</strong> {copy(`sebulan habis untuk balas dan follow-up sendiri. Itu bersamaan ${days} hari bekerja.`, `a month spent replying and following up by hand. That is ${days} working days.`)}</p>
			<div class="grid" aria-hidden="true">{#each windows as w (w)}<i class:on={w < hours}></i>{/each}</div>
			<small>{copy('Satu petak ialah satu jam. Kiraan: 26 hari bekerja sebulan, 8 jam sehari.', 'One square is one hour. Based on 26 working days a month, 8 hours a day.')}</small>
		</div>
	</div>
</section>

<style>
	.calc { background: #4ec294; color: #0a0f0d; }
	.calc h2 { max-width: 10em; color: inherit; }
	.wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(40px, 6vw, 96px); align-items: center; }
	label { display: grid; grid-template-columns: 1fr auto; align-items: baseline; gap: 4px 16px; margin-top: 32px; font-weight: 600; }
	output { font: 700 1.75rem/1 var(--serif); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
	input { grid-column: 1 / -1; width: 100%; height: 44px; margin: 0; appearance: none; background: none; cursor: grab; }
	input:active { cursor: grabbing; }
	input::-webkit-slider-runnable-track { height: 8px; border-radius: 4px; background: linear-gradient(90deg, #0a0f0d var(--v), #fff var(--v)); }
	input::-moz-range-track { height: 8px; border-radius: 4px; background: #fff; }
	input::-moz-range-progress { height: 8px; border-radius: 4px; background: #0a0f0d; }
	input::-webkit-slider-thumb { appearance: none; width: 24px; height: 40px; margin-top: -16px; border: 0; border-radius: 14px 0 0 0; background: #0a0f0d; transform: skewX(-14.3deg); }
	input::-moz-range-thumb { width: 24px; height: 40px; border: 0; border-radius: 14px 0 0 0; background: #0a0f0d; transform: skewX(-14.3deg); }
	input:focus-visible { outline-color: #0a0f0d; }
	.answer { padding: clamp(28px, 3.4vw, 48px); border-radius: var(--r-shoulder); background: #0c5f48; color: #fff; }
	.answer p { margin: 0; max-width: 28em; font-size: 1.0625rem; }
	.answer strong { display: block; margin-bottom: 6px; font: 700 clamp(2.25rem, 4vw, 3.25rem)/1 var(--serif); letter-spacing: -0.035em; font-variant-numeric: tabular-nums; }
	.grid { display: grid; grid-template-columns: repeat(26, 1fr); gap: 4px; margin: 28px 24px 24px 0; transform: skewX(-14.3deg); transform-origin: 0 100%; }
	.grid i { aspect-ratio: 5 / 4; border-radius: 35% 35% 35% 0; background: #0a4a39; transition: background-color 0.25s ease; }
	.grid i.on { background: #fff; }
	small { font-size: 0.9375rem; }
	@media (max-width: 860px) { .wrap { grid-template-columns: minmax(0, 1fr); } .grid { gap: 3px; } }
</style>
