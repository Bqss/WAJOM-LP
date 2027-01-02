<script lang="ts">
	import CompanyDetails from '$lib/components/CompanyDetails.svelte';
	import { COMPANY, LEGAL_LAST_UPDATED } from '$lib/data/company';
	import LegalPage from '$lib/components/legal/LegalPage.svelte';
	import type { Fact } from '$lib/components/legal/policies';

	const facts: Fact[] = [
		{ text: ['Spam, promosi haram dan penipuan dilarang. Akaun boleh ditamatkan tanpa bayaran balik.', 'No spam, illegal promotions or scams. Accounts can be ended without a refund.'], to: 'larangan-spam', mark: 'nospam' },
		{ text: ['Pelan dibayar pendahuluan dan tidak diperbaharui secara automatik.', 'Plans are paid in advance and do not renew automatically.'], to: 'harga-pembayaran', mark: 'noloop' },
		{ text: ['Kata laluan, peranti dan semua aktiviti akaun adalah tanggungjawab anda.', 'Your password, devices and all account activity are your responsibility.'], to: 'akaun', mark: 'lock' },
		{ text: ['Kami tidak bertanggungjawab jika WhatsApp menyekat akaun kerana salah guna.', 'We are not responsible if WhatsApp blocks an account because of misuse.'], to: 'liabiliti', mark: 'nophone' }
	];
</script>

{#snippet intro()}
	Kemaskini Terakhir: {LEGAL_LAST_UPDATED} · Syarat Penggunaan Platform &amp; Langganan
{/snippet}

{#snippet s1()}
	<p>
		Wajom dikendalikan oleh {COMPANY.name} ({COMPANY.registrationNo}). Dengan mengakses atau
		menggunakan wajom.co, portal.wajom.co atau mana-mana perkhidmatan Wajom, anda bersetuju untuk
		terikat dengan Terma Perkhidmatan ini. Jika anda tidak bersetuju, sila jangan gunakan
		perkhidmatan ini.
	</p>
{/snippet}

{#snippet s2()}
	<p>
		Anda bertanggungjawab menjaga kerahsiaan maklumat akaun, termasuk kata laluan dan peranti
		WhatsApp yang dihubungkan. Segala aktiviti di bawah akaun anda adalah tanggungjawab anda.
		Maklumat yang anda berikan semasa pendaftaran mestilah tepat dan terkini.
	</p>
{/snippet}

{#snippet s3()}
	<p>
		Wajom menyediakan alat automasi untuk komunikasi dan pemasaran yang sah. Pengguna
		<strong>dilarang sama sekali</strong> menggunakan Wajom untuk menghantar spam, promosi haram,
		kandungan penipuan, atau apa-apa yang melanggar Dasar WhatsApp Business dan undang-undang
		Malaysia. Pelanggaran terma ini boleh menyebabkan akaun digantung atau ditamatkan serta-merta
		tanpa bayaran balik.
	</p>
{/snippet}

{#snippet s4()}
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
			<a href="/refund-policy">Refund Policy</a>, manakala penghantaran
			produk digital tertakluk kepada <a href="/shipping-policy">Polisi Penghantaran &amp; Pemulangan</a>.
		</li>
	</ul>
{/snippet}

{#snippet s5()}
	<p>
		Wajom tidak bertanggungjawab ke atas sekatan akaun WhatsApp (ban/block) yang berpunca daripada
		penyalahgunaan atau pelanggaran polisi WhatsApp oleh pengguna.
	</p>
{/snippet}

{#snippet s6()}
	<p>
		Terma ini ditadbir oleh undang-undang Malaysia. Kami boleh mengemaskini terma ini dari semasa
		ke semasa; versi terkini sentiasa dipaparkan di halaman ini bersama tarikh kemaskini.
	</p>
{/snippet}

{#snippet company()}
	<CompanyDetails />
{/snippet}

<LegalPage
	kind="terms"
	lang="ms"
	title="Terma Perkhidmatan Wajom"
	{intro}
	{facts}
	sections={[
		{ id: 'penerimaan', title: '1. Penerimaan Terma', body: s1 },
		{ id: 'akaun', title: '2. Akaun Pengguna & Tanggungjawab', body: s2 },
		{ id: 'larangan-spam', title: '3. Penggunaan Yang Dibenarkan & Larangan Spam', body: s3 },
		{ id: 'harga-pembayaran', title: '4. Harga, Pembayaran & AI Token', body: s4 },
		{ id: 'liabiliti', title: '5. Penafian Liabiliti', body: s5 },
		{ id: 'undang-undang', title: '6. Undang-Undang Yang Terpakai & Perubahan Terma', body: s6 },
		{ id: 'maklumat-peniaga', title: 'Maklumat Peniaga', body: company, bare: true }
	]}
/>
