<script lang="ts">
	// The three cards behind "Resources": in the header panel, and compact in the phone menu.
	import { copy } from '$lib/components/course/copy';
	import { ACTIVE_COURSE } from '$lib/data/course';
	import { t } from '$lib/i18n.svelte';

	let { isCurrent, compact = false, near, labelledby, onpick }: { isCurrent: (href: string) => boolean; compact?: boolean; near: boolean; labelledby: string; onpick: () => void } = $props();
</script>

<ul class:compact aria-labelledby={labelledby}>
	<li>
		<a class="course" href="/course" aria-current={isCurrent('/course') ? 'page' : undefined} onclick={onpick}>
			<span class="text"><span class="name">{t('nav.course')}</span><span class="about">{copy(`Kelas RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan. Rakaman video disertakan.`, `RM${ACTIVE_COURSE.price} class with Hamizah Hamdan. Video recording included.`)}</span></span>
			<svg class="art" viewBox="0 0 200 290" aria-hidden="true"><path class="move" fill="#189f77" d="M0 290 50 94C64 38 100 0 146 0H200L126 290Z" /></svg>
			<picture style="display: contents">
				<source type="image/avif" srcset="/brand/hamizah-hamdan-2-508.avif" />
				<source type="image/webp" srcset="/brand/hamizah-hamdan-2-508.webp" />
				<img class="photo" src="/brand/hamizah-hamdan-2.png" width="508" height="376" alt="" loading={near ? 'eager' : 'lazy'} decoding="async" />
			</picture>
		</a>
	</li>
	<li>
		<a class="tutorials" href="/tutorials" aria-current={isCurrent('/tutorials') ? 'page' : undefined} onclick={onpick}>
			<span class="text"><span class="name">{t('nav.tutorials')}</span><span class="about">{copy('Panduan langkah demi langkah dengan gambar skrin.', 'Step-by-step guides with screenshots.')}</span></span>
			<svg class="art" viewBox="0 0 300 186" aria-hidden="true">
				<path fill="#e6f4ef" d="M24 186V66A44 44 0 0 1 68 22H300V186Z" />
				<path fill="#189f77" d="M24 62A40 40 0 0 1 64 22H300V62Z" />
				<path fill="#fff" d="M78 37H168V47H78Z" />
				<path fill="#fff" d="M76 78H300V116H76ZM76 126H300V164H76ZM76 174H300V186H76Z" />
				<path fill="#4ec294" d="M96 92H196V102H96ZM96 140H168V150H96Z" />
				<rect x="236" y="85" width="44" height="24" rx="12" fill="#4ec294" /><circle cx="268" cy="97" r="8" fill="#fff" />
				<path fill="#0a0f0d" d="M216 132H280V158H229A13 13 0 0 1 216 145Z" />
				<g class="move"><g transform="translate(40 78)"><path fill="#0c5f48" transform="scale(.0352)" d="M77 818A540 540 0 1 1 239 989L11 1044Z" /><text x="19" y="26" fill="#fff" text-anchor="middle">1</text></g><g transform="translate(190 112)"><path fill="#0c5f48" transform="scale(.0352)" d="M77 818A540 540 0 1 1 239 989L11 1044Z" /><text x="19" y="26" fill="#fff" text-anchor="middle">2</text></g></g>
			</svg>
		</a>
	</li>
	<li>
		<a class="blog" href="https://blog.wajom.co" onclick={onpick}>
			<span class="text"><span class="name">Blog</span><span class="about">{copy('Tip membalas chat dan follow-\u2060up prospek.', 'Tips for replying to chats and following up.')}</span></span>
			<svg class="art" viewBox="0 0 300 186" aria-hidden="true">
				<g transform="translate(20 6) scale(.15)">
					<path fill="#fff" d="M77 818A540 540 0 1 1 239 989L11 1044Z" />
					<g transform="translate(540 540)" fill="#0c5f48">
						<path d="M-16 -470H16V-380H-16ZM-16 380H16V470H-16ZM-470 -16H-380V16H-470ZM380 -16H470V16H380Z" />
						<path transform="rotate(270)" d="M-42 70V-205A72 72 0 0 1 30 -277H42V70Z" />
						<path fill="#189f77" d="M-26 90V-335A48 48 0 0 1 22 -383H26V90Z" />
						<circle r="34" fill="#0a0f0d" />
					</g>
				</g>
				<g class="move">
					<path fill="#4ec294" d="M154 74H256A28 28 0 0 1 284 102V186H154A28 28 0 0 1 126 158V102A28 28 0 0 1 154 74Z" />
					<path fill="#0a0f0d" d="M150 98H246V108H150ZM150 120H260V130H150ZM150 142H206V152H150Z" />
					<path fill="none" stroke="#0c5f48" stroke-width="5" d="m222 150 9 9 17-19m-7 16 4 3 17-19" />
				</g>
			</svg>
		</a>
	</li>
</ul>

<style>
	/* Three cards in the logo's shapes: the square corner points up at the menu. */
	ul { display: grid; grid-template-columns: 1.45fr 1fr 1fr; gap: 12px; margin: 0; padding: 0; list-style: none; }
	a { position: relative; display: block; height: 324px; overflow: hidden; border-radius: 0 22px 22px 22px; text-decoration: none; }
	.course { background: #4ec294; color: #0a0f0d; }
	.tutorials { background: #fff; color: #0a0f0d; }
	.blog { background: #0a0f0d; color: #fff; }
	.text { position: relative; z-index: 1; display: block; padding: 22px 24px; }
	.course .text { margin-left: 48%; padding-left: 0; }
	.name { display: inline-block; font: 700 1.625rem/1.2 var(--serif); letter-spacing: -0.03em; }
	.about { display: block; margin-top: 6px; max-width: 17em; font-weight: 500; font-size: 1rem; line-height: 1.4; text-wrap: pretty; }
	.art, .photo { position: absolute; bottom: 0; display: block; height: auto; }
	.art { left: 0; width: 100%; }
	.art text { font: 700 21px var(--sans); }
	.course .art { left: 4%; width: 42%; }
	.photo { left: -3%; width: 81%; max-width: none; }
	.move { transition: translate 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
	@media (hover: hover) { a:hover .move { translate: 0 -8px; } }

	/* The open page's name sits in the same bubble that marks it in the bar. */
	[aria-current] .name { margin: -5px 0 -5px -6px; padding: 5px 16px; border-radius: 20px 20px 20px 0; background: #0c5f48; color: #fff; }
	.blog[aria-current] .name { background: #fff; color: #0c5f48; }
	[aria-current] .about { margin-top: 12px; }

	/* Phone menu: the course card runs the full width, the other two share a row. */
	.compact { grid-template-columns: 1fr 1fr; gap: 8px; }
	.compact li:first-child { grid-column: 1 / -1; }
	.compact a { height: 104px; border-radius: 20px 20px 20px 0; }
	.compact .text { padding: 13px 16px; }
	.compact .name { font-size: 1.375rem; }
	.compact .course { height: auto; min-height: 126px; }
	.compact .course .text { margin-left: min(50%, 190px); padding-left: 0; }
	.compact .about { margin-top: 2px; line-height: 1.3; }
	.compact [aria-current] .about { margin-top: 9px; }
	.compact .course .art { left: 14px; width: 82px; }
	.compact .photo { left: 0; width: min(49%, 166px); }
	.compact :is(.tutorials, .blog) .about { display: none; }
	.compact :is(.tutorials, .blog) .art { left: auto; right: 0; width: min(60%, 112px); }
	@media (prefers-reduced-motion: reduce) { .move { transition: none; } }
</style>
