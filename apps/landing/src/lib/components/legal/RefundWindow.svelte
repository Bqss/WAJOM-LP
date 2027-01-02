<script lang="ts">
	// The 24 hours as 24 windows, one per hour, from payment to the last moment to ask.
	const hours = Array.from({ length: 24 }, (_, i) => i);
</script>

<figure>
	<div class="hours" aria-hidden="true">{#each hours as h (h)}<i></i>{/each}<b></b><b></b><b></b></div>
	<div class="ends">
		<p><strong>Monday, 3:00&nbsp;pm</strong>Example: your payment goes through</p>
		<p><strong>Tuesday, 3:00&nbsp;pm</strong>24 hours later: the refund period ends</p>
	</div>
</figure>

<style>
	figure { margin: 32px 0 0; padding: clamp(30px, 4vw, 52px) clamp(22px, 4vw, 52px) clamp(26px, 3vw, 40px); border-radius: clamp(48px, 7vw, 96px) 0 0 0; background: #4ec294; color: #0a0f0d; }
	.hours { display: flex; gap: 4px; padding-left: 10px; }
	.hours > * { flex: 1; height: 64px; border-radius: 10px 0 0 0; background: #0c5f48; transform: skewX(-14.3deg); }
	.hours b { background: none; box-shadow: inset 0 0 0 2px #0c5f48; }
	.ends { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 20px; }
	.ends p { max-width: 17em; color: inherit; line-height: 1.4; }
	.ends p + p { justify-self: end; margin: 0; padding-right: 12%; }
	strong { display: block; margin-bottom: 4px; color: inherit; font: 700 1.25rem/1.25 var(--serif); letter-spacing: -0.02em; }
	@media (max-width: 560px) {
		.hours { gap: 3px; }
		.hours > * { height: 48px; border-radius: 6px 0 0 0; }
		.hours b + b { display: none; }
		.ends p + p { padding-right: 0; }
	}
	@media print { figure { padding: 0; margin-top: 8pt; background: none; break-inside: avoid; } .hours { display: none; } .ends { margin: 0; } strong { font: 700 10.5pt var(--sans); } }
</style>
