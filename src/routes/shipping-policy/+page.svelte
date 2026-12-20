<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, LEGAL_LAST_UPDATED, whatsappLink } from '$lib/data/company';
</script>

<SEO
	title="Polisi Penghantaran & Pemulangan — Wajom!"
	description="Cara dan tempoh penghantaran produk digital Wajom (pelan langganan, AI Token dan kelas), serta polisi pemulangan bagi produk digital."
	keywords="polisi penghantaran wajom, shipping policy wajom, return policy wajom, penghantaran produk digital, pemulangan wajom"
	canonical="https://wajom.co/shipping-policy"
	ogImage="https://wajom.co/logo.png"
	ogType="website"
/>

<main class="wrap">
	<section class="policy-hero">
		<span class="badge-tag">Dokumen Undang-Undang</span>
		<h1>Polisi Penghantaran &amp; Pemulangan</h1>
		<p class="meta">Kemaskini Terakhir: {LEGAL_LAST_UPDATED} · Produk &amp; Perkhidmatan Digital</p>
	</section>

	<hr class="rule" />

	<section class="policy-body">
		<div class="legal-card">
			<h2>1. Produk Digital Sahaja</h2>
			<p>
				{COMPANY.name} ({COMPANY.registrationNo}) menjual produk dan perkhidmatan digital di bawah
				jenama Wajom sahaja. <strong>Tiada barangan fizikal dihantar</strong>, maka tiada kos
				penghantaran atau pos dikenakan. Semua produk dihantar secara dalam talian dan boleh dibeli
				serta digunakan dari mana-mana lokasi.
			</p>
		</div>

		<div class="legal-card">
			<h2>2. Kaedah &amp; Tempoh Penghantaran</h2>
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
		</div>

		<div class="legal-card">
			<h2>3. Kelewatan atau Kegagalan Penghantaran</h2>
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
		</div>

		<div class="legal-card">
			<h2>4. Pemulangan Produk</h2>
			<p>
				Oleh kerana produk Wajom adalah digital dan diaktifkan serta-merta, produk tidak dipulangkan
				secara fizikal. Sebarang permintaan untuk membatalkan pembelian dan mendapatkan semula wang
				diuruskan mengikut <a href="/refund-policy">Polisi Bayaran Balik &amp; Pembatalan</a> kami,
				termasuk jaminan wang dikembalikan 30 hari bagi pelan langganan.
			</p>
		</div>

		<div class="legal-card">
			<h2>5. Perubahan Polisi</h2>
			<p>
				Kami boleh mengemaskini polisi ini dari semasa ke semasa. Versi terkini sentiasa dipaparkan di
				halaman ini bersama tarikh kemaskini.
			</p>
		</div>

		<CompanyDetails />
	</section>
</main>

<style>
	.legal-card a {
		color: var(--emerald-2);
	}
</style>
