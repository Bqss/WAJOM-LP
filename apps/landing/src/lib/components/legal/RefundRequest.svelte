<script lang="ts">
	import { copy, say, type Pair } from '../course/copy';
	import { COMPANY, whatsappLink } from '$lib/data/company';
	import { locale } from '$lib/i18n.svelte';

	// Builds the request from the details the policy asks for. Nothing typed here leaves the
	// browser: the text only becomes part of the wa.me and mailto links.
	const products: Pair[] = [['Langganan', 'Subscription'], ['AI Token', 'AI Tokens'], ['Yuran kelas', 'Class fee']];
	let product = $state(0);
	let email = $state('');
	let paid = $state('');
	let receipt = $state('');
	let reason = $state('');

	const paidOn = $derived.by(() => {
		const [y, m, d] = paid.split('-').map(Number);
		return d ? new Date(y, m - 1, d).toLocaleDateString(locale.current === 'en' ? 'en-GB' : 'ms-MY', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
	});
	const lines = $derived<[Pair, string][]>([
		[['Dibayar untuk', 'Paid for'], say(products[product])],
		[['E-mel akaun', 'Account email'], email.trim()],
		[['Tarikh bayaran', 'Payment date'], paidOn],
		[['ID transaksi CHIP', 'CHIP transaction ID'], receipt.trim()],
		[['Sebab', 'Reason'], reason.trim()]
	]);
	const hello = $derived(copy('Salam, saya ingin memohon bayaran balik untuk pembelian Wajom saya.', 'Hello, I would like to request a refund for my Wajom purchase.'));
	const message = $derived([hello, '', ...lines.map(([name, value]) => `${say(name)}: ${value}`)].join('\n'));
	const mail = $derived(`mailto:${COMPANY.email}?subject=${encodeURIComponent(copy('Permohonan bayaran balik Wajom', 'Wajom refund request'))}&body=${encodeURIComponent(message.replaceAll('\n', '\r\n'))}`);
</script>

<div class="request screen-only" lang={locale.current}>
	<form onsubmit={(e) => e.preventDefault()}>
		<h3>{copy('Sediakan permohonan anda', 'Prepare your request')}</h3>
		<fieldset>
			<legend>{copy('Anda bayar untuk apa?', 'What did you pay for?')}</legend>
			<div class="pick">{#each products as p, i (p[1])}<label><input type="radio" name="product" value={i} bind:group={product} /><span>{say(p)}</span></label>{/each}</div>
		</fieldset>
		<label>{copy('E-mel akaun Wajom', 'Wajom account email')}<input type="email" autocomplete="email" bind:value={email} /></label>
		<div class="two">
			<label>{copy('Tarikh bayaran', 'Payment date')}<input type="date" bind:value={paid} /></label>
			<label>{copy('ID transaksi CHIP, jika ada', 'CHIP transaction ID, if you have it')}<input type="text" autocomplete="off" bind:value={receipt} /></label>
		</div>
		<label>{copy('Sebab permohonan', 'Reason for the request')}<textarea rows="2" bind:value={reason}></textarea></label>
	</form>
	<div class="ready">
		<p class="msg">{hello}<span>{#each lines as [name, value] (name[1])}<b class:empty={!value}>{say(name)}: <em>{value || '…'}</em></b>{/each}</span></p>
		<div class="send">
			<a class="b-btn white" href={whatsappLink(message)} target="_blank" rel="noopener">{copy('Buka di WhatsApp', 'Open in WhatsApp')}</a>
			<a class="b-btn ghost" href={mail}>{copy('Buka di e-mel', 'Open in email')}</a>
		</div>
		<p>{copy('Anda sendiri yang tekan hantar. Halaman ini tidak menyimpan apa yang anda taip.', 'You press send yourself. This page does not keep what you type.')}</p>
	</div>
</div>

<style>
	.request { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); margin-top: 36px; color: #0a0f0d; line-height: 1.45; }
	form { display: grid; gap: 18px; align-content: start; padding: clamp(28px, 3.4vw, 44px) clamp(22px, 2.6vw, 36px) clamp(28px, 3vw, 40px); border-radius: clamp(48px, 6vw, 72px) 0 0 0; background: #e6f4ef; }
	h3 { margin: 0 0 2px; color: inherit; font: 700 1.375rem/1.2 var(--serif); letter-spacing: -0.025em; }
	fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
	legend { padding: 0; }
	form > label, .two label, legend { display: block; font-weight: 600; font-size: 1rem; }
	input:not([type='radio']), textarea { display: block; width: 100%; min-width: 0; min-height: 48px; margin: 6px 0 0; padding: 11px 16px; border: 0; border-radius: 16px 16px 16px 0; background: #fff; box-shadow: inset 0 0 0 1.5px #0c5f48; color: #0a0f0d; color-scheme: light; font: 500 1.0625rem/1.45 var(--sans); }
	textarea { field-sizing: content; min-height: 76px; max-height: 220px; resize: vertical; }
	.two { display: grid; gap: 18px; }
	.pick { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
	.pick input { position: absolute; opacity: 0; }
	.pick span { display: block; padding: 9px 15px; border-radius: 20px 20px 20px 0; background: #fff; color: #0c5f48; font-weight: 600; font-size: 1rem; cursor: pointer; }
	.pick :checked + span { background: #0c5f48; color: #fff; }
	.pick :focus-visible + span { outline: 3px solid #189f77; outline-offset: 2px; }
	.ready { display: flex; flex-direction: column; justify-content: flex-end; padding: clamp(28px, 3.4vw, 44px) clamp(22px, 2.6vw, 36px) clamp(28px, 3vw, 40px); background: #0c5f48; color: #fff; }
	.ready :focus-visible { outline-color: #fff; }
	.msg { margin: 0 0 24px; padding: 22px 24px; border-radius: 28px 28px 28px 0; background: #fff; color: #0a0f0d; line-height: 1.5; overflow-wrap: anywhere; }
	.msg span { display: grid; gap: 4px; margin-top: 14px; }
	.msg b { font-weight: 600; white-space: pre-line; }
	.msg em { font-weight: 400; }
	.send { display: grid; gap: 10px; }
	.ready > p:last-child { margin-top: 16px; font-size: 1rem; line-height: 1.45; }
	@media (max-width: 760px) { .request { grid-template-columns: minmax(0, 1fr); } }
</style>
