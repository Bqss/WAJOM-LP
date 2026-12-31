<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { COMPANY, LEGAL_LAST_UPDATED_EN, whatsappLink } from '$lib/data/company';

	const refundRequestMessage =
		'Hello, I would like to request a refund for my Wajom subscription.';
</script>

<SEO
	title="Refund Policy — Wajom"
	description="Refund Policy for Wajom subscription service: 24-hour refund window, exceptions, how to request a refund, and processing times."
	keywords="refund policy wajom, wajom refund, subscription refund malaysia"
	canonical="https://wajom.co/refund-policy"
	ogImage="https://wajom.co/logo.png"
	ogType="website"
/>

<main class="wrap">
	<section class="policy-hero">
		<span class="badge-tag">Legal</span>
		<h1>Refund Policy</h1>
		<p class="meta">Last updated: {LEGAL_LAST_UPDATED_EN}</p>
	</section>

	<hr class="rule" />

	<section class="policy-body">
		<div class="legal-card">
			<h2>Refund period</h2>
			<p>
				Wajom is a subscription service. You may request a refund within <strong>24 hours</strong> of
				payment. After 24 hours, payments are non-refundable, except as stated below.
			</p>
		</div>

		<div class="legal-card">
			<h2>Exceptions</h2>
			<p>You may still request a refund after 24 hours if:</p>
			<ul>
				<li>you were charged more than once for the same subscription; or</li>
				<li>we are unable to provide the service you paid for.</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>How to request a refund</h2>
			<p>
				Contact us at
				<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
				or
				<a href={whatsappLink(refundRequestMessage)} target="_blank" rel="noopener">WhatsApp</a>
				({COMPANY.phoneDisplay}) with your account email, payment date and reason for the request.
			</p>
		</div>

		<div class="legal-card">
			<h2>Processing</h2>
			<p>
				We review requests within <strong>3 working days</strong>. Approved refunds are returned to
				your original payment method where possible. Your bank may need extra time to show the
				refund.
			</p>
		</div>

		<div class="legal-card">
			<p class="consumer-law">
				Nothing in this policy limits your rights under applicable consumer law.
			</p>
		</div>

		<div class="legal-card">
			<h2>Contact</h2>
			<p>
				{COMPANY.name}, <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>,
				<a href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phoneDisplay}</a>
			</p>
		</div>
	</section>
</main>

<style>
	.legal-card a {
		color: var(--emerald-2);
	}

	.consumer-law {
		margin: 0;
	}
</style>