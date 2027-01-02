<script lang="ts">
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, PRIVACY_LAST_UPDATED, whatsappLink } from '$lib/data/company';
	import LegalPage from '$lib/components/legal/LegalPage.svelte';
	import type { Fact } from '$lib/components/legal/policies';

	const facts: Fact[] = [
		{ text: ['Kami tidak menjual data peribadi anda.', 'We do not sell your personal data.'], to: 'pihak-ketiga', mark: 'nosale' },
		{ text: ['Kami tidak menerima atau menyimpan nombor kad atau log masuk bank anda.', 'We do not receive or store your card number or bank login.'], to: 'data-dikumpul', mark: 'nocard' },
		{ text: ['Rekod transaksi disimpan sehingga 7 tahun.', 'Transaction records are kept for up to 7 years.'], to: 'penyimpanan', mark: 'tally', n: 7 },
		{ text: ['Minta akses, pembetulan atau pemadaman data anda. Kami membalas dalam tempoh 21 hari.', 'Ask to access, correct or delete your data. We reply within 21 days.'], to: 'hak-anda', mark: 'tally', n: 21 }
	];
</script>

{#snippet intro()}
	Kemaskini Terakhir: {PRIVACY_LAST_UPDATED} · Patuh Akta Perlindungan Data Peribadi 2010 (APDP)
{/snippet}

{#snippet s1()}
	<p>
		Wajom dikendalikan oleh {COMPANY.name} ({COMPANY.registrationNo}), sebuah perniagaan yang
		berdaftar di Malaysia ("kami"). Polisi ini menerangkan cara kami mengumpul, menggunakan,
		mendedahkan dan melindungi data peribadi anda apabila anda melayari wajom.co, menggunakan
		portal.wajom.co atau membeli produk kami, selaras dengan Akta Perlindungan Data Peribadi 2010.
	</p>
{/snippet}

{#snippet s2()}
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
{/snippet}

{#snippet s3()}
	<ul>
		<li>Menyediakan, mengendalikan dan menyelenggara perkhidmatan automasi WhatsApp Wajom.</li>
		<li>Memproses pembayaran, mengaktifkan pelan, mengkreditkan AI Token dan menguruskan pendaftaran kelas.</li>
		<li>Menghantar resit, notifikasi sistem, makluman perkhidmatan dan bantuan sokongan.</li>
		<li>Mengesan penyalahgunaan, spam dan penipuan, serta melindungi keselamatan platform.</li>
		<li>Mengukur keberkesanan iklan dan memahami cara pelawat menggunakan laman kami.</li>
		<li>Mematuhi kehendak undang-undang dan pihak berkuasa di Malaysia.</li>
	</ul>
{/snippet}

{#snippet s4()}
	<p>Kami <strong>tidak menjual</strong> data peribadi anda. Data hanya dikongsi dengan:</p>
	<ul>
		<li>CHIP Payment Gateway, untuk memproses pembayaran anda.</li>
		<li>Penyedia pelayan dan infrastruktur awan yang menempatkan sistem Wajom.</li>
		<li>
			Penyedia model AI, hanya untuk memproses mesej dan pengetahuan yang anda tetapkan apabila
			ciri Agent AI atau Chat AI digunakan.
		</li>
		<li>
			Meta dan Google, untuk mengukur iklan dan penggunaan laman. Kepada Meta, kami menghantar
			peristiwa seperti lawatan halaman dan pendaftaran bersama alamat IP, jenis pelayar dan
			pengecam kuki. Jika anda mengisi borang, nama, e-mel dan nombor telefon dihantar dalam
			bentuk kod hash, bukan teks asal.
		</li>
		<li>Pihak berkuasa, apabila dikehendaki oleh undang-undang.</li>
	</ul>
	<p>Pihak ketiga ini hanya dibenarkan menggunakan data tersebut bagi tujuan di atas.</p>
{/snippet}

{#snippet s5()}
	<p>
		Data disimpan selagi akaun anda aktif atau selagi diperlukan untuk menyediakan perkhidmatan.
		Rekod transaksi disimpan sehingga 7 tahun bagi memenuhi kehendak perakaunan dan cukai. Kami
		menggunakan penyulitan HTTPS/TLS, kawalan akses dan sandaran berkala untuk melindungi data
		daripada akses, pengubahan atau pendedahan yang tidak dibenarkan.
	</p>
{/snippet}

{#snippet s6()}
	<p>
		Laman wajom.co menyimpan pilihan bahasa dan tema anda dalam storan pelayar. Portal Wajom
		menggunakan kuki sesi yang diperlukan untuk log masuk.
	</p>
	<p>
		Laman ini juga menggunakan Google Tag Manager dan Meta Pixel untuk mengukur iklan dan
		penggunaan laman. Kuki Meta seperti <strong>_fbp</strong> dan <strong>_fbc</strong> disimpan
		sehingga 90 hari. Anda boleh memadam atau menyekat kuki melalui tetapan pelayar; laman ini masih
		boleh digunakan seperti biasa.
	</p>
{/snippet}

{#snippet s7()}
	<p>
		Anda berhak untuk meminta akses kepada data peribadi anda, membetulkan data yang tidak tepat,
		menarik balik persetujuan, atau meminta akaun dan data anda dipadam (tertakluk kepada rekod
		yang wajib disimpan oleh undang-undang). Hantar permintaan ke
		<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> atau WhatsApp
		<a href={whatsappLink()} target="_blank" rel="noopener">{COMPANY.phoneDisplay}</a>. Kami akan
		membalas dalam tempoh 21 hari.
	</p>
{/snippet}

{#snippet s8()}
	<p>
		Kami boleh mengemaskini polisi ini dari semasa ke semasa. Versi terkini sentiasa dipaparkan di
		halaman ini bersama tarikh kemaskini.
	</p>
{/snippet}

{#snippet company()}
	<CompanyDetails title="Hubungi Kami" />
{/snippet}

<LegalPage
	kind="privacy"
	lang="ms"
	title="Polisi Privasi Wajom"
	{intro}
	{facts}
	sections={[
		{ id: 'pengenalan', title: '1. Pengenalan', body: s1 },
		{ id: 'data-dikumpul', title: '2. Data Yang Kami Kumpul', body: s2 },
		{ id: 'tujuan', title: '3. Tujuan Penggunaan', body: s3 },
		{ id: 'pihak-ketiga', title: '4. Pendedahan Kepada Pihak Ketiga', body: s4 },
		{ id: 'penyimpanan', title: '5. Penyimpanan & Keselamatan Data', body: s5 },
		{ id: 'kuki', title: '6. Kuki & Storan Pelayar', body: s6 },
		{ id: 'hak-anda', title: '7. Hak Anda', body: s7 },
		{ id: 'perubahan', title: '8. Perubahan Polisi', body: s8 },
		{ id: 'hubungi-kami', title: 'Hubungi Kami', body: company, bare: true }
	]}
/>
