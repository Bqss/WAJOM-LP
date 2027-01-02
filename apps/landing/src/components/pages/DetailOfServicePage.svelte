<script lang="ts">
	import LegalPage from '$lib/components/legal/LegalPage.svelte';
	import type { Fact } from '$lib/components/legal/policies';

	const facts: Fact[] = [
		{ text: ['Kempen follow-up dihantar ikut jadual, ke nombor personal dan group.', 'Follow-up campaigns go out on schedule, to personal numbers and groups.'], to: 'outreach-campaign', mark: 'send' },
		{ text: ['AI menjawab prospek ikut gaya jawapan anda.', 'AI answers prospects in your own style.'], to: 'customer-service-ai', mark: 'chat' },
		{ text: ['Satu fail JSON, dan tetapan anda dipasang oleh seluruh pasukan.', 'One JSON file, and the whole team installs your settings.'], to: 'duplikasi-pasukan', mark: 'copies' },
		{ text: ['Data dan status prospek tersusun tanpa Excel yang bersepah.', 'Prospect data and status stay in order, without messy spreadsheets.'], to: 'data-prospek', mark: 'rows' }
	];
</script>

{#snippet intro()}
	Ini bukan sekadar alat pemasaran biasa. Wajom adalah ekosistem pertumbuhan lengkap untuk WhatsApp — rakan
	strategik yang mengautomasikan tugasan harian agar anda fokus membina pasukan.
{/snippet}

{#snippet s1()}
	<p>Struktur lengkap yang direka khas untuk keperluan Top Leader MLM, Hartanah, Insurans, dan Emas.</p>
{/snippet}

{#snippet s2()}
	<p>
		Hantar kempen follow-up berjadual secara personal atau ke group WhatsApp. Bekerja 24/7 tanpa perlu
		membuka laptop setiap hari.
	</p>
	<ul>
		<li>Follow-up berjadual non-stop</li>
		<li>Penghantaran ke Group &amp; Personal</li>
		<li>Drip content auto-nurture</li>
	</ul>
{/snippet}

{#snippet s3()}
	<p>
		AI khas yang menirukan 100% gaya jawapan Top Leader untuk menjawab soalan prospek, menangani bantahan
		(objection), dan menutup jualan pakej tinggi.
	</p>
	<ul>
		<li>Gaya jawapan disesuaikan</li>
		<li>Objection handling 24/7</li>
		<li>Penutupan jualan automatik</li>
	</ul>
{/snippet}

{#snippet s4()}
	<p>
		Kemudahan meng-export dan meng-import fail JSON tetapan untuk dipasang oleh seluruh ahli pasukan dalam
		masa 1 minit sahaja.
	</p>
	<ul>
		<li>Duplikasi 1-klik fail JSON</li>
		<li>Akses dashboard terkawal</li>
		<li>Bantu semakan tetapan team</li>
	</ul>
{/snippet}

{#snippet s5()}
	<p>
		Sistem pengurusan pangkalan data prospek tersusun tanpa perlu bergantung pada lembaran Excel bersepah.
	</p>
	<ul>
		<li>Tracking status prospek</li>
		<li>Analisis prestasi kempen</li>
		<li>Integrasi pangkalan data tersusun</li>
	</ul>
{/snippet}

{#snippet s6()}
	<p>
		Dapatkan akses penuh ke sistem Wajom atau sertai Kelas Setting Smart Campaign &amp; Agent AI Wajom
		(RM30) untuk mula mengautomasikan bisnes anda hari ini.
	</p>
	<a class="b-btn" href="/checkout"> Daftar Kelas RM30 Sekarang → </a>
{/snippet}

<LegalPage
	kind="service"
	lang="ms"
	title="Membedah Ekosistem Wajom"
	{intro}
	{facts}
	sections={[
		{ id: 'modul-utama', title: '4 Modul Utama Ekosistem Wajom', body: s1 },
		{ id: 'outreach-campaign', title: 'Modul 01 Outreach & Campaign Automatik', body: s2, level: 3 },
		{ id: 'customer-service-ai', title: 'Modul 02 Customer Service AI', body: s3, level: 3 },
		{ id: 'duplikasi-pasukan', title: 'Modul 03 Duplikasi Pasukan (Share Owner)', body: s4, level: 3 },
		{ id: 'data-prospek', title: 'Modul 04 Pengurusan Data & Prospect Tracking', body: s5, level: 3 },
		{ id: 'mula', title: 'Bersedia Transformasikan Pasukan Anda?', body: s6, level: 3 }
	]}
/>
