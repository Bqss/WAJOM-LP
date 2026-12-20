<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, COMPANY_ADDRESS, whatsappLink } from '$lib/data/company';

	const contactJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: COMPANY.name,
		brand: COMPANY.brand,
		url: COMPANY.website,
		email: COMPANY.email,
		telephone: COMPANY.phoneE164,
		address: {
			'@type': 'PostalAddress',
			streetAddress: COMPANY.addressLines[0],
			postalCode: '81900',
			addressLocality: 'Kota Tinggi',
			addressRegion: 'Johor',
			addressCountry: 'MY'
		}
	};
</script>

<SEO
	title="Hubungi Kami — Wajom!"
	description={`Hubungi pasukan Wajom (${COMPANY.name}) melalui WhatsApp ${COMPANY.phoneDisplay} atau e-mel ${COMPANY.email}. Alamat: ${COMPANY_ADDRESS}.`}
	keywords="hubungi wajom, contact wajom, alamat wajom, nombor telefon wajom, sokongan wajom"
	canonical="https://wajom.co/contact"
	ogImage="https://wajom.co/logo.png"
	ogType="website"
	jsonLd={contactJsonLd}
/>

<main class="wrap">
	<section class="policy-hero">
		<span class="badge-tag">Sokongan Pelanggan</span>
		<h1>Hubungi Kami</h1>
		<p class="lede">
			Ada soalan tentang pelan, pembayaran, bayaran balik atau tetapan akaun? Pasukan kami sedia
			membantu melalui WhatsApp atau e-mel pada waktu operasi.
		</p>
		<div class="actions">
			<a class="btn-wa" href={whatsappLink('Hi, saya nak tanya tentang Wajom')} target="_blank" rel="noopener">
				WhatsApp {COMPANY.phoneDisplay}
			</a>
			<a class="btn-mail" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
		</div>
	</section>

	<hr class="rule" />

	<section class="policy-body">
		<CompanyDetails />
	</section>
</main>

<style>
	.lede {
		max-width: 60ch;
		font-size: 1rem;
		line-height: 1.65;
		color: var(--ink-2);
		margin: 0 0 24px;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}

	.btn-wa,
	.btn-mail {
		display: inline-flex;
		align-items: center;
		padding: 11px 20px;
		border-radius: 999px;
		font-size: 0.9rem;
		font-weight: 600;
		text-decoration: none;
		transition: background 0.18s ease, border-color 0.18s ease;
	}

	.btn-wa {
		background: #25d366;
		color: #ffffff;
	}

	.btn-wa:hover {
		background: #20bd5a;
	}

	.btn-mail {
		border: 1px solid var(--rule-2);
		color: var(--ink);
	}

	.btn-mail:hover {
		border-color: var(--emerald);
	}
</style>
