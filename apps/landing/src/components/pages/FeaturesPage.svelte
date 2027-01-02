<script lang="ts">
	import { onMount } from 'svelte';
	import WShape from '$lib/components/brand/WShape.svelte';
	import { copy } from '$lib/components/course/copy';
	import Climb from '$lib/components/features/Climb.svelte';
	import Collect from '$lib/components/features/Collect.svelte';
	import Copies from '$lib/components/features/Copies.svelte';
	import Manners from '$lib/components/features/Manners.svelte';
	import Month from '$lib/components/features/Month.svelte';
	import Shelf from '$lib/components/features/Shelf.svelte';
	import Sort from '$lib/components/features/Sort.svelte';
	import VideoModal from '$lib/components/VideoModal.svelte';
	import { TRIAL_URL } from '$lib/data/course';
	import { FEATURES } from '$lib/data/features';
	import { initializeLocale } from '$lib/i18n.svelte';

	onMount(() => {
		initializeLocale();
	});

	let isVideoModalOpen = $state(false);
</script>

<section class="hero under-nav">
	<div class="wrap">
		<div class="words">
			<h1 class="b-h1">{copy('Ikut satu prospek, dari “Hi” sampai bayar.', 'Follow one prospect, from “Hi” to paid.')}</h1>
			<p class="b-lead">{copy('Setiap ciri Wajom ada gilirannya. Ini yang bekerja pada setiap langkah.', 'Every Wajom feature has its moment. This is what works at each step.')}</p>
			<div class="b-actions">
				<a class="b-btn white" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
				<button class="b-btn ghost" type="button" onclick={() => (isVideoModalOpen = true)}>{copy('Tonton demo', 'Watch the demo')}</button>
			</div>
		</div>
		<Climb />
	</div>
</section>

<section class="b-sec" id="masuk">
	<div class="wrap">
		<div class="pair">
			<div>
				<h2 class="b-h2">{copy('Dia masuk dari mana pun, nombornya disimpan.', 'Wherever they come from, the number is saved.')}</h2>
				<p class="b-lead">{copy('Borang, Excel, group atau chat terus. Semuanya berakhir dalam satu list yang kemas, tanpa anda menaip apa-apa.', 'A form, Excel, a group or a direct chat. It all ends up in one tidy list, without you typing a thing.')}</p>
			</div>
			<Collect />
		</div>
		<Shelf items={FEATURES.collect} />
	</div>
</section>

<section class="b-sec b-mint" id="dijawab">
	<div class="wrap">
		<div class="intro">
			<h2 class="b-h2">{copy('Soalan berulang dijawab. Yang penting sampai kepada anda.', 'Repeat questions get answered. The important ones reach you.')}</h2>
			<p class="b-lead">{copy('Agent AI melayan yang selalu ditanya, dan menyerahkan perbualan bila ia perlukan manusia.', 'Agent AI handles what everyone asks, and hands over the chat when it needs a human.')}</p>
		</div>
		<Sort />
		<Shelf items={FEATURES.answer} />
	</div>
</section>

<section class="b-sec dark" id="disusul">
	<div class="wrap">
		<div class="intro">
			<h2 class="b-h2">{copy('“Nanti saya fikir” pun ada jadualnya.', 'Even “let me think” has a schedule.')}</h2>
			<p class="b-lead">{copy('Susun mesejnya sekali. Tekan satu hari untuk lihat apa yang dihantar.', 'Arrange the messages once. Press a day to see what goes out.')}</p>
		</div>
		<Month />
		<Shelf items={FEATURES.follow} />
	</div>
</section>

<section class="b-sec" id="team">
	<div class="wrap">
		<div class="copyset">
			<div>
				<h2 class="b-h2">{copy('Sudah menjadi? Salin kepada seluruh team.', 'It works? Copy it to the whole team.')}</h2>
				<p class="b-lead">{copy('Kempen, skrip dan setting anda jadi satu fail. Ahli baru import, dan hari pertamanya terus ikut cara anda.', 'Your campaigns, scripts and settings become one file. A new member imports it and works your way from day one.')}</p>
			</div>
			<Copies />
		</div>
		<Shelf items={FEATURES.team} />
	</div>
