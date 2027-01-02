<script lang="ts">
	import { copy } from '$lib/components/course/copy';
	import { TRIAL_URL } from '$lib/data/course';
	import { bar } from '$lib/components/brand/bar';

	// 26 little guide pages: more than 25, as promised in the text.
	const pages = Array.from({ length: 26 }, (_, i) => i);
</script>

<div class="beliefs">
	<article class="teach">
		<div class="say">
			<h3>{copy('Kami ajar sendiri.', 'We do the teaching ourselves.')}</h3>
			<p>{copy('Kelas Wajom diajar oleh Hamizah sendiri.', 'The Wajom class is taught by Hamizah personally.')}</p>
			<a href="/course">{copy('Tengok kelasnya', 'See the class')}</a>
		</div>
		<svg viewBox="0 0 600 400" aria-hidden="true" preserveAspectRatio="xMaxYMax meet"><path d={bar(300, 210, 400, 120)} fill="#0c5f48" /><path d={bar(452, 120, 400, 120)} fill="#189f77" /><path d={bar(620, 10, 400, 136)} fill="#4ec294" /></svg>
		<picture style="display: contents">
			<source type="image/avif" srcset="/brand/hamizah-hamdan-1-258.avif" />
			<source type="image/webp" srcset="/brand/hamizah-hamdan-1-258.webp" />
			<img src="/brand/hamizah-hamdan-1.png" alt={copy('Hamizah Hamdan sedang mengajar dengan mikrofon', 'Hamizah Hamdan teaching with a microphone')} width="258" height="478" loading="lazy" decoding="async" />
		</picture>
	</article>

	<article class="write">
		<div class="say">
			<h3>{copy('Kami tulis semuanya.', 'We write everything down.')}</h3>
			<p>{copy('Lebih 25 tutorial langkah demi langkah, lengkap dengan tangkapan skrin.', 'More than 25 step-by-step tutorials, complete with screenshots.')}</p>
			<a href="/tutorials">{copy('Baca tutorial', 'Read the tutorials')}</a>
		</div>
		<div class="pages" aria-hidden="true">{#each pages as p (p)}<i style="--i:{p}"></i>{/each}</div>
	</article>

	<article class="fair">
		<div class="say">
			<h3>{copy('Semua orang dapat ciri yang sama.', 'Everyone gets the same features.')}</h3>
			<p>{copy('Pelan kecil pun dapat semuanya. Bezanya cuma bilangan akaun WhatsApp.', 'Even the smallest plan gets everything. Only the number of WhatsApp accounts differs.')}</p>
			<a href="/pricing">{copy('Lihat pelan', 'See the plans')}</a>
		</div>
		<svg viewBox="0 0 440 150" aria-hidden="true">
			{#each [[0, 1], [84, 3], [254, 5]] as [x, n] (n)}
				{#each Array.from({ length: n }, (_, k) => k) as k (k)}<g class="phone" style="--i:{k + n}" transform="translate({x + k * 36} 0)"><rect x="2" y="22" width="30" height="140" rx="7" fill="#0c5f48" stroke="#4ec294" stroke-width="3" /><path d="M8 52V40a6 6 0 0 1 6-6h6a6 6 0 0 1 0 18Z" fill="#fff" /><path d="M26 76V64a6 6 0 0 0-6-6h-6a6 6 0 0 0 0 18Z" fill="#4ec294" /></g>{/each}
			{/each}
		</svg>
	</article>

	<article class="door">
		<svg viewBox="0 0 560 260" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
			<path fill="#e6f4ef" d="M350 190H450L240 260H-120Z" />
			<path fill="#0c5f48" d="M338 190V8H462V190H450V20H350V190Z" /><rect x="350" y="20" width="100" height="170" fill="#fff" />
			<path fill="#189f77" d="M450 20L516 -6V226L450 190Z" /><circle cx="504" cy="116" r="6" fill="#0a0f0d" />
		</svg>
		<div class="say">
			<h3>{copy('Masuk dulu, tengok-tengok.', 'Come in and look around first.')}</h3>
			<p>{copy('Cuba Wajom secara percuma. Kalau serasi, baru pilih pelan.', 'Try Wajom for free. If it suits you, pick a plan then.')}</p>
			<a href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
		</div>
	</article>
</div>

<style>
	.beliefs { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; }
	article { position: relative; overflow: hidden; padding: clamp(28px, 3.2vw, 44px); }
	.say { position: relative; z-index: 1; }
	h3 { margin: 0; color: inherit; font: 700 clamp(1.375rem, 2vw, 1.75rem)/1.15 var(--serif); letter-spacing: -0.03em; }
	p { max-width: 25em; margin: 10px 0 18px; line-height: 1.5; }
	a { display: inline-block; padding: 4px 0; font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	a:hover { text-decoration-thickness: 3px; }

	.teach { grid-column: span 6; grid-row: span 2; min-height: 640px; border-radius: clamp(56px, 8vw, 120px) 0 0 0; padding-top: clamp(48px, 5vw, 72px); padding-left: clamp(36px, 5vw, 72px); background: #0a0f0d; color: #fff; }
	:global(html[data-theme="dark"]) .teach { background: var(--bg-3); }
	.teach > svg { position: absolute; right: 0; bottom: 0; width: 100%; height: 66%; }
	.teach img { position: absolute; right: 8%; bottom: 0; width: auto; height: 62%; clip-path: polygon(0 0, 100% 0, 100% 42%, 83% 100%, 0 100%); }

	.write { grid-column: span 6; display: grid; align-content: space-between; gap: 28px; background: #e6f4ef; color: #0a0f0d; }
	.pages { display: grid; grid-template-columns: repeat(13, minmax(0, 1fr)); gap: 8px; margin: 0 4px 0 12px; transform: skewX(-14.3deg); }
	.pages i { aspect-ratio: 3 / 4; border-radius: 8px 0 0 0; background: linear-gradient(#fff, #fff) 50% 72% / 56% 3px no-repeat, linear-gradient(#fff, #fff) 50% 86% / 56% 3px no-repeat, #0c5f48; animation: turn 5.2s ease-in-out calc(var(--i) * 0.2s) infinite; }
	@keyframes turn { 0%, 12%, 100% { translate: 0; background-color: #0c5f48; } 5% { translate: 0 -7px; background-color: #189f77; } }

	.fair { grid-column: span 6; display: grid; align-content: space-between; gap: 28px; padding-bottom: 0; background: #0c5f48; color: #fff; }
	.fair svg { display: block; width: 100%; height: auto; }
	.phone path:last-child { animation: reply 4s ease calc(var(--i) * 0.35s) infinite; }
	@keyframes reply { 0%, 8% { opacity: 0; } 16%, 100% { opacity: 1; } }

	.door { grid-column: 1 / -1; display: flex; align-items: center; min-height: 260px; background: #4ec294; color: #0a0f0d; }
	.door svg { position: absolute; right: clamp(0px, 4vw, 64px); bottom: 0; height: 100%; width: auto; overflow: visible; }

	@media (max-width: 980px) { .teach, .write, .fair { grid-column: 1 / -1; } .teach { min-height: 480px; } .teach img { height: 88%; } .teach > svg { height: 80%; } }
	@media (max-width: 620px) {
		.teach { min-height: 560px; } .teach img, .teach > svg { height: 62%; }
		.pages { gap: 5px; }
		.door { align-items: flex-start; min-height: 420px; }
		.door svg { right: -30px; height: 210px; }
	}
	@media (prefers-reduced-motion: reduce) { .beliefs * { animation: none !important; } }
</style>
