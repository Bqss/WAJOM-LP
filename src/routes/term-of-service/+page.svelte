<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, LEGAL_LAST_UPDATED } from '$lib/data/company';
</script>

<SEO
	title="Terma & Syarat Perkhidmatan — Wajom!"
	description="Terma dan syarat perkhidmatan rasmi penggunaan platform automasi WhatsApp Wajom di Malaysia."
	keywords="terma syarat wajom, terms of service wajom, syarat penggunaan wajom, terma perkhidmatan"
	canonical="https://wajom.co/term-of-service"
	ogImage="https://wajom.co/logo.png"
	ogType="website"
/>

<main class="wrap">
	<section class="policy-hero">
		<span class="badge-tag">Dokumen Undang-Undang</span>
		<h1>Terma Perkhidmatan Wajom</h1>
		<p class="meta">Kemaskini Terakhir: {LEGAL_LAST_UPDATED} · Syarat Penggunaan Platform &amp; Langganan</p>
	</section>

	<hr class="rule" />

	<section class="policy-body">
		<div class="legal-card">
			<h2>1. Penerimaan Terma</h2>
			<p>
				Wajom dikendalikan oleh {COMPANY.name} ({COMPANY.registrationNo}). Dengan mengakses atau
				menggunakan wajom.co, portal.wajom.co atau mana-mana perkhidmatan Wajom, anda bersetuju untuk
				terikat dengan Terma Perkhidmatan ini. Jika anda tidak bersetuju, sila jangan gunakan
				perkhidmatan ini.
			</p>
		</div>

		<div class="legal-card">
			<h2>2. Akaun Pengguna &amp; Tanggungjawab</h2>
			<p>
				Anda bertanggungjawab menjaga kerahsiaan maklumat akaun, termasuk kata laluan dan peranti
				WhatsApp yang dihubungkan. Segala aktiviti di bawah akaun anda adalah tanggungjawab anda.
				Maklumat yang anda berikan semasa pendaftaran mestilah tepat dan terkini.
			</p>
		</div>

		<div class="legal-card">
			<h2>3. Penggunaan Yang Dibenarkan &amp; Larangan Spam</h2>
			<p>
				Wajom menyediakan alat automasi untuk komunikasi dan pemasaran yang sah. Pengguna
				<strong>dilarang sama sekali</strong> menggunakan Wajom untuk menghantar spam, promosi haram,
				kandungan penipuan, atau apa-apa yang melanggar Dasar WhatsApp Business dan undang-undang
				Malaysia. Pelanggaran terma ini boleh menyebabkan akaun digantung atau ditamatkan serta-merta
				tanpa bayaran balik.
			</p>
		</div>

		<div class="legal-card">
			<h2>4. Harga, Pembayaran &amp; AI Token</h2>
			<ul>
				<li>Semua harga dinyatakan dalam Ringgit Malaysia (RM) dan dibayar melalui CHIP Payment Gateway.</li>
				<li>
					Pelan langganan dibayar secara pendahuluan bagi setiap tempoh (bulanan atau tahunan) dan
					tidak diperbaharui atau dicaj secara automatik.
				</li>
				<li>
					AI Token terikat dengan akaun yang didaftarkan dan tidak boleh dipindah milik kepada pihak
					ketiga melainkan dibenarkan secara bertulis oleh pentadbir Wajom.
				</li>
				<li>
					Bayaran balik dan pembatalan tertakluk kepada
					<a href="/refund-policy">Polisi Bayaran Balik &amp; Pembatalan</a>, manakala penghantaran
					produk digital tertakluk kepada <a href="/shipping-policy">Polisi Penghantaran &amp; Pemulangan</a>.
				</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>5. Penafian Liabiliti</h2>
			<p>
				Wajom tidak bertanggungjawab ke atas sekatan akaun WhatsApp (ban/block) yang berpunca daripada
				penyalahgunaan atau pelanggaran polisi WhatsApp oleh pengguna.
			</p>
		</div>

		<div class="legal-card">
			<h2>6. Undang-Undang Yang Terpakai &amp; Perubahan Terma</h2>
			<p>
				Terma ini ditadbir oleh undang-undang Malaysia. Kami boleh mengemaskini terma ini dari semasa
				ke semasa; versi terkini sentiasa dipaparkan di halaman ini bersama tarikh kemaskini.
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
