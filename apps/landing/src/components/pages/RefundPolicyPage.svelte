<script lang="ts">
	import { COMPANY, LEGAL_LAST_UPDATED_EN, whatsappLink } from '$lib/data/company';
	import LegalPage from '$lib/components/legal/LegalPage.svelte';
	import RefundRequest from '$lib/components/legal/RefundRequest.svelte';
	import RefundSteps from '$lib/components/legal/RefundSteps.svelte';
	import RefundWindow from '$lib/components/legal/RefundWindow.svelte';
	import type { Fact } from '$lib/components/legal/policies';

	const refundRequestMessage =
		'Hello, I would like to request a refund for my Wajom subscription.';

	// LegalPage shows the English half only, because this policy stays in English.
	const facts: Fact[] = [
		{ text: ['', 'Ask for a refund within 24\u00a0hours of payment.'], to: 'refund-period', mark: 'clock' },
		{ text: ['', 'After that, only for a double charge or a service we cannot provide.'], to: 'exceptions', mark: 'twice' },
		{ text: ['', 'We review your request within 3\u00a0working days.'], to: 'processing', mark: 'tally', n: 3 },
		{ text: ['', 'Approved refunds go back to your original payment method where possible.'], to: 'processing', mark: 'back' }
	];
</script>

{#snippet intro()}
	Last updated: {LEGAL_LAST_UPDATED_EN}
{/snippet}

{#snippet about()}
	<p>
		Wajom is run by {COMPANY.name} ({COMPANY.registrationNo}), a business registered in Malaysia.
		This policy explains when you may request a refund and how to do it.
	</p>
	<p>It covers what you buy from us on wajom.co and portal.wajom.co:</p>
	<ul>
		<li>Wajom subscription plans, monthly or yearly;</li>
		<li>AI Tokens; and</li>
		<li>class fees.</li>
	</ul>
	<p>All prices are in Ringgit Malaysia (RM) and are paid through CHIP Payment Gateway.</p>
{/snippet}

{#snippet period()}
	<p>
		Wajom is a subscription service. You may request a refund within <strong>24 hours</strong> of
		payment. After 24 hours, payments are non-refundable, except as stated below.
	</p>
{/snippet}

{#snippet counting()}
	<p>
		The 24 hours start when your payment goes through, and they include nights, weekends and public
		holidays. Your request counts from the moment you send it, even if our office is closed at that
		time.
	</p>
	<RefundWindow />
{/snippet}

{#snippet exceptions()}
	<p>You may still request a refund after 24 hours if:</p>
	<ul>
		<li>you were charged more than once for the same subscription; or</li>
		<li>we are unable to provide the service you paid for.</li>
	</ul>
{/snippet}

{#snippet problems()}
	<p>
		<strong>Charged more than once.</strong> Send us the payment date and CHIP transaction ID of each
		charge, so that we can compare them.
	</p>
	<p>
		<strong>Paid, but nothing arrived.</strong> If your plan, AI Tokens or class details have not
		arrived within 24 hours of payment, contact us with your CHIP transaction ID. We will check and
		resolve the issue within 1 working day. If the product cannot be delivered, you will receive a full
		refund. This is also stated in our <a href="/shipping-policy#kelewatan">Shipping Policy</a>.
	</p>
	<p>
		<strong>Failed or pending payment.</strong> Delivery only starts once CHIP confirms your payment. If
		your bank account was debited but the payment still shows as failed or pending, contact us with your
		CHIP transaction ID.
	</p>
{/snippet}

{#snippet request()}
	<p>
		Contact us at
		<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
		or
		<a href={whatsappLink(refundRequestMessage)} target="_blank" rel="noopener">WhatsApp</a>
		({COMPANY.phoneDisplay}) with your account email, payment date and reason for the request.
	</p>
	<p>
		If you have it, add the CHIP transaction ID from your receipt. It helps us find the payment. Please
		do not send your password, card number or bank login.
	</p>
	<RefundRequest />
{/snippet}

{#snippet processing()}
	<p>
		We review requests within <strong>3 working days</strong>. Approved refunds are returned to
		your original payment method where possible. Your bank may need extra time to show the
		refund.
	</p>
	<RefundSteps />
{/snippet}

{#snippet cancelling()}
	<p>
		Cancelling stops future payments. A refund returns a payment you have already made. They are two
		separate things.
	</p>
	<p>
		Subscription plans are paid in advance for each period, monthly or yearly. They are not renewed or
		charged automatically, so to stop your subscription you simply do not pay for the next period. This
		does not by itself refund a period you have already paid for. For that, send a refund request within
		the refund period above.
	</p>
{/snippet}

{#snippet tokens()}
	<p>
		The same rules apply to AI Tokens and class fees: you may request a refund within 24 hours of
		payment, and after that they are non-refundable, except as stated under
		<a href="#exceptions">Exceptions</a>.
	</p>
{/snippet}

{#snippet trial()}
	<p>
		The free trial costs RM0, so there is nothing to refund. It ends 7 days
		after you add your WhatsApp number in the portal, or when its quota runs out, whichever comes
		first. The portal shows the exact end date. If you add another number to the same account later,
		its trial period may be shorter.
	</p>
	<p>
		When the trial ends, your number goes to sleep and stops sending. It may then be removed from
		Wajom together with its data, unless you move to a paid plan.
	</p>
{/snippet}

{#snippet suspended()}
	<p>
		Under our <a href="/term-of-service#larangan-spam">Terms of Service</a>, an account used for spam,
		illegal promotions or fraudulent content, or in breach of the WhatsApp Business Policy or Malaysian
		law, may be suspended or terminated immediately without a refund.
	</p>
{/snippet}

{#snippet chargebacks()}
	<p>
		If you see a charge you do not recognise, please contact us first so that we can check it with you.
		If you have already opened a dispute with your bank or card issuer, mention it in your request, so
		that the same payment is not refunded twice.
	</p>
{/snippet}

{#snippet rights()}
	<p>
		Nothing in this policy limits your rights under applicable consumer law.
	</p>
{/snippet}

{#snippet changes()}
	<p>
		We may update this policy from time to time. The latest version is always shown on this page with
		the date it was updated.
	</p>
{/snippet}

{#snippet contact()}
	<p>
		{COMPANY.name}, <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>,
		<a href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phoneDisplay}</a>
	</p>
	<p>{COMPANY.addressLines.join(', ')}</p>
	<p>{COMPANY.hoursEn}</p>
{/snippet}

<LegalPage
	kind="refund"
	lang="en"
	title="Refund Policy"
	{intro}
	{facts}
	sections={[
		{ id: 'about-this-policy', title: 'About this policy', body: about },
		{ id: 'refund-period', title: 'Refund period', body: period },
		{ id: 'how-24-hours-are-counted', title: 'How the 24 hours are counted', body: counting },
		{ id: 'exceptions', title: 'Exceptions', body: exceptions },
		{ id: 'payment-problems', title: 'Double, failed and pending payments', body: problems },
		{ id: 'how-to-request', title: 'How to request a refund', body: request },
		{ id: 'processing', title: 'Processing', body: processing },
		{ id: 'cancelling', title: 'Cancelling a subscription', body: cancelling },
		{ id: 'tokens-and-classes', title: 'AI Tokens and class fees', body: tokens },
		{ id: 'free-trial', title: 'Free trial', body: trial },
		{ id: 'suspended-accounts', title: 'Suspended accounts', body: suspended },
		{ id: 'chargebacks', title: 'Chargebacks', body: chargebacks },
		{ id: 'your-rights', title: 'Your rights', body: rights },
		{ id: 'changes', title: 'Changes to this policy', body: changes },
		{ id: 'contact', title: 'Contact', body: contact }
	]}
/>
