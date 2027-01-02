<script lang="ts">
	import { onMount } from 'svelte';
	import VideoModal from '$lib/components/VideoModal.svelte';
	import Connects from '$lib/components/home/Connects.svelte';
	import DemoAgent from '$lib/components/home/DemoAgent.svelte';
	import DemoCampaign from '$lib/components/home/DemoCampaign.svelte';
	import DemoFollowUp from '$lib/components/home/DemoFollowUp.svelte';
	import DemoMcp from '$lib/components/home/DemoMcp.svelte';
	import NightShift from '$lib/components/home/NightShift.svelte';
	import Personas from '$lib/components/home/Personas.svelte';
	import Start from '$lib/components/home/Start.svelte';
	import TimeBack from '$lib/components/home/TimeBack.svelte';
	import Towers from '$lib/components/home/Towers.svelte';
	import Voices from '$lib/components/home/Voices.svelte';
	import WajomSwitch from '$lib/components/home/WajomSwitch.svelte';
	import { bar } from '$lib/components/brand/bar';
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { initializeLocale, locale, t } from '$lib/i18n.svelte';
	import * as landingMs from '$lib/data/landing.ms';
	import * as landingEn from '$lib/data/landing.en';
	import { ACTIVE_COURSE, TRIAL_URL } from '$lib/data/course';

	let isVideoModalOpen = $state(false);
	let content = $derived(locale.current === 'en' ? landingEn : landingMs);

	onMount(() => {
		initializeLocale();
	});

	const fresh: { id: string; name: Pair; title: Pair; body: Pair; points: Pair[]; href: string; Demo: typeof DemoMcp }[] = [
		{
			id: 'mcp', name: ['MCP', 'MCP'], Demo: DemoMcp, href: '/course',
			title: ['Cakap dengan AI anda. Wajom yang buat.', 'Talk to your AI. Wajom does it.'],
			body: ['MCP menyambungkan Claude, ChatGPT dan aplikasi AI lain terus ke akaun Wajom anda. Cakap sahaja, dan kempen siap sebagai draf.', 'MCP connects Claude, ChatGPT and other AI apps straight to your Wajom account. Just speak, and the campaign is ready as a draft.'],
			points: [['Tiada copy-paste', 'No copy-paste'], ['Anda semak sebelum ia aktif', 'You review before it goes live']]
		},
		{
			id: 'agent', name: ['Agent AI', 'Agent AI'], Demo: DemoAgent, href: '/tutorials/gambaran-keseluruhan-agent-ai',
			title: ['Bukan sekadar balas. Agent AI bertindak.', 'More than replies. Agent AI takes action.'],
			body: ['Ia ingat pelanggan, semak data anda, dan tahu bila perlu panggil manusia.', 'It remembers customers, checks your data, and knows when to call in a human.'],
			points: [['Sambung Google Sheets dan API', 'Connects to Google Sheets and APIs'], ['Setiap jawapan boleh disemak di Trace', 'Every answer can be checked in Trace']]
		},
		{
			id: 'smart-campaign', name: ['Smart Campaign', 'Smart Campaign'], Demo: DemoCampaign, href: '/tutorials/cara-setting-smart-campaign',
			title: ['Satu kempen. Setiap prospek ikut jadual sendiri.', 'One campaign. Every prospect on their own schedule.'],
			body: ['Susun langkah dan waktunya sekali. Prospek baru yang masuk senarai terus didaftarkan.', 'Set the steps and timing once. New prospects on the list are enrolled automatically.'],
			points: [['Hantar ikut jeda, jam atau tarikh', 'Send by delay, time or date'], ['Nampak mesej mana sampai dan dibaca', 'See which messages arrived and were read']]
		},
		{
			id: 'auto-follow-up', name: ['Auto follow-up', 'Auto follow-up'], Demo: DemoFollowUp, href: '/tutorials/cara-mengatur-pesan-susulan-agent-ai',
			title: ['Prospek senyap? Dia ditegur semula.', 'Prospect gone quiet? They hear from you again.'],
			body: ['Agent AI menulis mesej susulan ikut perbualan terakhir, bukan ayat yang sama untuk semua orang.', 'Agent AI writes the follow-up from the last conversation, not the same line for everyone.'],
			points: [['Berhenti sendiri bila prospek balas', 'Stops once the prospect replies'], ['Hantar pada waktu yang sopan sahaja', 'Sends only at polite hours']]
		}
	];
</script>

