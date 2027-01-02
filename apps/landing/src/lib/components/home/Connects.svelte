<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { icons } from '$lib/components/features/icons';
	import { FEATURES } from '$lib/data/features';

	// One wide card for the tools Wajom connects to, then eight features as equal cards.
	const tools: [string, Pair][] = [
		['Claude dan ChatGPT', ['Buat kempen dengan bercakap', 'Build campaigns by talking']],
		['Google Sheets', ['Agent AI baca dan tulis data', 'Agent AI reads and writes data']],
		['Google Form', ['Jawapan borang jadi prospek', 'Form answers become prospects']],
		['Elementor', ['Leads dari website masuk terus', 'Website leads come straight in']],
		['Webhook dan API', ['Sambung sistem anda sendiri', 'Connect your own system']],
		['CSV', ['Import dan eksport nombor', 'Import and export numbers']]
	];
	const picks = ['grab-group', 'bot-form', 'daily-leads', 'human-handover', 'loop-message', 'working-time-control', 'whatsapp-training-circle', 'share-owner'];
	const all = Object.values(FEATURES).flat();
	const features = picks.map((id) => all.find((f) => f.id === id)!);
</script>

<section class="connects">
	<div class="wrap">
		<div class="head">
			<h2 class="b-h2">{copy('Ciri lain yang ringankan kerja anda.', 'More features that lighten your work.')}</h2>
			<a class="all" href="/features">{copy('Lihat semua ciri Wajom', 'See every Wajom feature')}</a>
		</div>
		<ul class="grid">
			<li class="card wide">
				<h3>{copy('Sambung dengan alat yang anda dah guna.', 'Connects with the tools you already use.')}</h3>
				<dl>{#each tools as [name, text] (name)}<div><dt>{copy(name, name.replace(' dan ', ' and '))}</dt><dd>{say(text)}</dd></div>{/each}</dl>
			</li>
			{#each features as f (f.id)}
				<li class="card">
					<svg viewBox="0 0 32 32" aria-hidden="true"><path d={icons[f.id][0]} />{#if icons[f.id][1]}<path class="fill" d={icons[f.id][1]} />{/if}</svg>
					<h3><a href="/features#ciri-{f.id}">{f.title}</a></h3>
					<p>{say(f.text)}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.connects { padding: clamp(64px, 7vw, 96px) 0; background: #0a0f0d; color: #fff; }
	.head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 18px 48px; margin-bottom: clamp(28px, 3.5vw, 44px); }
	h2 { max-width: 13em; color: inherit; }
	.all { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }

	.grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
	.card { position: relative; display: flex; flex-direction: column; min-height: 236px; padding: 24px; border-radius: 24px 24px 24px 0; background: #18251f; transition: background-color 0.2s ease; }
	.card svg { width: 40px; height: 40px; margin-bottom: auto; fill: none; stroke: #4ec294; stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; }
	.card .fill { fill: #4ec294; stroke: none; }
	h3 { margin: 28px 0 0; color: inherit; font: 700 1.25rem/1.2 var(--serif); letter-spacing: -0.02em; }
	h3 a { color: inherit; text-decoration: none; }
	h3 a::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
	h3 a:focus-visible { outline: 0; }
	.card:has(a:focus-visible) { outline: 3px solid #4ec294; outline-offset: 3px; }
	p { margin: 8px 0 0; color: #d5e2dc; line-height: 1.5; }
	@media (hover: hover) { .card:not(.wide):hover { background: #0c5f48; } }

	.wide { grid-column: span 2; grid-row: span 2; justify-content: space-between; gap: 32px; padding: clamp(24px, 2.8vw, 40px); border-radius: clamp(44px, 6vw, 80px) 24px 24px 0; background: #0c5f48; }
	.wide h3 { max-width: 12em; margin: 0; padding: clamp(12px, 1.4vw, 20px) 0 0; font-size: clamp(1.5rem, 2.3vw, 2rem); line-height: 1.12; letter-spacing: -0.03em; }
	dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 0; }
	dl div { padding: 16px 18px; border-radius: 18px 18px 18px 0; background: #fff; color: #0a0f0d; }
	dt { font-weight: 600; font-size: 1.0625rem; line-height: 1.3; }
	dd { margin: 3px 0 0; color: #33433d; font-size: 0.9375rem; line-height: 1.4; }

	@media (max-width: 1080px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .wide { grid-row: auto; } .card:not(.wide) { min-height: 210px; } }
	@media (max-width: 560px) {
		.grid { grid-template-columns: minmax(0, 1fr); gap: 12px; }
		.wide { grid-column: auto; }
		dl { grid-template-columns: minmax(0, 1fr); }
		.card:not(.wide) { display: grid; grid-template-columns: 40px 1fr; gap: 0 18px; min-height: 0; padding: 20px; }
		.card svg { grid-row: span 2; margin: 2px 0 0; }
		.card:not(.wide) h3 { margin: 0; }
		p { margin-top: 4px; }
	}
	@media (prefers-reduced-motion: reduce) { .card { transition: none; } }
</style>
