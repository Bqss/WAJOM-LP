<script lang="ts">
	import WShape from '$lib/components/brand/WShape.svelte';
	import { copy } from '$lib/components/course/copy';
	import { COMPANY, whatsappLink } from '$lib/data/company';

	const words = (text: string, to: string) => text.replaceAll(' – ', ` ${to} `);
	let hours = $derived(copy(words(COMPANY.hoursMs, 'hingga'), words(COMPANY.hoursEn, 'to')));
</script>

<div class="cards">
	<div class="back" aria-hidden="true"><WShape /></div>
	<div class="card">
		<header>
			<img src="/brand/mark.svg" alt="" width="72" height="72" loading="lazy" decoding="async" />
			<h3>{COMPANY.name}<small>{copy('Nama berdaftar di belakang Wajom', 'The registered name behind Wajom')}</small></h3>
		</header>
		<dl>
			<div class="wide"><dt>{copy('Alamat', 'Address')}</dt><dd>{#each COMPANY.addressLines as line (line)}<span>{line}</span>{/each}</dd></div>
			<div><dt>{copy('Nombor SSM', 'SSM number')}</dt><dd>{COMPANY.registrationNo}<span>{copy('Pemilikan tunggal', 'Sole proprietorship')}</span></dd></div>
			<div><dt>{copy('Waktu operasi', 'Opening hours')}</dt><dd>{hours}</dd></div>
			<div><dt>WhatsApp</dt><dd><a href={whatsappLink()} target="_blank" rel="noopener">{COMPANY.phoneDisplay}</a></dd></div>
			<div><dt>{copy('E-mel', 'Email')}</dt><dd><a href="mailto:{COMPANY.email}">{COMPANY.email}</a></dd></div>
		</dl>
	</div>
</div>

<style>
	.cards { position: relative; }
	.back, .card { border-radius: clamp(56px, 8vw, 120px) 0 0 0; }
	.back { position: absolute; inset: 14px 0 0; overflow: hidden; background: #0c5f48; color: #189f77; rotate: 5deg; transform-origin: 20% 100%; animation: fan linear both; animation-timeline: view(); animation-range: entry 20% cover 45%; }
	@keyframes fan { from { rotate: 0deg; } }
	.back :global(svg) { position: absolute; right: -8%; top: -14%; width: 60%; }
	.card { position: relative; padding: clamp(36px, 5vw, 68px) clamp(24px, 4.6vw, 64px) clamp(28px, 4vw, 52px); background: #fff; color: #0a0f0d; }
	header { display: flex; align-items: center; gap: clamp(16px, 2vw, 26px); padding-left: clamp(8px, 1.6vw, 20px); }
	header img { width: clamp(56px, 6vw, 80px); height: auto; }
	h3 { margin: 0; color: #0a0f0d; font: 700 clamp(1.375rem, 2.6vw, 2.125rem)/1.1 var(--serif); letter-spacing: -0.03em; }
	small { display: block; margin-top: 6px; color: #33433d; font: 400 1.0625rem/1.4 var(--sans); letter-spacing: 0; }
	dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(22px, 2.6vw, 34px) 32px; margin: clamp(28px, 3.6vw, 48px) 0 0; padding-top: clamp(24px, 3vw, 36px); border-top: 2px solid #0a0f0d; }
	.wide { grid-column: 1 / -1; }
	dt { font-weight: 600; color: #0c5f48; }
	dd { margin: 4px 0 0; font-size: 1.0625rem; line-height: 1.5; }
	.wide dd { font: 600 clamp(1.1875rem, 1.7vw, 1.375rem)/1.4 var(--sans); }
	dd span { display: block; }
	dd a { font-weight: 600; text-decoration: underline; text-underline-offset: 4px; overflow-wrap: anywhere; }
	@media (max-width: 560px) { dl { grid-template-columns: minmax(0, 1fr); } .back { rotate: 3deg; } }
	@media (prefers-reduced-motion: reduce) { .back { animation: none; } }
</style>