{#if ACTIVE_COURSE.registrationOpen}
	<a href="/checkout" class="announce">
		{copy(ACTIVE_COURSE.displayNameMs, ACTIVE_COURSE.displayNameEn)}, {copy(ACTIVE_COURSE.sessionDateShort, ACTIVE_COURSE.sessionDateShortEn)}.
		<span>{copy('Daftar', 'Register')}, RM{ACTIVE_COURSE.price}</span>
	</a>
{/if}

<NightShift>
	<h1 class="b-h1">{t('home.heroTitle')} {t('home.heroTitleAccent')}</h1>
	<p class="b-lead">{copy('Automasi WhatsApp untuk top leader. Setiap prospek disapa ikut jadual, 24 jam sehari.', 'WhatsApp automation for top leaders. Every prospect hears from you on schedule, 24 hours a day.')}</p>
	<div class="b-actions">
		<a class="b-btn white" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
		<button class="b-btn ghost" type="button" onclick={() => (isVideoModalOpen = true)}>{t('home.watchDemo')}</button>
	</div>
</NightShift>

<WajomSwitch shifts={content.shifts} />

<section class="b-sec fresh" id="cara-kerja">
	<div class="wrap">
		<h2 class="b-h2">{copy('Yang baru dalam Wajom.', 'New in Wajom.')}</h2>
		{#each fresh as f, i (f.id)}
			<article class={f.id} id={f.id} style="--i:{i}">
				<div class="say">
					<p class="name">{say(f.name)}</p>
					<h3>{say(f.title)}</h3>
					<p>{say(f.body)}</p>
					<ul class="b-ticks">{#each f.points as point (point[0])}<li>{say(point)}</li>{/each}</ul>
					<a href={f.href}>{copy('Lihat cara ia berfungsi', 'See how it works')}</a>
				</div>
				<f.Demo />
			</article>
		{/each}
	</div>
</section>

<Connects />

<TimeBack />

<Personas personas={content.personas} />

<Start />

<Voices metrics={content.metrics} />

<section class="class b-dark" id="masterclass">
	<div class="wrap">
		<div class="class-copy">
			{#if ACTIVE_COURSE.registrationOpen}
				<h2 class="b-h2">{copy(ACTIVE_COURSE.displayNameMs, ACTIVE_COURSE.displayNameEn)}</h2>
				<p class="b-lead">{copy(ACTIVE_COURSE.sessionInfoMs, ACTIVE_COURSE.sessionInfoEn)}. {t('home.masterclassSub')}</p>
				<ul class="b-ticks">{#each content.inclusions as item (item.title)}<li><strong>{item.title}.</strong> {item.body}</li>{/each}</ul>
				<div class="b-actions"><a class="b-btn pay" href="/checkout">{copy('Daftar', 'Register')}, RM{ACTIVE_COURSE.price}</a></div>
			{:else}
				<h2 class="b-h2">{copy('Belajar setting Wajom dengan Hamizah Hamdan.', 'Learn to set up Wajom with Hamizah Hamdan.')}</h2>
				<p class="b-lead">
					{copy(`Kelas RM${ACTIVE_COURSE.price} bersama pengasas Wajom, rakaman video disertakan. Bercakap melalui voice note, dan AI menyediakan kempen untuk anda semak.`, `An RM${ACTIVE_COURSE.price} class with the founder of Wajom, video recording included. Speak in a voice note, and AI prepares the campaign for you to review.`)}
				</p>
				<div class="b-actions"><a class="b-btn white" href="/course">{copy('Lihat kelas', 'See the class')}</a></div>
			{/if}
		</div>
		<div class="portrait">
			<svg viewBox="0 0 560 560" aria-hidden="true"><path d={bar(560, 20, 560, 420)} fill="#189f77" /></svg>
			<picture style="display: contents">
				<source type="image/avif" srcset="/brand/hamizah-hamdan-1-258.avif" />
				<source type="image/webp" srcset="/brand/hamizah-hamdan-1-258.webp" />
				<img src="/brand/hamizah-hamdan-1.png" alt={copy('Hamizah Hamdan, pengasas Wajom, sedang mengajar dengan mikrofon', 'Hamizah Hamdan, founder of Wajom, teaching with a microphone')} width="258" height="478" loading="lazy" decoding="async" />
			</picture>
		</div>
	</div>
</section>

<section class="b-sec faq" id="faq">
	<div class="wrap b-split">
		<h2 class="b-h2">{t('home.faqTitle')}</h2>
		<div class="b-faq">
			{#each content.faqs as item (item.q)}<details><summary>{item.q}</summary><p>{item.a}</p></details>{/each}
		</div>
	</div>
</section>

<section class="b-green dawn" id="final-cta">
	<div class="wrap">
		<div class="dawn-copy">
		<h2 class="b-h2">{copy('Setting sekali hari ini. Esok ia dah berjalan.', 'Set it up once today. Tomorrow it is already running.')}</h2>
		<p class="b-lead">{copy('Cuba dengan 100 mesej dan 10,000 token AI, tanpa bayaran.', 'Try it with 100 messages and 10,000 AI tokens, at no cost.')}</p>
		<div class="b-actions">
			<a class="b-btn white" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
			<a class="b-btn ghost" href="/pricing">{copy('Lihat harga', 'See pricing')}</a>
		</div>
		</div>
		<div class="dawn-city"><svg viewBox="0 0 760 660" aria-hidden="true"><circle cx="330" cy="190" r="74" fill="#fff" /></svg><Towers /></div>
	</div>
</section>

<VideoModal bind:isOpen={isVideoModalOpen} />

<style>
	.announce { display: block; padding: 12px var(--gut); background: var(--obsidian); color: #fff; text-align: center; font-weight: 500; line-height: 1.4; }
	.announce span { margin-left: 8px; color: var(--gold); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }

	/* The new features, one tall block each. They stack like cards as the page scrolls. */
	.fresh { padding-bottom: clamp(64px, 7vw, 96px); }
	.fresh h2 { margin-bottom: clamp(28px, 3.5vw, 44px); }
	article { position: sticky; top: calc(var(--nav-h) + 20px + var(--i) * 12px); display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(32px, 5vw, 80px); align-items: center; min-height: min(620px, calc(100svh - var(--nav-h) - 76px)); margin-bottom: 24px; padding: clamp(28px, 4vw, 60px); border-radius: clamp(44px, 7vw, 96px) 0 0 0; background: #0a0f0d; color: #fff; scroll-margin-top: calc(var(--nav-h) + 20px); }
	.agent { background: #0c5f48; }
	.smart-campaign { background: #4ec294; color: #0a0f0d; }
	.auto-follow-up { background: #e6f4ef; color: #0a0f0d; }
	article h3 { margin: 0; color: inherit; font: 700 clamp(1.625rem, 2.6vw, 2.25rem)/1.1 var(--serif); letter-spacing: -0.03em; }
	.say > p { margin: 16px 0 0; max-width: 30em; line-height: 1.55; }
	.say .name { display: inline-block; margin: 0 0 20px; padding: 7px 16px; border-radius: 16px 16px 16px 0; background: #fff; color: #0a0f0d; font-weight: 600; line-height: 1.3; }
	.auto-follow-up .name { background: #0c5f48; color: #fff; }
	.say .b-ticks { margin: 18px 0 24px; }
	.smart-campaign .b-ticks li::before { background: #0c5f48; }
	.mcp .b-ticks li::before, .agent .b-ticks li::before { background: #4ec294; }
	.say a { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }

	.class { padding: 0; }
	.class .wrap { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(24px, 5vw, 80px); align-items: end; padding-top: clamp(56px, 6vw, 80px); }
	.class-copy { align-self: center; padding-bottom: clamp(56px, 6vw, 80px); }
	.class .b-ticks { margin-top: 28px; }
	.portrait { position: relative; aspect-ratio: 1; }
	.portrait svg { position: absolute; inset: 0; width: 100%; height: 100%; }
	.portrait img { position: absolute; right: 11%; bottom: 0; height: 96%; width: auto; }
	/* The cut-out is cropped square on its right edge; the bar's lean hides it. */
	.portrait img { clip-path: polygon(0 0, 100% 0, 100% 42%, 83% 100%, 0 100%); }

	/* The page ends where the hero's night ends: morning, every window lit. */
	.dawn { padding: 0; }
	.dawn .wrap { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 6fr); gap: clamp(24px, 4vw, 64px); align-items: end; }
	.dawn-copy { align-self: center; padding: 80px 0; }
	.dawn-copy h2 { max-width: 12em; }
	.dawn-city { position: relative; padding-top: 24px; }
	.dawn-city > svg { position: absolute; inset: auto 0 0; width: 100%; overflow: visible; }
	.dawn-city :global(.towers) { position: relative; }

	@media (max-width: 980px) {
		article { position: relative; top: 0; grid-template-columns: minmax(0, 1fr); min-height: 0; }
	}
	@media (max-width: 760px) {
		.class .wrap, .dawn .wrap { grid-template-columns: minmax(0, 1fr); }
		.class-copy { padding-bottom: 0; }
		.dawn-copy { padding: 72px 0 24px; }
	}
</style>
