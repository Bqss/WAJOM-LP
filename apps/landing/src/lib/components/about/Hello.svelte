<script lang="ts">
	import { BUBBLE, LEFT, MIDDLE, RIGHT } from '$lib/components/about/mark';
	import { bar } from '$lib/components/brand/bar';
	import { copy } from '$lib/components/course/copy';
</script>

<section class="hello under-nav">
	<div class="wrap">
		<div class="text">
			<h1 class="b-h1">{copy('Hai, kami orang di sebalik Wajom.', 'Hi, we’re the people behind Wajom.')}</h1>
			<p class="b-lead">{copy('Wajom diasaskan oleh Hamizah Hamdan. Dulu Hamizah seorang jurutera. Sekarang Hamizah mengajar orang lain menyusun WhatsApp mereka.', 'Wajom was founded by Hamizah Hamdan. Hamizah used to be an engineer, and now teaches people to put their WhatsApp in order.')}</p>
			<div class="b-actions">
				<a class="b-btn" href="/course">{copy('Lihat kelas Hamizah', 'See Hamizah’s class')}</a>
				<a class="b-btn ghost" href="/contact">{copy('Hubungi kami', 'Contact us')}</a>
			</div>
		</div>
		<div class="portrait">
			<svg class="bars" viewBox="0 0 760 680" aria-hidden="true">
				<path d={bar(330, 230, 700, 200)} fill="#4ec294" />
				<path d={bar(565, 110, 700, 200)} fill="#189f77" />
				<path d={bar(800, -10, 700, 200)} fill="#0c5f48" />
			</svg>
			<picture style="display: contents">
				<source type="image/avif" srcset="/brand/hamizah-hamdan-2-508.avif" />
				<source type="image/webp" srcset="/brand/hamizah-hamdan-2-508.webp" />
				<img src="/brand/hamizah-hamdan-2.png" alt={copy('Hamizah Hamdan bercakap dengan mikrofon, sebelah tangan terbuka', 'Hamizah Hamdan speaking into a microphone, one hand held open')} width="508" height="376" fetchpriority="high" decoding="async" />
			</picture>
			<svg class="mark" viewBox="0 0 1080 1080" aria-hidden="true"><path fill="#fff" d={BUBBLE} /><path fill="#0c5f48" d={LEFT + MIDDLE + RIGHT} /></svg>
			<p class="name"><b>Hamizah Hamdan</b>{copy('Pengasas Wajom', 'Founder of Wajom')}</p>
		</div>
	</div>
</section>

<style>
	.hello { padding: 0; overflow: hidden; background: #e6f4ef; color: #0a0f0d; }
	.hello .wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(24px, 3vw, 48px); min-height: min(calc(100svh - var(--nav-h)), 800px); }
	.text { align-self: center; padding-block: 48px; }
	.b-h1 { max-width: 10em; color: inherit; }
	.b-lead { max-width: 27em; color: #0a0f0d; }
	.b-btn { background: #0c5f48; color: #fff; }
	.b-btn.ghost { background: none; color: #0a0f0d; box-shadow: inset 0 0 0 2px #0a0f0d; }
	.hello :focus-visible { outline-color: #0a0f0d; }

	.portrait { position: relative; align-self: end; width: 100%; aspect-ratio: 760 / 680; }
	.portrait > *, .portrait img { position: absolute; }
	.bars { inset: 0; width: 100%; height: 100%; overflow: visible; }
	.bars path { animation: rise 0.8s var(--ease-out) backwards; }
	.bars path:nth-child(2) { animation-delay: 0.08s; }
	.bars path:nth-child(3) { animation-delay: 0.16s; }
	.portrait img { left: 2%; bottom: 0; width: 92%; height: auto; }
	.mark { left: 76%; bottom: 52%; width: 16%; animation: hover 2.6s ease-in-out infinite alternate; }
	.name { left: 0; bottom: 28px; margin: 0; padding: 14px 20px; border-radius: 22px 22px 22px 0; background: #fff; font-size: 1rem; line-height: 1.35; }
	.name b { display: block; font-weight: 700; }
	@keyframes rise { from { transform: translate(25%, 100%); } }
	@keyframes hover { from { translate: 0 4px; rotate: -3deg; } to { translate: 0 -12px; rotate: 4deg; } }

	@media (max-width: 860px) {
		.hello .wrap { grid-template-columns: minmax(0, 1fr); gap: 40px; min-height: 0; }
		.text { padding-block: 40px 0; }
		.portrait { width: 96%; max-width: 560px; margin-right: auto; }
		.name { bottom: 18px; padding: 11px 16px; }
	}
	@media (prefers-reduced-motion: reduce) { .mark, .bars path { animation: none; } }
</style>
