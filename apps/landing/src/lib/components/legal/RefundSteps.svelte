<script lang="ts">
	// What happens after a request. The tall step is the one with a deadline: three working days.
	const steps = [
		{ title: 'You send a request', text: 'By email or WhatsApp, within 24 hours of payment.' },
		{ title: 'We review it', text: 'Within 3\u00a0working days. Our working days are Monday to Friday, except public holidays.' },
		{ title: 'If approved, we return the money', text: 'To your original payment method where possible.' },
		{ title: 'Your bank shows the refund', text: 'This may need extra time.' }
	];
</script>

<ol>
	{#each steps as step, i (step.title)}
		<li>
			<span aria-hidden="true">{i + 1}</span>
			<div>
				<strong>{step.title}</strong>
				{step.text}
				{#if i === 1}<div class="days" aria-hidden="true">{#each [1, 2, 3] as d (d)}<i><b>Day {d}</b></i>{/each}</div>{/if}
			</div>
		</li>
	{/each}
</ol>

<style>
	ol { max-width: 44rem; margin: 36px 0 0; padding: 0; list-style: none; }
	li { position: relative; display: grid; grid-template-columns: 52px minmax(0, 1fr); gap: 0 22px; margin: 0 !important; padding: 0 0 34px !important; }
	li:last-child { padding-bottom: 0 !important; }
	li:not(:last-child)::after { content: ''; position: absolute; left: 24px; top: 52px; bottom: 0; width: 4px; background: #4ec294; }
	span { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 26px 26px 26px 0; background: #0c5f48; color: #fff; font: 700 1.375rem/1 var(--serif); }
	li > div { padding-top: 4px; max-width: 33rem; }
	strong { display: block; margin-bottom: 2px; color: var(--ink); font: 700 1.25rem/1.35 var(--serif); letter-spacing: -0.02em; }
	.days { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; align-items: end; max-width: 380px; margin: 18px 0 2px; padding-right: 24px; }
	.days i { position: relative; display: flex; align-items: flex-end; height: 58px; padding: 0 0 12px 12px; font-style: normal; }
	.days i:nth-child(2) { height: 74px; }
	.days i:nth-child(3) { height: 90px; }
	.days i::before { content: ''; position: absolute; inset: 0; border-radius: 32px 0 0 0; background: #e6f4ef; transform: skewX(-14.3deg); transform-origin: 0 100%; }
	.days i:nth-child(3)::before { background: #4ec294; }
	.days b { position: relative; color: #0a0f0d; font-weight: 600; line-height: 1.2; }
	@media (max-width: 480px) { li { grid-template-columns: 44px minmax(0, 1fr); gap: 0 16px; } span { width: 44px; height: 44px; } li:not(:last-child)::after { left: 20px; top: 44px; } }
	@media print { ol { margin-top: 8pt; } li { padding-bottom: 6pt !important; grid-template-columns: 16pt 1fr; gap: 0 4pt; } li::after, .days { display: none; } span { display: block; width: auto; height: auto; background: none; color: #000; font: 700 10.5pt/1.5 var(--sans); } li > div { padding: 0; } strong { font: 700 10.5pt/1.5 var(--sans); } }
</style>