</section>

<section class="b-sec b-mint" id="adab">
	<div class="wrap">
		<div class="intro">
			<h2 class="b-h2">{copy('Automasi pun kena ada adab.', 'Automation needs manners too.')}</h2>
			<p class="b-lead">{copy('Setiap mesej keluar atas nama anda, jadi nombor dan nama baik anda dijaga.', 'Every message goes out in your name, so your number and your reputation are looked after.')}</p>
		</div>
		<Manners />
		<Shelf items={FEATURES.guard} />
	</div>
</section>

<section class="b-green b-close">
	<div class="wrap">
		<h2 class="b-h2">{copy('Semua ciri ada dalam setiap pelan.', 'Every feature comes with every plan.')}</h2>
		<p class="b-lead">{copy('Yang berbeza hanya jumlah nombor WhatsApp.', 'The only difference is how many WhatsApp numbers you connect.')}</p>
		<div class="b-actions">
			<a class="b-btn white" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
			<a class="b-btn ghost" href="/pricing">{copy('Lihat harga', 'See pricing')}</a>
		</div>
	</div>
	<WShape />
</section>

<VideoModal bind:isOpen={isVideoModalOpen} />

<style>
	.hero { overflow: hidden; padding: 0; background: #189f77; color: #fff; }
	.hero :focus-visible { outline-color: #0a0f0d; }
	.hero .wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(20px, 3vw, 48px); align-items: end; min-height: min(calc(100svh - var(--nav-h)), 860px); }
	.words { position: relative; z-index: 1; align-self: center; padding: 32px 0 clamp(40px, 6vw, 84px); }
	/* Wider than its column: the first steps are low, so the line has room to run. */
	.hero .b-h1 { width: max-content; max-width: min(12em, 52vw); color: inherit; }
	.hero .b-lead { max-width: 24em; color: #0a0f0d; font-size: 1.1875rem; font-weight: 600; line-height: 1.45; }
	.hero .b-btn.ghost { color: #0a0f0d; box-shadow: inset 0 0 0 2px #0a0f0d; }
	.hero .b-btn.ghost:hover { background: #0a0f0d; color: #fff; }

	.intro { max-width: 760px; margin-bottom: clamp(36px, 4.5vw, 60px); }
	.pair { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(28px, 5vw, 72px); align-items: center; }
	:global([data-theme='dark']) .b-sec:not(.dark) { --tile: #4ec294; --mark: #0a0f0d; }

	.dark { background: #0a0f0d; color: #fff; --tile: #4ec294; --mark: #0a0f0d; }
	.dark h2 { color: inherit; }
	.dark .b-lead { color: #d5e2dc; }

	.copyset { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(20px, 3vw, 48px); align-items: end; overflow: hidden; border-radius: clamp(56px, 8vw, 120px) 0 0 0; background: #0c5f48; color: #fff; }
	.copyset > div:first-child { align-self: center; padding: clamp(44px, 5vw, 76px) 0 clamp(32px, 5vw, 76px) clamp(32px, 5vw, 76px); }
	.copyset h2, .copyset .b-lead { color: #fff; }


	@media (max-width: 960px) {
		.hero .wrap, .pair, .copyset { grid-template-columns: minmax(0, 1fr); }
		.hero .wrap { min-height: 0; }
		.hero .b-h1 { width: auto; max-width: 12em; }
		.words { padding: 32px 0 8px; }
		.copyset > div:first-child { padding: 48px 28px 0 36px; }
	}
	@media (max-width: 560px) { .hero .b-actions .b-btn { flex: 1; width: auto; padding-inline: 16px; } }
</style>
