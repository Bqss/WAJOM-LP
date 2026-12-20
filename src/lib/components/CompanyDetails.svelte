<script lang="ts">
	import { COMPANY, whatsappLink } from '$lib/data/company';

	let { title = 'Maklumat Peniaga' }: { title?: string } = $props();
</script>

<div class="legal-card company-details">
	<h2>{title}</h2>
	<dl>
		<div>
			<dt>Nama perniagaan</dt>
			<dd>{COMPANY.name}</dd>
		</div>
		<div>
			<dt>No. pendaftaran SSM</dt>
			<dd>{COMPANY.registrationNo}</dd>
		</div>
		<div>
			<dt>Alamat perniagaan</dt>
			<dd>
				{#each COMPANY.addressLines as line}
					<span class="line">{line}</span>
				{/each}
			</dd>
		</div>
		<div>
			<dt>Telefon / WhatsApp</dt>
			<dd>
				<a href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phoneDisplay}</a>
				<span class="sep" aria-hidden="true">·</span>
				<a href={whatsappLink()} target="_blank" rel="noopener">WhatsApp</a>
			</dd>
		</div>
		<div>
			<dt>E-mel</dt>
			<dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd>
		</div>
		<div>
			<dt>Waktu operasi</dt>
			<dd>{COMPANY.hoursMs}</dd>
		</div>
	</dl>
</div>

<style>
	dl {
		margin: 0;
		display: grid;
		gap: 14px;
	}

	dl > div {
		display: grid;
		grid-template-columns: minmax(150px, 200px) 1fr;
		gap: 16px;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--rule);
	}

	dl > div:last-child {
		border-bottom: 0;
		padding-bottom: 0;
	}

	dt {
		font-family: var(--mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
		color: var(--ink-3);
		padding-top: 2px;
	}

	dd {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--ink);
	}

	.line {
		display: block;
	}

	a {
		color: var(--emerald-2);
		text-decoration: none;
	}

	a:hover {
		text-decoration: underline;
	}

	.sep {
		margin: 0 8px;
		color: var(--ink-3);
	}

	@media (max-width: 560px) {
		dl > div {
			grid-template-columns: 1fr;
			gap: 4px;
		}
	}
</style>
