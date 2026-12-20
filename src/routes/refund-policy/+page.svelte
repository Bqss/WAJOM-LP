<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, LEGAL_LAST_UPDATED, whatsappLink } from '$lib/data/company';
</script>

<SEO
	title="Polisi Bayaran Balik & Pembatalan — Wajom!"
	description="Polisi bayaran balik (refund) dan pembatalan Wajom: jaminan wang dikembalikan 30 hari untuk langganan, terma AI token dan kelas, serta cara memohon."
	keywords="polisi refund wajom, refund policy wajom, polisi pembatalan wajom, bayaran balik wajom, money back guarantee"
	canonical="https://wajom.co/refund-policy"
	ogImage="https://wajom.co/logo.png"
	ogType="website"
/>

<main class="wrap">
	<section class="policy-hero">
		<span class="badge-tag">Dokumen Undang-Undang</span>
		<h1>Polisi Bayaran Balik &amp; Pembatalan</h1>
		<p class="meta">Kemaskini Terakhir: {LEGAL_LAST_UPDATED} · Jaminan Wang Dikembalikan 30 Hari</p>
	</section>

	<hr class="rule" />

	<section class="policy-body">
		<div class="legal-card">
			<h2>1. Skop Polisi</h2>
			<p>
				Polisi ini terpakai kepada semua pembelian di laman wajom.co dan portal.wajom.co, iaitu
				pelan langganan Wajom, pembelian AI Token dan yuran kelas. Wajom dikendalikan oleh
				{COMPANY.name} ({COMPANY.registrationNo}). Semua harga dinyatakan dalam Ringgit Malaysia (RM)
				dan dibayar melalui CHIP Payment Gateway.
			</p>
		</div>

		<div class="legal-card">
			<h2>2. Jaminan Wang Dikembalikan 30 Hari (Pelan Langganan)</h2>
			<p>
				Jika anda tidak berpuas hati dengan pelan langganan Wajom (bulanan atau tahunan), anda boleh
				memohon <strong>bayaran balik penuh</strong> dalam tempoh <strong>30 hari kalendar</strong>
				dari tarikh pembayaran pertama pelan tersebut, tanpa perlu memberi sebab.
			</p>
			<ul>
				<li>Jaminan ini terpakai sekali bagi setiap akaun, untuk pembelian pelan langganan yang pertama.</li>
				<li>
					Selepas bayaran balik diluluskan, akaun anda akan kembali kepada pelan Trial Percuma dan
					had penggunaan pelan berbayar tidak lagi terpakai.
				</li>
				<li>
					Selepas tempoh 30 hari, bayaran langganan tidak dibayar balik dan tiada bayaran balik
					pro-rata bagi baki tempoh langganan.
				</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>3. AI Token</h2>
			<ul>
				<li>
					Pembelian AI Token yang <strong>belum digunakan</strong> boleh dibayar balik sepenuhnya jika
					dipohon dalam tempoh 30 hari dari tarikh pembayaran.
				</li>
				<li>
					AI Token yang <strong>telah digunakan</strong> tidak boleh dibayar balik. Jika sebahagian
					token telah digunakan, bayaran balik dikira mengikut baki token yang belum digunakan.
				</li>
				<li>Token bonus atau token percuma (termasuk bonus kelas dan trial) tidak mempunyai nilai tunai dan tidak boleh dibayar balik.</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>4. Yuran Kelas</h2>
			<ul>
				<li>
					Yuran kelas boleh dibayar balik sepenuhnya jika dipohon dalam tempoh 30 hari dari tarikh
					pembayaran dan anda <strong>belum menghadiri</strong> sesi kelas tersebut.
				</li>
				<li>Yuran kelas tidak dibayar balik selepas anda menghadiri sesi kelas.</li>
				<li>
					Jika kelas dibatalkan atau ditunda oleh pihak kami, anda boleh memilih untuk dipindahkan ke
					sesi seterusnya atau menerima bayaran balik penuh.
				</li>
				<li>
					Apabila yuran kelas dibayar balik, token bonus kelas yang belum digunakan akan ditarik balik
					daripada akaun anda.
				</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>5. Caj Berganda atau Transaksi Bermasalah</h2>
			<p>
				Jika anda dicaj lebih daripada sekali bagi pesanan yang sama, atau akaun bank anda didebit
				tetapi pesanan tidak diaktifkan, kami akan membayar balik amaun yang terlebih caj sepenuhnya
				tanpa mengira tempoh di atas, selepas transaksi disahkan dengan CHIP.
			</p>
		</div>

		<div class="legal-card">
			<h2>6. Keadaan Yang Tidak Layak Bayaran Balik</h2>
			<ul>
				<li>
					Akaun yang digantung atau ditamatkan kerana melanggar
					<a href="/term-of-service">Terma Perkhidmatan</a> kami, termasuk penghantaran spam atau
					pelanggaran Dasar WhatsApp.
				</li>
				<li>Sekatan nombor WhatsApp oleh pihak WhatsApp/Meta akibat cara penggunaan oleh pengguna.</li>
				<li>Permohonan yang dibuat selepas tempoh yang dinyatakan dalam polisi ini.</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>7. Cara Memohon Bayaran Balik</h2>
			<p>Hubungi pasukan sokongan kami dengan maklumat berikut:</p>
			<ul>
				<li>Nama penuh serta e-mel atau nombor telefon yang didaftarkan dengan akaun Wajom.</li>
				<li>Nombor resit atau ID transaksi CHIP bagi pembayaran tersebut.</li>
				<li>Produk yang ingin dibayar balik (pelan langganan, AI Token atau kelas).</li>
			</ul>
			<p>
				Hantar permohonan melalui e-mel ke
				<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> atau WhatsApp ke
				<a href={whatsappLink('Salam, saya ingin memohon bayaran balik Wajom.')} target="_blank" rel="noopener"
					>{COMPANY.phoneDisplay}</a
				>. Kami akan membalas dalam tempoh 2 hari bekerja. Bayaran balik yang diluluskan dikreditkan
				semula ke kaedah pembayaran asal (akaun bank, kad atau e-wallet) dalam tempoh 7 hingga 14
				hari bekerja, bergantung kepada bank atau penyedia pembayaran anda.
			</p>
		</div>

		<div class="legal-card">
			<h2>8. Pembatalan Langganan</h2>
			<p>
				Pelan langganan Wajom dibayar secara pendahuluan bagi setiap tempoh (bulanan atau tahunan) dan
				<strong>tidak diperbaharui atau dicaj secara automatik</strong>. Untuk berhenti melanggan,
				anda hanya perlu tidak memperbaharui pelan apabila tempohnya tamat. Akses pelan berbayar kekal
				aktif sehingga akhir tempoh yang telah dibayar, dan tiada caj lanjut akan dikenakan.
			</p>
		</div>

		<div class="legal-card">
			<h2>9. Hak Pengguna &amp; Perubahan Polisi</h2>
			<p>
				Polisi ini tidak menjejaskan hak anda di bawah Akta Perlindungan Pengguna 1999 atau
				undang-undang Malaysia yang lain. Kami boleh mengemaskini polisi ini dari semasa ke semasa;
				versi terkini sentiasa dipaparkan di halaman ini bersama tarikh kemaskini. Lihat juga
				<a href="/shipping-policy">Polisi Penghantaran &amp; Pemulangan</a>.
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
