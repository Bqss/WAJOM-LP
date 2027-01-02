<script lang="ts">
	import { onMount } from 'svelte';
	import Beliefs from '$lib/components/about/Beliefs.svelte';
	import Hello from '$lib/components/about/Hello.svelte';
	import Logo from '$lib/components/about/Logo.svelte';
	import NameCard from '$lib/components/about/NameCard.svelte';
	import Why from '$lib/components/about/Why.svelte';
	import WShape from '$lib/components/brand/WShape.svelte';
	import { copy } from '$lib/components/course/copy';
	import { whatsappLink } from '$lib/data/company';
	import { initializeLocale } from '$lib/i18n.svelte';

	onMount(() => {
		initializeLocale();
	});
</script>

<Hello />

<section class="b-sec">
	<div class="wrap why">
		<h2 class="b-h2">{copy('Kenapa kami buat kerja ini.', 'Why we do this.')}</h2>
		<Why />
	</div>
</section>

<section class="b-sec b-dark">
	<div class="wrap">
		<h2 class="b-h2 logo-title">{copy('Logo kami pun ada ceritanya.', 'Our logo has a story too.')}</h2>
		<Logo />
	</div>
</section>

<section class="b-sec">
	<div class="wrap">
		<h2 class="b-h2 beliefs-title">{copy('Empat perkara yang kami pegang.', 'Four things we hold on to.')}</h2>
		<Beliefs />
	</div>
</section>

<section class="b-sec b-mint card">
	<div class="wrap">
		<div>
			<h2 class="b-h2">{copy('Kad nama kami.', 'Our name card.')}</h2>
			<p class="b-lead">{copy('Wajom dikendalikan oleh perniagaan berdaftar SSM. Semuanya tertulis di sini, supaya anda tahu dengan siapa anda berurusan.', 'Wajom is run by an SSM-registered business. It’s all written here, so you know who you’re dealing with.')}</p>
			<div class="b-actions"><a class="b-btn" href="/contact">{copy('Halaman hubungi kami', 'Go to our contact page')}</a></div>
		</div>
		<NameCard />
	</div>
</section>

<section class="b-green b-close">
	<div class="wrap">
		<h2 class="b-h2">{copy('Itu kami. Anda pula?', 'That’s us. What about you?')}</h2>
		<p class="b-lead">{copy('Tegur kami dan ceritakan sikit tentang team anda.', 'Say hello and tell us a little about your team.')}</p>
		<div class="b-actions">
			<a class="b-btn white" href={whatsappLink(copy('Hai Wajom, saya nak berkenalan.', 'Hi Wajom, I’d like to get to know you.'))} target="_blank" rel="noopener">{copy('WhatsApp kami', 'WhatsApp us')}</a>
			<a class="b-btn ghost" href="/course">{copy('Lihat kelas', 'See the class')}</a>
		</div>
	</div>
	<WShape />
</section>

<style>
	.why { position: relative; }
	.why h2 { position: absolute; max-width: 9em; }
	.logo-title { margin-bottom: clamp(12px, 2vw, 24px); }
	.beliefs-title { margin-bottom: clamp(32px, 4vw, 52px); }

	.card { overflow: hidden; }
	.card .wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: clamp(40px, 6vw, 96px); align-items: center; }

	@media (max-width: 860px) {
		.card .wrap { grid-template-columns: minmax(0, 1fr); }
		.why h2 { position: static; max-width: none; margin-bottom: 32px; }
	}
</style>
