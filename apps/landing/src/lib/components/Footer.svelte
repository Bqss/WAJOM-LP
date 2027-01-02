<script lang="ts">
	import { onMount } from 'svelte';
	import { initializeLocale, locale, t } from '$lib/i18n.svelte';
	import { COMPANY, whatsappLink } from '$lib/data/company';

	onMount(() => {
		initializeLocale();
	});

	const policyLinks = [
		{ href: '/privacy-policy', ms: 'Polisi Privasi', en: 'Privacy Policy' },
		{ href: '/term-of-service', ms: 'Terma Perkhidmatan', en: 'Terms of Service' },
		{ href: '/refund-policy', ms: 'Refund Policy', en: 'Refund Policy' },
		{ href: '/shipping-policy', ms: 'Polisi Penghantaran & Pemulangan', en: 'Shipping & Returns' },
		{ href: '/detail-of-service', ms: 'Butiran Perkhidmatan', en: 'Service Details' }
	];

	const pageLinks = [
		['/about', 'nav.about'],
		['/features', 'nav.features'],
		['/pricing', 'nav.pricing'],
		['/course', 'nav.course'],
		['/tutorials', 'nav.tutorials']
	] as const;

	const socialLinks = [
		{
			name: 'Instagram',
			href: 'https://www.instagram.com/wajomco/',
			ariaMs: 'Wajom di Instagram',
			ariaEn: 'Wajom on Instagram'
		},
		{
			name: 'Facebook',
			href: 'https://www.facebook.com/wajomco',
			ariaMs: 'Wajom di Facebook',
			ariaEn: 'Wajom on Facebook'
		}
	] as const;
</script>

<footer>
	<div class="wrap">
		<div class="top">
			<div class="id">
				<a href="/" class="brand" aria-label="Wajom">
					<svg viewBox="0 0 1080 1080" width="52" height="52" aria-hidden="true"><path fill="#fff" d="M77 818A540 540 0 1 1 239 989L11 1044Z" /><path fill="#0c5f48" d="M443 426H371A90 90 0 0 0 284 494L234 692A109 109 0 0 0 340 827H564A178 178 0 0 0 737 690L849 252H775A88 88 0 0 0 690 321L624 580A354 354 0 0 1 548 725L644 347H570A88 88 0 0 0 486 413L427 644A262 262 0 0 1 356 767Z" /></svg>
					<span>Wajom!</span>
				</a>
				<p>{locale.current === 'en' ? 'WhatsApp automation for team leaders in Malaysia.' : 'Automasi WhatsApp untuk leader pasukan di Malaysia.'}</p>
				<ul class="social" aria-label={locale.current === 'en' ? 'Wajom social accounts' : 'Akaun sosial Wajom'}>
					{#each socialLinks as link (link.name)}
						<li>
							<a
								href={link.href}
								target="_blank"
								rel="me noopener"
								aria-label={locale.current === 'en' ? link.ariaEn : link.ariaMs}
							>
								{#if link.name === 'Instagram'}
									<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
										<rect x="3.5" y="3.5" width="17" height="17" rx="5" />
										<circle cx="12" cy="12" r="4" />
										<circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
									</svg>
								{:else}
									<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
										<path d="M13.5 21v-8h2.8l.4-3.2h-3.2V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3V13h2.8v8z" />
									</svg>
								{/if}
								<span>{link.name}</span>
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<nav aria-label={t('footer.quickLinks')}>
				<h2>{t('footer.quickLinks')}</h2>
				<ul>
					{#each pageLinks as [href, key]}<li><a {href}>{t(key)}</a></li>{/each}
					<li><a href="https://blog.wajom.co">Blog</a></li>
				</ul>
			</nav>

			<nav aria-label={t('footer.policies')}>
				<h2>{t('footer.policies')}</h2>
				<ul>
					{#each policyLinks as link}<li><a href={link.href}>{locale.current === 'en' ? link.en : link.ms}</a></li>{/each}
				</ul>
			</nav>

			<div>
				<h2>{t('footer.contact')}</h2>
				<ul>
					<li><a href={whatsappLink()} target="_blank" rel="noopener">WhatsApp {COMPANY.phoneDisplay}</a></li>
					<li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
					<li>{locale.current === 'en' ? COMPANY.hoursEn : COMPANY.hoursMs}</li>
					<li><a href="/contact">{locale.current === 'en' ? 'Contact page' : 'Halaman hubungi kami'}</a></li>
				</ul>
			</div>
		</div>

		<div class="legal">
			<p>&copy; {new Date().getFullYear()} {COMPANY.name}, SSM {COMPANY.registrationNo}</p>
			<address>{COMPANY.addressLines.join(', ')}</address>
		</div>
	</div>
</footer>

<style>
	footer { background: var(--deep); color: #fff; padding: clamp(64px, 8vw, 104px) 0 40px; }
	.top { display: grid; grid-template-columns: 1.5fr 1fr 1.2fr 1.4fr; gap: 48px 40px; }
	.brand { display: inline-flex; align-items: center; gap: 15px; font: 700 2.1rem/1 var(--sans); letter-spacing: -0.01em; }
	.id p { margin: 22px 0 0; max-width: 22em; }
	.social { display: flex; flex-wrap: wrap; gap: 4px 22px; margin-top: 18px; }
	.social li { padding: 0; }
	.social a { display: inline-flex; align-items: center; gap: 9px; min-height: 44px; min-width: 44px; font-weight: 500; }
	.social a svg { flex: none; }
	h2 { margin: 0 0 14px; font: 600 1.125rem/1.3 var(--sans); }
	ul { margin: 0; padding: 0; list-style: none; }
	li { padding: 5px 0; line-height: 1.45; }
	li a { text-underline-offset: 4px; }
	li a:hover { text-decoration: underline; }
	.legal { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 40px; margin-top: clamp(48px, 6vw, 80px); padding-top: 24px; border-top: 1px solid rgb(255 255 255 / 0.28); font-size: 0.9375rem; }
	.legal p { margin: 0; } address { font-style: normal; }
	@media (max-width: 960px) { .top { grid-template-columns: 1fr 1fr; } }
	@media (max-width: 560px) { .top { grid-template-columns: 1fr; gap: 36px; } }
</style>
