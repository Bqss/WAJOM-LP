<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, LEGAL_LAST_UPDATED, whatsappLink } from '$lib/data/company';
</script>

<SEO
	title="Polisi Privasi & Perlindungan Data — Wajom!"
	description="Polisi Privasi rasmi Wajom mengenai pengumpulan, penggunaan, pendedahan dan perlindungan data peribadi mengikut Akta Perlindungan Data Peribadi 2010 (APDP) Malaysia."
	keywords="polisi privasi wajom, privacy policy wajom, perlindungan data whatsapp, apdp 2010 wajom"
	canonical="https://wajom.co/privacy-policy"
	ogImage="https://wajom.co/logo.png"
	ogType="website"
/>

<main class="wrap">
	<section class="policy-hero">
		<span class="badge-tag">Dokumen Undang-Undang</span>
		<h1>Polisi Privasi Wajom</h1>
		<p class="meta">
			Kemaskini Terakhir: {LEGAL_LAST_UPDATED} · Patuh Akta Perlindungan Data Peribadi 2010 (APDP)
		</p>
	</section>

	<hr class="rule" />

	<section class="policy-body">
		<div class="legal-card">
			<h2>1. Pengenalan</h2>
			<p>
				Wajom dikendalikan oleh {COMPANY.name} ({COMPANY.registrationNo}), sebuah perniagaan yang
				berdaftar di Malaysia ("kami"). Polisi ini menerangkan cara kami mengumpul, menggunakan,
				mendedahkan dan melindungi data peribadi anda apabila anda melayari wajom.co, menggunakan
				portal.wajom.co atau membeli produk kami, selaras dengan Akta Perlindungan Data Peribadi 2010.
			</p>
		</div>

		<div class="legal-card">
			<h2>2. Data Yang Kami Kumpul</h2>
			<ul>
				<li>
					<strong>Maklumat pendaftaran:</strong> nama penuh, alamat e-mel, nombor telefon WhatsApp
					dan nama syarikat atau bisnes.
				</li>
				<li>
					<strong>Data transaksi:</strong> rekod pesanan dan pembayaran. Pembayaran diproses oleh CHIP
					Payment Gateway; kami tidak menerima atau menyimpan nombor kad kredit/debit atau butiran
					log masuk perbankan anda.
				</li>
				<li>
					<strong>Data perkhidmatan:</strong> kenalan, kempen, tetapan bot dan Agent AI, serta mesej
					WhatsApp yang diproses oleh sistem bagi pihak anda.
				</li>
				<li>
					<strong>Data teknikal:</strong> alamat IP, jenis peranti dan pelayar, serta log aktiviti
					untuk keselamatan dan penyelesaian masalah.
				</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>3. Tujuan Penggunaan</h2>
			<ul>
				<li>Menyediakan, mengendalikan dan menyelenggara perkhidmatan automasi WhatsApp Wajom.</li>
				<li>Memproses pembayaran, mengaktifkan pelan, mengkreditkan AI Token dan menguruskan pendaftaran kelas.</li>
				<li>Menghantar resit, notifikasi sistem, makluman perkhidmatan dan bantuan sokongan.</li>
				<li>Mengesan penyalahgunaan, spam dan penipuan, serta melindungi keselamatan platform.</li>
				<li>Mematuhi kehendak undang-undang dan pihak berkuasa di Malaysia.</li>
			</ul>
		</div>

		<div class="legal-card">
			<h2>4. Pendedahan Kepada Pihak Ketiga</h2>
			<p>Kami <strong>tidak menjual</strong> data peribadi anda. Data hanya dikongsi dengan:</p>
			<ul>
				<li>CHIP Payment Gateway, untuk memproses pembayaran anda.</li>
				<li>Penyedia pelayan dan infrastruktur awan yang menempatkan sistem Wajom.</li>
				<li>
					Penyedia model AI, hanya untuk memproses mesej dan pengetahuan yang anda tetapkan apabila
					ciri Agent AI atau Chat AI digunakan.
				</li>
				<li>Pihak berkuasa, apabila dikehendaki oleh undang-undang.</li>
			</ul>
			<p>Pihak ketiga ini hanya dibenarkan menggunakan data tersebut bagi tujuan di atas.</p>
		</div>

		<div class="legal-card">
			<h2>5. Penyimpanan &amp; Keselamatan Data</h2>
			<p>
				Data disimpan selagi akaun anda aktif atau selagi diperlukan untuk menyediakan perkhidmatan.
				Rekod transaksi disimpan sehingga 7 tahun bagi memenuhi kehendak perakaunan dan cukai. Kami
				menggunakan penyulitan HTTPS/TLS, kawalan akses dan sandaran berkala untuk melindungi data
				daripada akses, pengubahan atau pendedahan yang tidak dibenarkan.
			</p>
		</div>

		<div class="legal-card">
			<h2>6. Kuki &amp; Storan Pelayar</h2>
			<p>
				Laman wajom.co menyimpan pilihan bahasa dan tema anda dalam storan pelayar. Portal Wajom
				menggunakan kuki sesi yang diperlukan untuk log masuk. Kami tidak menggunakan kuki pengiklanan
				pihak ketiga di laman ini.
			</p>
		</div>

		<div class="legal-card">
			<h2>7. Hak Anda</h2>
			<p>
				Anda berhak untuk meminta akses kepada data peribadi anda, membetulkan data yang tidak tepat,
				menarik balik persetujuan, atau meminta akaun dan data anda dipadam (tertakluk kepada rekod
				yang wajib disimpan oleh undang-undang). Hantar permintaan ke
				<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> atau WhatsApp
				<a href={whatsappLink()} target="_blank" rel="noopener">{COMPANY.phoneDisplay}</a>. Kami akan
				membalas dalam tempoh 21 hari.
			</p>
		</div>

		<div class="legal-card">
			<h2>8. Perubahan Polisi</h2>
			<p>
				Kami boleh mengemaskini polisi ini dari semasa ke semasa. Versi terkini sentiasa dipaparkan di
				halaman ini bersama tarikh kemaskini.
			</p>
		</div>

		<CompanyDetails title="Hubungi Kami" />
	</section>
</main>

<style>
	.legal-card a {
		color: var(--emerald-2);
	}
</style>
