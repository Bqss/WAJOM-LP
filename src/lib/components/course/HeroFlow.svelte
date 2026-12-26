<script lang="ts">
	import { copy } from './copy';

	// Bar heights of the voice-note waveform, in percent.
	const wave = [30, 55, 80, 45, 95, 60, 35, 70, 90, 50, 25, 65, 85, 40, 75, 55, 30, 60, 45, 20];
</script>

<figure class="flow" aria-label={copy('Ilustrasi: satu voice note kepada ChatGPT menjadi follow-up automatik dalam Wajom melalui MCP', 'Illustration: one voice note to ChatGPT becomes an automatic follow-up in Wajom through MCP')}>
	<div class="head">
		<span class="dot" aria-hidden="true"></span>
		<strong>ChatGPT</strong>
		<span class="link" aria-hidden="true">⇄</span>
		<strong>Wajom</strong>
		<span class="tag">{copy('Ilustrasi', 'Illustration')}</span>
	</div>

	<ol class="steps">
		<li class="step you" style="--d: .2s">
			<span class="label">01 · {copy('Anda cakap', 'You speak')}</span>
			<div class="voice">
				<span class="play" aria-hidden="true">▶</span>
				<span class="bars" aria-hidden="true">{#each wave as h}<i style="height: {h}%"></i>{/each}</span>
				<span class="len">0:18</span>
			</div>
			<p class="quote">{copy('“Prospek yang tanya pakej minggu ni, follow-up 5 hari. Hantar pukul 9 pagi.”', '“Prospects who asked about the package this week, follow up for 5 days. Send at 9 am.”')}</p>
		</li>

		<li class="step" style="--d: 1.1s">
			<span class="label">02 · {copy('AI tulis copywriting', 'AI writes the copy')}</span>
			<p class="draft">{copy('Hai [name], pakej yang anda tanya masih ada slot minggu ni…', 'Hi [name], the package you asked about still has slots this week…')}</p>
			<small>{copy('+ 4 mesej lagi, satu untuk setiap hari', '+ 4 more messages, one for each day')}</small>
		</li>

		<li class="step" style="--d: 2s">
			<span class="label">03 · {copy('MCP setting terus dalam Wajom', 'MCP sets it up in Wajom')}</span>
			<div class="card">
				<div>
					<strong>{copy('Follow-up Prospek', 'Prospect Follow-up')}</strong>
					<small>{copy('Smart Campaign · 5 langkah · 9:00 pagi', 'Smart Campaign · 5 steps · 9:00 am')}</small>
				</div>
				<span class="draft-tag">{copy('Draf', 'Draft')}</span>
			</div>
		</li>

		<li class="step done" style="--d: 2.9s">
			<span class="label">04 · {copy('Anda semak, tekan Aktif', 'You review, press Active')}</span>
			<p>{copy('Tiada menu dicari. Tiada tutorial ditonton.', 'No menus to hunt for. No tutorials to watch.')}</p>
		</li>
	</ol>
	<figcaption>{copy('Voice note je, AI buat kerja.', 'Just a voice note, AI does the work.')}</figcaption>
</figure>

<style>
	.flow {
		margin: 0;
		overflow: hidden;
		border: 1px solid var(--rule-2);
		border-radius: 26px;
		background: var(--bg-2);
		font-size: 0.86rem;
		line-height: 1.45;
		box-shadow: 0 40px 80px -48px rgba(0, 0, 0, 0.65);
	}
	.head { display: flex; align-items: center; gap: 8px; padding: 14px 16px; border-bottom: 1px solid var(--rule-2); }
	.head strong { font-size: 0.88rem; }
	.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--emerald); box-shadow: 0 0 0 4px color-mix(in srgb, var(--emerald) 22%, transparent); }
	.link { color: var(--cs-accent); font-weight: 700; }
	.tag { margin-left: auto; color: var(--cs-gold-text); font-family: var(--mono); font-size: 0.68rem; }
	.steps { display: grid; gap: 0; margin: 0; padding: 16px; list-style: none; }
	.step { position: relative; padding: 0 0 16px 18px; border-left: 2px solid color-mix(in srgb, var(--emerald) 40%, transparent); }
	.step:last-child { padding-bottom: 0; border-left-color: transparent; }
	.step::before { content: ''; position: absolute; left: -6px; top: 3px; width: 10px; height: 10px; border-radius: 50%; background: var(--bg-2); border: 2px solid var(--cs-accent); }
	.done::before { background: var(--cs-accent); }
	.label { display: block; margin-bottom: 6px; color: var(--cs-accent); font-family: var(--mono); font-size: 0.68rem; font-weight: 700; }
	.voice { display: flex; align-items: center; gap: 10px; width: fit-content; max-width: 100%; padding: 8px 12px; border-radius: 12px 3px 12px 12px; background: var(--cs-chat-out); color: var(--cs-chat-ink); }
	.play { font-size: 0.7rem; }
	.bars { display: flex; align-items: center; gap: 2px; height: 22px; }
	.bars i { width: 3px; border-radius: 2px; background: currentColor; opacity: 0.75; }
	.len { color: var(--cs-chat-muted); font-size: 0.7rem; font-variant-numeric: tabular-nums; }
	.quote { margin: 6px 0 0; color: var(--ink-2); font-style: italic; }
	.draft { margin: 0; padding: 9px 12px; border-radius: 3px 12px 12px 12px; background: var(--bg-3); }
	.step small { display: block; margin-top: 4px; color: var(--ink-3); font-size: 0.72rem; }
	.card { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; border: 1px solid var(--rule-2); border-radius: 12px; background: var(--bg); }
	.card strong { font-size: 0.86rem; }
	.card small { margin-top: 2px; }
	.draft-tag { flex: none; padding: 2px 8px; border: 1px solid var(--cs-gold-text); border-radius: 99px; color: var(--cs-gold-text); font-family: var(--mono); font-size: 0.66rem; }
	.done p { margin: 0; color: var(--ink-2); }
	figcaption { padding: 12px 16px; border-top: 1px solid var(--rule-2); color: var(--cs-accent); font-size: 0.76rem; font-weight: 700; text-align: center; }

	/* One-shot arrival: the finished flow is the resting state. */
	@media (prefers-reduced-motion: no-preference) {
		.step { animation: arrive 0.55s var(--ease-out) var(--d) backwards; }
	}
	@keyframes arrive { from { opacity: 0; translate: 0 12px; } }
</style>
