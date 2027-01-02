<script lang="ts">
	import { onMount } from 'svelte';
	import Roll from '$lib/components/brand/Roll.svelte';
	import Clock from '$lib/components/home/Clock.svelte';
	import { motion } from '$lib/components/home/loop.svelte';
	import Board from '$lib/components/pricing/Board.svelte';
	import Quota from '$lib/components/pricing/Quota.svelte';
	import { copy, say } from '$lib/components/course/copy';
	import { ACTIVE_COURSE, TRIAL_URL } from '$lib/data/course';
	import { initializeLocale } from '$lib/i18n.svelte';
	import { trackViewContent } from '$lib/tracking';

	const CHECKOUT_URL = 'https://portal.wajom.co/checkout';
	let isYearly = $state(false);

	// The visitor says how many numbers they use; the smallest plan that fits lights up.
	let need = $state(3);
	let fit = $derived(need === 1 ? 1 : need <= 3 ? 3 : 5);

	// The refund clock: one full day every twelve seconds.
	let hours = $state(10);

	onMount(() => {
		initializeLocale();
		trackViewContent({
			contentCategory: 'pricing',
			contentName: 'Wajom Subscription Pricing',
			contentIds: ['free_trial', '1_wa', '3_wa', '5_wa']
		});
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const timer = setInterval(() => { if (!motion.paused) hours = (hours + 0.1) % 24; }, 50);
		return () => clearInterval(timer);
	});

	const plans = [
		{
			numbers: 1, monthly: '49', yearly: '499', saved: 89, average: '41.58', popular: false,
			who: ['Untuk bisnes solo atau peniaga yang baru bermula.', 'For solo businesses and sellers who are just starting.'],
			lead: ['Termasuk', 'Includes'],
			points: [
				['Semua ciri Wajom', 'Every Wajom feature'],
				['Broadcast personal dan group', 'Personal and group broadcasts'],
				['Chat AI dan auto follow-up', 'Chat AI and auto follow-up'],
				['CRM dan Contact Grabber', 'CRM and Contact Grabber'],
				['Integrasi webhook dan form', 'Webhook and form integrations']
			]
		},
		{
			numbers: 3, monthly: '89', yearly: '899', saved: 169, average: '74.91', popular: true,
			who: ['Untuk leader dan team jualan yang aktif.', 'For leaders and active sales teams.'],
			lead: ['Semua dalam 1 WhatsApp, dan', 'Everything in 1 WhatsApp, and'],
			points: [
				['Hantar mesej tanpa had', 'Unlimited messaging'],
				['Auto reply dan enjin Chat AI', 'Auto reply and the Chat AI engine'],
				['Multi-admin dan kongsi dashboard', 'Multi-admin and shared dashboard'],
				['Sokongan VIP dan backup data', 'VIP support and data backup'],
				['Semua integrasi', 'Every integration']
			]
		},
		{
			numbers: 5, monthly: '149', yearly: '1,499', saved: 289, average: '124.91', popular: false,
			who: ['Untuk HQ, agensi dan operasi besar.', 'For HQs, agencies and large operations.'],
			lead: ['Semua dalam 3 WhatsApp, dan', 'Everything in 3 WhatsApp, and'],
			points: [
				['Skala pemasaran HQ dan agensi', 'HQ and agency marketing scale'],
				['Kempen dan broadcast tanpa had', 'Unlimited campaigns and broadcasts'],
				['WhatsApp API dan penjana OTP', 'WhatsApp API and OTP generator'],
				['Parameter khas dan eksport JSON', 'Custom parameters and JSON export'],
				['Pengurus akaun khusus', 'Dedicated account manager']
			]
		}
	] as const;

	const capabilities = [
		[['Cloud 24/7', 'Cloud 24/7'], ['Berjalan di cloud tanpa perlu membuka komputer atau telefon.', 'Runs in the cloud without keeping a computer or phone on.']],
		[['Beberapa nombor WhatsApp', 'Several WhatsApp numbers'], ['Urus 1 hingga 5 nombor serentak dari satu tempat.', 'Manage 1 to 5 numbers at once from one place.']],
		[['CS dan admin', 'CS and admins'], ['Tambah staf khidmat pelanggan dan admin tanpa had.', 'Add customer service and admin staff without a limit.']],
		[['Mesej tanpa kuota', 'No message quota'], ['Hantar mesej dan promosi tanpa had bulanan.', 'Send messages and promotions without a monthly limit.']],
		[['Broadcast', 'Broadcast'], ['Hantar terus ke chat peribadi dan group WhatsApp.', 'Send straight to personal chats and WhatsApp groups.']],
		[['Auto reply dan Chat AI', 'Auto reply and Chat AI'], ['Balas ikut kata kunci, atau biar Chat AI yang menjawab.', 'Reply by keyword, or let Chat AI answer.']]
	] as const;
