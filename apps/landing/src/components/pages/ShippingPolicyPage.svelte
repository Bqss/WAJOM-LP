<script lang="ts">
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, LEGAL_LAST_UPDATED, whatsappLink } from '$lib/data/company';
	import LegalPage from '$lib/components/legal/LegalPage.svelte';
	import type { Fact } from '$lib/components/legal/policies';

	const facts: Fact[] = [
		{ text: ['Semuanya digital. Tiada barang dipos dan tiada kos penghantaran.', 'Everything is digital. Nothing is posted and there is no delivery cost.'], to: 'produk-digital', mark: 'noparcel' },
		{ text: ['Pelan lazimnya aktif dalam beberapa minit selepas pembayaran berjaya.', 'Plans are usually active within minutes of a successful payment.'], to: 'kaedah-tempoh', mark: 'clock' },
		{ text: ['Belum terima dalam 24 jam? Hubungi kami bersama ID transaksi CHIP.', 'Nothing after 24 hours? Contact us with your CHIP transaction ID.'], to: 'kelewatan', mark: 'ask' },
		{ text: ['Jika produk tidak dapat dihantar, anda menerima bayaran balik penuh.', 'If a product cannot be delivered, you receive a full refund.'], to: 'kelewatan', mark: 'back' }
	];
</script>

{#snippet intro()}
	Kemaskini Terakhir: {LEGAL_LAST_UPDATED} · Produk &amp; Perkhidmatan Digital
{/snippet}

{#snippet s1()}
	<p>
		{COMPANY.name} ({COMPANY.registrationNo}) menjual produk dan perkhidmatan digital di bawah
		jenama Wajom sahaja. <strong>Tiada barangan fizikal dihantar</strong>, maka tiada kos
		penghantaran atau pos dikenakan. Semua produk dihantar secara dalam talian dan boleh dibeli
		serta digunakan dari mana-mana lokasi.
	</p>
{/snippet}

{#snippet s2()}
	<p>Penghantaran bermula sebaik sahaja pembayaran disahkan oleh CHIP Payment Gateway:</p>
	<ul>
		<li>
			<strong>Pelan langganan Wajom:</strong> diaktifkan secara automatik pada akaun anda di
			portal.wajom.co, lazimnya dalam beberapa minit selepas pembayaran berjaya.
		</li>
		<li>
			<strong>AI Token:</strong> dikreditkan terus ke baki token akaun Wajom anda sebaik sahaja
			pembayaran berjaya.
		</li>
		<li>
			<strong>Kelas:</strong> pengesahan pendaftaran dipaparkan sebaik pembayaran berjaya dan
			dihantar ke e-mel anda. Pautan Zoom kelas dikongsi di dalam Group WhatsApp peserta
			selewat-lewatnya 1 hari sebelum sesi bermula. Token bonus kelas dikreditkan ke akaun Wajom
			anda selepas pembayaran.
		</li>
	</ul>
	<p>
		Resit pembayaran dihantar oleh CHIP ke alamat e-mel yang anda berikan semasa pembayaran.
	</p>
{/snippet}

{#snippet s3()}
	<p>
		Jika pelan, token atau maklumat kelas belum diterima dalam tempoh 24 jam selepas pembayaran,
		sila hubungi kami melalui WhatsApp
		<a href={whatsappLink('Salam, pembelian Wajom saya belum diaktifkan.')} target="_blank" rel="noopener"
			>{COMPANY.phoneDisplay}</a
		>
		atau e-mel <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> bersama ID transaksi CHIP.
		Kami akan menyemak dan menyelesaikan isu tersebut dalam tempoh 1 hari bekerja. Jika produk
		tidak dapat dihantar, anda akan menerima bayaran balik penuh.
	</p>
{/snippet}

{#snippet s4()}
	<p>
		Oleh kerana produk Wajom adalah digital dan diaktifkan serta-merta, produk tidak dipulangkan
		secara fizikal. Sebarang permintaan untuk membatalkan pembelian dan mendapatkan semula wang
		diuruskan mengikut <a href="/refund-policy">Refund Policy</a> kami.
	</p>
{/snippet}

{#snippet s5()}
	<p>
		Kami boleh mengemaskini polisi ini dari semasa ke semasa. Versi terkini sentiasa dipaparkan di
		halaman ini bersama tarikh kemaskini.
	</p>
{/snippet}

{#snippet company()}
	<CompanyDetails />
{/snippet}

<LegalPage
	kind="shipping"
	lang="ms"
	title="Polisi Penghantaran &amp; Pemulangan"
	{intro}
	{facts}
	sections={[
		{ id: 'produk-digital', title: '1. Produk Digital Sahaja', body: s1 },
		{ id: 'kaedah-tempoh', title: '2. Kaedah & Tempoh Penghantaran', body: s2 },
		{ id: 'kelewatan', title: '3. Kelewatan atau Kegagalan Penghantaran', body: s3 },
		{ id: 'pemulangan', title: '4. Pemulangan Produk', body: s4 },
		{ id: 'perubahan', title: '5. Perubahan Polisi', body: s5 },
		{ id: 'maklumat-peniaga', title: 'Maklumat Peniaga', body: company, bare: true }
	]}
/>
