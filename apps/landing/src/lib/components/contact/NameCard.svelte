<script lang="ts">
	import { copy } from '../course/copy';
	import WShape from '../brand/WShape.svelte';
	import { COMPANY, COMPANY_ADDRESS, whatsappLink } from '$lib/data/company';

	// Payment gateways compare this card with the company's documents. Every value is
	// plain text from COMPANY and is in the HTML before any script runs.
	const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_ADDRESS)}`;
	const website = COMPANY.website.replace('https://', '');

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout>;
	async function copyAddress() {
		try {
			await navigator.clipboard.writeText(`${COMPANY.name}\n${COMPANY.addressLines.join('\n')}`);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2500);
	}
</script>

<section class="b-sec b-green" id="maklumat-perniagaan">
	<div class="wrap">
		<h2 class="b-h2">{copy('Kad nama kami, lengkap dengan nombor SSM.', 'Our name card, SSM number included.')}</h2>
		<div class="card">
			<div class="w"><WShape /></div>
			<div class="who">
				<p class="brand">{COMPANY.brand}</p>
				<dl>
					<div class="name"><dt>{copy('Nama perniagaan', 'Business name')}</dt><dd>{COMPANY.name}</dd></div>
					<div><dt>{copy('No. pendaftaran SSM', 'SSM registration no.')}</dt><dd>{COMPANY.registrationNo}</dd></div>
					<div><dt>{copy('Jenis perniagaan', 'Business type')}</dt><dd>{COMPANY.businessType}</dd></div>
				</dl>
			</div>
			<dl class="reach">
				<div class="place">
					<dt>{copy('Alamat perniagaan', 'Business address')}</dt>
					<dd>
						{#each COMPANY.addressLines as line (line)}<span>{line}</span>{/each}
						<div class="do">
							<a href={MAP} target="_blank" rel="noopener">{copy('Buka di Google Maps', 'Open in Google Maps')}</a>
							<button type="button" onclick={copyAddress}><span aria-live="polite">{copied ? copy('Alamat disalin', 'Address copied') : copy('Salin alamat', 'Copy address')}</span></button>
						</div>
					</dd>
				</div>
				<div><dt>{copy('Telefon / WhatsApp', 'Phone / WhatsApp')}</dt><dd><a href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phoneDisplay}</a><a href={whatsappLink()} target="_blank" rel="noopener">{copy('Chat di WhatsApp', 'Chat on WhatsApp')}</a></dd></div>
				<div><dt>{copy('E-mel', 'Email')}</dt><dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd></div>
				<div><dt>{copy('Waktu operasi', 'Operating hours')}</dt><dd>{copy(COMPANY.hoursMs, COMPANY.hoursEn)}</dd></div>
				<div><dt>{copy('Laman web', 'Website')}</dt><dd><a href={COMPANY.website}>{website}</a></dd></div>
			</dl>
		</div>
	</div>
</section>

<style>
	h2 { max-width: 15em; }
	.card { position: relative; margin-top: clamp(32px, 4vw, 52px); overflow: hidden; border-radius: clamp(56px, 8vw, 120px) 0 0 0; background: #fff; color: #0a0f0d; }
	.w { position: absolute; top: -70px; right: -50px; width: min(38%, 440px); color: #4ec294; }
	.w :global(svg) { display: block; width: 100%; height: auto; }
	dl, dd { margin: 0; }
	dt { margin-bottom: 4px; color: #33433d; font-size: 1rem; line-height: 1.4; }
	dd { font-weight: 600; line-height: 1.5; }
	.who { position: relative; max-width: 66%; padding: clamp(36px, 5vw, 72px) clamp(24px, 5vw, 72px) clamp(32px, 4vw, 52px); }
	.brand { margin: 0 0 clamp(24px, 3vw, 40px); width: fit-content; padding: 7px 18px; border-radius: 18px 18px 18px 0; background: #0c5f48; color: #fff; font-weight: 600; }
	.who dl { display: flex; flex-wrap: wrap; gap: 22px 48px; }
	.name { flex: 1 0 100%; }
	.name dd { font: 700 clamp(1.75rem, 3.6vw, 3rem)/1.08 var(--serif); letter-spacing: -0.035em; }
	.reach { position: relative; display: grid; grid-template-columns: 1.75fr 1.05fr 0.9fr; gap: 28px clamp(28px, 4vw, 56px); padding: clamp(28px, 3.6vw, 48px) clamp(24px, 5vw, 72px) clamp(36px, 4.4vw, 60px); background: #e6f4ef; }
	.place { grid-row: span 2; }
	.place dd > span, .reach dd > a { display: block; width: fit-content; }
	.reach a, .do button { color: #0c5f48; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; overflow-wrap: anywhere; }
	.reach a:hover, .do button:hover { text-decoration-thickness: 3px; }
	.do { display: flex; flex-wrap: wrap; gap: 0 24px; margin-top: 10px; }
	.do a, .do button { min-height: 44px; display: inline-flex; align-items: center; }
	.do button { padding: 0; border: 0; background: none; font: inherit; cursor: pointer; }
	.card :focus-visible { outline-color: #0c5f48; }
	@media (max-width: 860px) {
		.reach { grid-template-columns: 1fr 1fr; }
		.place { grid-row: auto; grid-column: 1 / -1; }
	}
	@media (max-width: 620px) {
		.w { top: -34px; right: -30px; width: 170px; }
		.who { max-width: none; }
		.brand { margin-top: 8px; margin-bottom: 72px; }
		.reach { grid-template-columns: minmax(0, 1fr); gap: 20px; }
	}
</style>