</script>

<section class="top under-nav">
	<div class="wrap">
		<div>
			<h1 class="b-h1">{copy('Semua ciri. Pilih jumlah nombor.', 'Every feature. Pick how many numbers.')}</h1>
			<p class="b-lead">{copy('Setiap pelan membuka semua automasi dan AI Wajom. Bezanya cuma berapa WhatsApp yang anda sambung.', 'Every plan unlocks all of Wajom’s automation and AI. The only difference is how many WhatsApp accounts you connect.')}</p>
		</div>
		<fieldset>
			<legend>{copy('Berapa nombor WhatsApp anda guna?', 'How many WhatsApp numbers do you use?')}</legend>
			<div class="pick">
				{#each [1, 2, 3, 4, 5] as n (n)}
					<label class:in={n <= need}><input type="radio" name="need" value={n} bind:group={need} /><span>{n}</span></label>
				{/each}
			</div>
			<p aria-live="polite">{copy(`Pelan ${fit} WhatsApp sesuai untuk anda.`, `The ${fit} WhatsApp plan fits you.`)}</p>
		</fieldset>
	</div>
</section>

<section class="plans" aria-label={copy('Pelan dan harga', 'Plans and pricing')}>
	<div class="wrap">
		<div class="cycle" role="group" aria-label={copy('Tempoh bil', 'Billing period')}>
			<button type="button" aria-pressed={!isYearly} onclick={() => (isYearly = false)}>{copy('Bulanan', 'Monthly')}</button>
			<button type="button" aria-pressed={isYearly} onclick={() => (isYearly = true)}>{copy('Tahunan, jimat 2 bulan', 'Yearly, save 2 months')}</button>
		</div>
		<div class="bars">
			{#each plans as plan (plan.numbers)}
				<article class:fit={fit === plan.numbers} style="--n:{plan.numbers}">
					<div class="numbers" aria-hidden="true">{#each plans[2].points as _, i (i)}{#if i < plan.numbers}<i style="--i:{i}"><b></b><b></b><b></b></i>{/if}{/each}</div>
					<h2>{plan.numbers} WhatsApp{#if plan.popular}<span>{copy('Paling popular', 'Most popular')}</span>{/if}</h2>
					<p class="who">{say(plan.who)}</p>
					<p class="price"><strong>RM<Roll value={isYearly ? plan.yearly : plan.monthly} /></strong> {isYearly ? copy('setahun', 'a year') : copy('sebulan', 'a month')}</p>
					<p class="avg">{isYearly ? copy(`Jimat RM${plan.saved}. Purata RM${plan.average} sebulan`, `Save RM${plan.saved}. About RM${plan.average} a month`) : copy('Bil setiap bulan', 'Billed every month')}</p>
					<a class="b-btn pay" href={CHECKOUT_URL} target="_blank" rel="noopener">{copy(`Langgan ${plan.numbers} WhatsApp`, `Subscribe to ${plan.numbers} WhatsApp`)}</a>
					<h3>{say(plan.lead)}</h3>
					<ul class="b-ticks">{#each plan.points as point (point[0])}<li>{say(point)}</li>{/each}</ul>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="b-sec b-dark">
	<div class="wrap trial">
		<div>
			<h2 class="b-h2">{copy('Belum pasti? Cuba dulu, RM0.', 'Not sure yet? Try it first, RM0.')}</h2>
			<p class="b-lead">{copy('Percuma selama 7 hari, atau sehingga kuota habis.', 'Free for 7 days, or until the quota runs out.')}</p>
			<div class="b-actions"><a class="b-btn white" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Mula percubaan percuma', 'Start the free trial')}</a></div>
		</div>
		<Quota />
	</div>
</section>

{#if ACTIVE_COURSE.registrationOpen}
	<section class="b-sec b-mint">
		<div class="wrap b-split">
			<h2 class="b-h2">{copy(ACTIVE_COURSE.displayNameMs, ACTIVE_COURSE.displayNameEn)}</h2>
			<div>
				<p class="b-lead flush">{copy('Kelas Zoom live untuk setting Smart Campaign dan Agent AI, dengan bonus 1.5 juta token AI. Sekali bayar.', 'A live Zoom class to set up Smart Campaign and Agent AI, with a bonus of 1.5 million AI tokens. One payment.')}</p>
				<div class="b-actions"><a class="b-btn pay" href="/checkout">{copy('Daftar', 'Register')}, RM{ACTIVE_COURSE.price}</a></div>
			</div>
		</div>
	</section>
{/if}

<section class="b-sec b-deep">
	<div class="wrap">
		<h2 class="b-h2 gap">{copy('Semua ini terus hidup, dalam setiap pelan.', 'All of this is switched on, in every plan.')}</h2>
		<Board items={capabilities} />
	</div>
</section>

<section class="refund">
	<div class="wrap">
		<div class="dial"><Clock {hours} face="#0c5f48" hand="#fff" /></div>
		<div>
			<h2 class="b-h2">{copy('Bayaran balik dalam 24 jam.', 'Refunds within 24 hours.')}</h2>
			<p class="b-lead">
				{copy('Wajom ialah perkhidmatan langganan. Anda boleh memohon bayaran balik dalam 24 jam selepas pembayaran, tertakluk terma dan pengecualian dalam polisi kami.', 'Wajom is a subscription service. You may request a refund within 24 hours of payment, subject to the terms and exceptions in our policy.')}
				<a href="/refund-policy">{copy('Baca Refund Policy', 'Read the Refund Policy')}</a>
			</p>
		</div>
	</div>
</section>

<style>
	.top { padding: clamp(48px, 6vw, 84px) 0 clamp(48px, 5vw, 72px); background: #189f77; color: #fff; }
	.top .wrap { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 40px clamp(32px, 6vw, 88px); align-items: end; }
	.top .b-h1 { max-width: 9em; color: inherit; }
	.top .b-lead { max-width: 27em; color: #0a0f0d; font-size: 1.1875rem; font-weight: 600; line-height: 1.45; }
	fieldset { min-width: 0; margin: 0; padding: 0; border: 0; color: #0a0f0d; }
	legend { padding: 0; font-weight: 600; font-size: 1.1875rem; line-height: 1.35; }
	fieldset p { margin: 14px 0 0; font-weight: 600; font-size: 1.1875rem; }
	.pick { display: flex; gap: 10px; margin-top: 16px; }
	.pick label { position: relative; flex: 1; max-width: 76px; cursor: pointer; }
	.pick input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
	.pick span { display: grid; place-items: center; aspect-ratio: 1; border-radius: 36% 36% 36% 0; background: #0c5f48; color: #fff; font: 700 1.625rem/1 var(--serif); transition: background-color 0.25s ease, color 0.25s ease, scale 0.4s cubic-bezier(0.3, 1.6, 0.5, 1); }
	.pick .in span { background: #fff; color: #0c5f48; }
	.pick input:checked + span { scale: 1.1; background: #0a0f0d; color: #fff; }
	.pick input:focus-visible + span { outline: 3px solid #fff; outline-offset: 3px; }

	/* Three plans as the logo's rising bars, standing half on the green band. */
	.plans { position: relative; padding: 0; }
	.plans::before { content: ""; position: absolute; inset: 0 0 auto; height: 300px; background: #189f77; }
	.plans .wrap { position: relative; }
	.cycle { display: inline-flex; padding: 5px; border-radius: var(--r-pill); background: #0c5f48; }
	.cycle button { min-height: 46px; padding: 8px 22px; border: 0; border-radius: var(--r-pill); background: none; color: #fff; font: 600 1.0625rem/1.2 var(--sans); cursor: pointer; }
	.cycle button[aria-pressed='true'] { background: #fff; color: #0c5f48; }
	.bars { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: end; margin-top: 24px; }
	@media (min-width: 961px) { .cycle { position: absolute; z-index: 1; left: var(--gut); top: 0; } .bars { margin-top: 0; } }
	article { display: flex; flex-direction: column; padding: calc(28px + var(--n) * 16px) clamp(24px, 2.6vw, 40px) 48px; border-radius: clamp(56px, 7vw, 104px) 0 0 0; background: #e6f4ef; color: #0a0f0d; transition: background-color 0.35s ease, color 0.35s ease; }
	article.fit { background: #0a0f0d; color: #fff; }
	.numbers { display: flex; gap: 7px; height: 38px; margin: 0 0 22px 22px; }
	.numbers i { display: flex; align-items: center; justify-content: center; gap: 3px; width: 46px; border-radius: 15px 15px 15px 0; background: #189f77; }
	.fit .numbers i { background: #4ec294; }
	.numbers b { width: 5px; height: 5px; border-radius: 50%; background: #fff; }
	.fit .numbers b { background: #0a0f0d; animation: dot 1.1s ease-in-out calc(var(--i) * 0.15s) infinite; }
	.numbers b:nth-child(2) { animation-delay: calc(var(--i) * 0.15s + 0.13s); }
	.numbers b:nth-child(3) { animation-delay: calc(var(--i) * 0.15s + 0.26s); }
	@keyframes dot { 0%, 60%, 100% { translate: none; } 30% { translate: 0 -5px; } }
	article h2 { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; margin: 0; color: inherit; font: 700 clamp(1.375rem, 2vw, 1.75rem)/1.15 var(--serif); letter-spacing: -0.03em; }
	article h2 span { padding: 6px 13px; border-radius: 14px 14px 14px 0; background: #0c5f48; color: #fff; font: 600 1rem/1.2 var(--sans); letter-spacing: 0; }
	.fit h2 span { background: #fff; color: #0c5f48; }
	.who { min-height: 3.2em; margin: 12px 0 0; }
	.price { margin: 26px 0 0; font-weight: 500; }
	.price strong { font: 700 clamp(2.25rem, 3.4vw, 3rem)/1 var(--serif); letter-spacing: -0.03em; }
	.avg { margin: 8px 0 24px; }
	article h3 { margin: 32px 0 8px; color: inherit; font: 600 1.0625rem/1.4 var(--sans); }
	.fit .b-ticks li::before { background: #4ec294; }

	.trial { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(40px, 6vw, 88px); align-items: center; }
	.trial .b-actions { align-items: center; }
	.flush { margin-top: 4px; }
	.gap { max-width: 14em; margin-bottom: clamp(36px, 4.5vw, 60px); }

	.refund { overflow: hidden; background: #4ec294; color: #0a0f0d; }
	.refund .wrap { display: grid; grid-template-columns: minmax(0, 300px) minmax(0, 1fr); gap: clamp(32px, 7vw, 112px); align-items: center; padding-block: clamp(56px, 7vw, 92px); }
	.refund h2, .refund .b-lead { color: inherit; }
	.refund a { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }

	@media (max-width: 960px) {
		.top .wrap, .bars, .trial { grid-template-columns: minmax(0, 1fr); }
		article, article:nth-child(n) { padding-top: 44px; padding-bottom: 40px; }
		.who { min-height: 0; }
	}
	@media (max-width: 620px) {
		.cycle { display: flex; }
		.cycle button { flex: 1 1 auto; padding: 8px 12px; font-size: 1rem; }
		.refund .wrap { grid-template-columns: minmax(0, 1fr); }
		.dial { width: 170px; }
		.trial .b-actions .b-btn { flex: 1; width: auto; }
	}
	@media (prefers-reduced-motion: reduce) { .numbers b { animation: none !important; } .pick span, article { transition: none; } }
</style>
