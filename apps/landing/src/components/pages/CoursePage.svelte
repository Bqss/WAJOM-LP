<script lang="ts">
	import { onMount } from 'svelte';
	import Burden from '$lib/components/course/Burden.svelte';
	import Checklist from '$lib/components/course/Checklist.svelte';
	import OldNew from '$lib/components/course/OldNew.svelte';
	import { bar } from '$lib/components/brand/bar';
	import { Loop } from '$lib/components/home/loop.svelte';
	import Gallery from '$lib/components/course/Gallery.svelte';
	import HeroFlow from '$lib/components/course/HeroFlow.svelte';
	import WShape from '$lib/components/brand/WShape.svelte';
	import { copy, say } from '$lib/components/course/copy';
	import { ACTIVE_COURSE, COURSE_FAQ_PAIRS } from '$lib/data/course';
	import { whatsappLink } from '$lib/data/company';
	import { initializeLocale } from '$lib/i18n.svelte';

	// The six pains from the class poster, each told from the owner's side.
	const pains = [
		[['Tak sempat reply WhatsApp', 'No time to reply on WhatsApp'], ['Prospek tanya pukul 11 malam. Bila anda balas esok pagi, dia dah beli di tempat lain.', 'A prospect asks at 11 pm. By the time you reply next morning, they have bought elsewhere.']],
		[['Terlupa follow-up prospek', 'Forgetting to follow up'], ['Minggu lepas dia kata “nanti saya fikir dulu”. Sekarang anda tak ingat siapa, dan dia pun dah lupa anda.', 'Last week they said “let me think about it”. Now you cannot remember who, and they have forgotten you too.']],
		[['Buntu buat copywriting', 'Stuck writing copy'], ['Lama renung skrin kosong, akhirnya hantar “Hai, ada promo!” yang sama macam bulan lepas.', 'You stare at a blank screen, then send the same “Hi, promo on!” as last month.']],
		[['Penat post iklan satu-satu', 'Tired of posting promos one by one'], ['Promosi yang sama, copy-paste ke setiap group, satu per satu. Satu group tertinggal pun anda tak perasan.', 'The same promo, pasted into every group, one at a time. Miss one and you never notice.']],
		[['Tak pandai setting automation', 'Not good at setting up automation'], ['Anda tahu automation boleh bantu. Tapi menu, butang dan jadualnya buat kepala pening.', 'You know automation could help. But the menus, buttons and schedules make your head spin.']],
		[['Tak larat tengok tutorial', 'No energy left for tutorials'], ['Buka video tutorial, belum habis separuh, customer dah call. Esok kena mula semula.', 'You open a tutorial, and before halfway a customer calls. Tomorrow you start over.']]
	] as const;

	const steps = [
		[['Anda cakap', 'You speak'], ['Hantar voice note dalam Claude, ChatGPT atau aplikasi AI lain, guna bahasa harian. Macam anda beri arahan kepada staf.', 'Send a voice note in Claude, ChatGPT or another AI app, in everyday language. Just like briefing a staff member.']],
		[['AI faham dan tulis', 'AI understands and writes'], ['AI susun copywriting, urutan mesej dan jadual yang anda minta.', 'AI drafts the copy, the message sequence and the schedule you asked for.']],
		[['MCP buat setting dalam Wajom', 'MCP does the setup in Wajom'], ['Melalui MCP, AI terus masukkan semuanya ke akaun Wajom anda sebagai draf. Tiada copy-paste.', 'Through MCP, the AI puts everything straight into your Wajom account as a draft. No copy-paste.']],
		[['Anda semak, tekan Aktif', 'You review, press Active'], ['Keputusan tetap di tangan anda. Tiada apa dihantar sebelum anda aktifkan.', 'The decision stays with you. Nothing is sent until you activate it.']]
	] as const;

	const examples = [
		[['“Prospek yang senyap, follow-up 5 hari, hantar pukul 9 pagi.”', '“Quiet prospects, follow up for 5 days, send at 9 am.”'], ['Smart Campaign 5 langkah, siap dengan copywriting', 'A 5-step Smart Campaign, copy included'], ['Terlupa follow-up', 'Forgetting to follow up']],
		[['“Tulis promosi hujung tahun, jadualkan ke group pelanggan esok 8 malam.”', '“Write a year-end promo, schedule it to my customer groups tomorrow at 8 pm.”'], ['Promosi ditulis dan dijadualkan ke setiap group', 'The promo written and scheduled to every group'], ['Buntu copywriting, penat post satu-satu', 'Stuck on copy, posting one by one']],
		[['“Harga pakej baru RM1,200. Ajar Agent AI jawab soalan harga.”', '“The new package is RM1,200. Teach Agent AI to answer price questions.”'], ['Jawapan Agent AI dikemas kini, sedia balas prospek 24 jam', 'Agent AI answers updated, ready for prospects around the clock'], ['Tak sempat reply WhatsApp', 'No time to reply']]
	] as const;

	const wave = [30, 60, 90, 45, 75, 100, 55, 35, 80, 60, 40, 70];
	const talk = new Loop([700, 2200, 2200, 2200, 2600], 4);
	const track = new Loop([1900, 1900, 1900, 3000], 3);

	const modules = [
		[['Apa itu MCP, dalam bahasa mudah', 'What MCP is, in plain words'], ['Kenapa AI yang dulu cuma beri cadangan, kini boleh buat kerja terus dalam Wajom.', 'Why AI that used to only give suggestions can now do the work in Wajom itself.']],
		[['Sambung AI anda ke Wajom', 'Connect your AI to Wajom'], ['Claude, ChatGPT atau aplikasi lain. Setting sekali, lepas tu anda cuma bercakap.', 'Claude, ChatGPT or another app. Set it up once, then you just talk.']],
		[['Voice note jadi follow-up', 'Voice notes become follow-ups'], ['Prospek yang senyap disapa ikut jadual, tanpa anda perlu ingat siapa.', 'Quiet prospects get messages on schedule, without you remembering who.']],
		[['Voice note jadi copywriting', 'Voice notes become copy'], ['Promosi dan mesej group ditulis dan dijadualkan untuk anda.', 'Promos and group messages written and scheduled for you.']],
		[['Voice note latih Agent AI', 'Voice notes train Agent AI'], ['Kemas kini jawapan Agent AI supaya prospek dijawab walaupun anda sibuk.', 'Update Agent AI answers so prospects get replies even when you are busy.']],
		[['Semak sebelum aktif', 'Review before activating'], ['AI buat draf, anda yang putuskan. Cara semak supaya hati tenang.', 'AI drafts, you decide. How to review so you feel at ease.']]
	] as const;

	const suitableFor = [
		['Anda pemilik perniagaan yang masih buat semua benda sendiri: jual, balas chat, follow-up, post promosi', 'You own a business and still do it all yourself: selling, replying, following up, posting promos'],
		['Anda dah dengar pasal AI, tapi belum nampak macam mana ia boleh buat kerja sebenar untuk anda', 'You have heard about AI but cannot yet see how it can do real work for you'],
		['Anda rasa diri “tak teknikal” dan dah serik dengan tutorial yang panjang', 'You feel “not technical” and are done with long tutorials'],
		['Anda guna (atau nak guna) Wajom, dan nak setting tanpa pening menu', 'You use (or want to use) Wajom and want to set it up without fighting menus']
	] as const;

	const sessionInfo = $derived(copy(ACTIVE_COURSE.sessionInfoMs, ACTIVE_COURSE.sessionInfoEn));
	const askHref = $derived(
		whatsappLink(
			copy(
				'Hai Wajom, saya nak tanya tarikh kelas seterusnya dan cara untuk mendaftar.',
				'Hi Wajom, I would like to ask about the next class date and how to register.'
			)
		)
	);
	const joinLabel = $derived(
		ACTIVE_COURSE.registrationOpen
			? copy(`Daftar kelas, RM${ACTIVE_COURSE.price}`, `Register for the class, RM${ACTIVE_COURSE.price}`)
			: copy('Tanya kelas seterusnya', 'Ask about the next class')
	);

	// Countdown to the session; null until mounted so the server never renders a stale clock.
	const start = new Date(ACTIVE_COURSE.sessionDateTime).getTime();
	let now = $state<number | null>(null);
	const units = $derived.by(() => {
		const s = Math.max(0, Math.floor((start - (now ?? start)) / 1000));
		return [
			[Math.floor(s / 86400), copy('hari', 'days')],
			[Math.floor(s / 3600) % 24, copy('jam', 'hrs')],
			[Math.floor(s / 60) % 60, copy('minit', 'min')],
			[s % 60, copy('saat', 'sec')]
		] as const;
	});

	// The phone bar steps aside while another join button is already on screen.
	let heroCta: HTMLElement;
	let page: HTMLElement;
	let barHidden = $state(false);

	onMount(() => {
		initializeLocale();
		now = Date.now();
		const timer = setInterval(() => (now = Date.now()), 1000);
		if (!('IntersectionObserver' in window)) return () => clearInterval(timer);
		const seen = new Set<Element>();
		const io = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) seen.add(entry.target);
				else seen.delete(entry.target);
			}
			barHidden = seen.size > 0;
		});
		io.observe(heroCta);
		for (const el of page.querySelectorAll('#daftar .ticket, .b-close .b-btn')) io.observe(el);
		return () => {
			clearInterval(timer);
			io.disconnect();
		};
	});

</script>


{#snippet cta(kind: string)}
	{#if ACTIVE_COURSE.registrationOpen}
		<a href="/checkout" class="b-btn {kind}">{joinLabel}</a>
	{:else}
		<a href={askHref} target="_blank" rel="noopener" class="b-btn {kind}">{joinLabel}</a>
	{/if}
{/snippet}

<div bind:this={page}>
	<section class="opening b-dark under-nav" id="course-content" aria-labelledby="course-title">
		<div class="wrap">
			<div class="opening-copy">
				<h1 class="b-h1" id="course-title">{copy('Voice note je, AI buat kerja.', 'Just a voice note. AI does the work.')}</h1>
				<p class="b-lead">{copy('Cakap macam anda brief staf. AI tulis copywriting, setting follow-up dan ajar Agent AI dalam Wajom. Anda semak, kemudian tekan Aktif.', 'Talk like you are briefing staff. AI writes the copy, sets up follow-ups and teaches Agent AI in Wajom. You review, then press Active.')}</p>
				<div class="b-actions" bind:this={heroCta}>{@render cta('white')}</div>
				<p class="when">
					{#if ACTIVE_COURSE.registrationOpen}
						{copy(`Kelas RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan,`, `RM${ACTIVE_COURSE.price} class with Hamizah Hamdan,`)} <time datetime={ACTIVE_COURSE.sessionDateTime}>{sessionInfo}</time>. {copy('Rakaman video disertakan.', 'The video recording is included.')}
					{:else}
						{copy(`Kelas RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan. Rakaman video disertakan. Tarikh kelas seterusnya belum diumumkan; tanya di WhatsApp.`, `RM${ACTIVE_COURSE.price} class with Hamizah Hamdan. The video recording is included. The next class date has not been announced yet; ask on WhatsApp.`)}
					{/if}
				</p>
			</div>
			<HeroFlow />
		</div>
	</section>

	<section class="b-sec" aria-labelledby="pain-title">
		<div class="wrap">
			<div class="b-head">
				<h2 class="b-h2" id="pain-title">{copy('Semuanya atas bahu anda. Seorang diri.', 'It all sits on your shoulders. Alone.')}</h2>
				<p class="b-lead">{copy('Setiap satu nampak kecil. Tapi bila semua jatuh pada anda, yang tertinggal ialah prospek, duit dan masa dengan keluarga.', 'Each one looks small. But when it all falls on you, what slips is prospects, money and time with family.')}</p>
			</div>
			<Burden {pains} />
		</div>
	</section>

	<section class="b-sec b-mint" id="mcp" aria-labelledby="mcp-title">
		<div class="wrap">
			<div class="b-head">
				<h2 class="b-h2" id="mcp-title">{copy('AI tak lagi beri idea sahaja. Ia buat kerja.', 'AI no longer just gives ideas. It does the work.')}</h2>
				<p class="b-lead">{copy('Dulu AI beri cadangan, dan anda yang copy-paste, cari menu, set jadual. MCP ialah jambatan yang membenarkan Claude, ChatGPT dan aplikasi AI lain bekerja terus dalam akaun Wajom anda. Anda bercakap, ia yang klik.', 'AI used to give suggestions, and you still had to copy-paste, hunt for menus and set schedules. MCP is the bridge that lets Claude, ChatGPT and other AI apps work directly in your Wajom account. You talk, the AI does the clicking.')}</p>
			</div>
			<OldNew />
			<ol class="steps" use:track.watch>
				{#each steps as [title, text], i (title[0])}<li class:on={track.step >= i} class:now={track.step === i}><span aria-hidden="true">{i + 1}</span><h3 class="b-h3">{say(title)}</h3><p>{say(text)}</p></li>{/each}
			</ol>
		</div>
	</section>

	<section class="b-sec examples" aria-labelledby="examples-title">
		<div class="wrap b-split">
			<div class="stick">
				<h2 class="b-h2" id="examples-title">{copy('Anda cakap satu ayat. Kerja seminggu siap.', 'You say one sentence. A week of work is done.')}</h2>
				<p class="note">{copy('Contoh sahaja. Harga dan kandungan ditentukan oleh perniagaan anda.', 'Examples only. Prices and content come from your own business.')}</p>
			</div>
			<div class="chat" use:talk.watch>
				{#each examples as [said, result], i (said[0])}
					<div class="said" class:on={talk.step > i} class:live={talk.step === i + 1}>
						<div class="wave" aria-hidden="true">{#each wave as h, n (n)}<i style="height:{h}%; --i:{n}"></i>{/each}</div>
						<p>{say(said)}</p>
					</div>
					<p class="done" class:on={talk.step > i}>{say(result)}</p>
				{/each}
			</div>
		</div>
	</section>

	<section class="b-sec b-deep" id="syllabus" aria-labelledby="learn-title">
		<div class="wrap">
			<div class="b-head"><h2 class="b-h2" id="learn-title">{copy('Balik dengan cara kerja baru, bukan tutorial baru.', 'Leave with a new way to work, not another tutorial.')}</h2></div>
			<ol class="modules">
				{#each modules as [title, text], i (title[0])}<li style="--i:{i}"><b aria-hidden="true">{i + 1}</b><h3>{say(title)}</h3><p>{say(text)}</p></li>{/each}
			</ol>
		</div>
	</section>

	<section class="b-sec fit">
		<div class="wrap b-split">
			<h2 class="b-h2">{copy('Kelas ini untuk anda jika', 'This class is for you if')}</h2>
			<Checklist items={suitableFor} />
		</div>
	</section>

	<Gallery />

	<section class="join" id="daftar" aria-labelledby="join-title">
		<div class="wrap">
			<div>
				<h2 class="b-h2" id="join-title">{ACTIVE_COURSE.registrationOpen ? copy('Satu pagi untuk berhenti buat semua benda sendiri.', 'One morning to stop doing everything yourself.') : copy('Kelas seterusnya belum diumumkan.', 'The next class date has not been announced yet.')}</h2>
				<p class="b-lead">{ACTIVE_COURSE.registrationOpen ? copy(`Kelas RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan. Rakaman video disertakan.`, `RM${ACTIVE_COURSE.price} class with Hamizah Hamdan. Video recording included.`) : copy(`Kelas RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan. Rakaman video disertakan. Tanya tarikh kelas seterusnya dan cara mendaftar di WhatsApp.`, `RM${ACTIVE_COURSE.price} class with Hamizah Hamdan. Video recording included. Ask on WhatsApp for the next class date and how to register.`)}</p>
				<div class="teacher">
					<svg viewBox="0 0 640 560" aria-hidden="true"><path d={bar(640, 60, 560, 520)} fill="#4ec294" /></svg>
					<picture style="display: contents">
						<source type="image/avif" srcset="/brand/hamizah-hamdan-2-508.avif" />
						<source type="image/webp" srcset="/brand/hamizah-hamdan-2-508.webp" />
						<img src="/brand/hamizah-hamdan-2.png" alt={copy('Hamizah Hamdan bercakap dengan mikrofon', 'Hamizah Hamdan speaking with a microphone')} width="508" height="376" loading="lazy" decoding="async" />
					</picture>
				</div>
			</div>
			<aside class="ticket" aria-label={copy('Maklumat kelas', 'Class details')}>
				<dl>
					<div><dt>{ACTIVE_COURSE.registrationOpen ? copy('Tarikh', 'Date') : copy('Kelas seterusnya', 'Next class')}</dt><dd>{#if ACTIVE_COURSE.registrationOpen}<time datetime={ACTIVE_COURSE.sessionDateTime}>{copy(ACTIVE_COURSE.sessionDateMs, ACTIVE_COURSE.sessionDateEn)}</time>{:else}{copy('Tarikh belum diumumkan', 'Date not announced yet')}{/if}</dd></div>
					{#if ACTIVE_COURSE.registrationOpen}<div><dt>{copy('Masa Malaysia', 'Malaysia time')}</dt><dd>{ACTIVE_COURSE.sessionTime}, Zoom</dd></div>{/if}
					<div><dt>{copy('Harga', 'Price')}</dt><dd>RM{ACTIVE_COURSE.price}</dd></div>
					<div><dt>{copy('Rakaman', 'Recording')}</dt><dd>{copy('Disertakan untuk peserta', 'Included for participants')}</dd></div>
					<div><dt>{copy('Pengajar', 'Teacher')}</dt><dd>{copy('Hamizah Hamdan, pengasas Wajom', 'Hamizah Hamdan, founder of Wajom')}</dd></div>
				</dl>
				{#if ACTIVE_COURSE.registrationOpen && now !== null && now < start}
					<p class="label">{copy('Kelas bermula dalam', 'Class starts in')}</p>
					<div class="clock" role="timer" aria-label={`${units[0][0]} ${units[0][1]}, ${units[1][0]} ${units[1][1]}`}>
						{#each units as unit (unit[1])}<span aria-hidden="true"><b>{String(unit[0]).padStart(2, '0')}</b>{unit[1]}</span>{/each}
					</div>
				{/if}
				{@render cta('white')}
			</aside>
		</div>
	</section>

	<section class="b-sec" id="faq" aria-labelledby="faq-title">
		<div class="wrap b-split">
			<h2 class="b-h2" id="faq-title">{copy('Masih ragu? Tanya dulu.', 'Still unsure? Ask first.')}</h2>
			<div class="b-faq">
				{#each COURSE_FAQ_PAIRS as faq (faq.q[0])}<details><summary>{say(faq.q)}</summary><p>{say(faq.a)}</p></details>{/each}
			</div>
		</div>
	</section>

	<section class="b-green b-close" aria-labelledby="closing-title">
		<div class="wrap">
			<h2 class="b-h2" id="closing-title">{copy('Esok, mulakan hari dengan satu voice note.', 'Tomorrow, start your day with one voice note.')}</h2>
			<p class="b-lead">{copy('Biar AI yang tulis, setting dan follow-up. Anda buat kerja yang hanya anda boleh buat.', 'Let AI write, set up and follow up. You do the work only you can do.')}</p>
			<div class="b-actions">
				{@render cta('white')}
				<a class="b-btn ghost" href="https://wa.me/60108102455" target="_blank" rel="noopener">{copy('Tanya di WhatsApp', 'Ask on WhatsApp')}</a>
			</div>
		</div>
		<WShape />
	</section>

	<div class="mobile-bar" class:hidden={barHidden} role="region" aria-label={joinLabel}>{@render cta('')}</div>
</div>

<style>
	.opening { display: grid; align-items: end; min-height: min(932px, 100svh); padding: 0; }
	.opening .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 5vw, 80px); align-items: end; align-self: stretch; padding-top: clamp(32px, 4vw, 56px); }
	.opening-copy { align-self: center; padding-bottom: clamp(48px, 7vw, 96px); }
	.opening :global(.flow) { width: min(100%, calc((100svh - var(--nav-h) - 60px) * 0.92)); min-width: 0; justify-self: end; }
	.when { max-width: 30em; margin: 26px 0 0; color: #d5e2dc; }

	/* Four steps on one line that fills as the work moves along. */
	.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 36px 28px; margin: clamp(48px, 6vw, 76px) 0 0; padding: 0; list-style: none; }
	.steps li { position: relative; }
	.steps li:not(:last-child)::before, .steps li:not(:last-child)::after { content: ""; position: absolute; left: 56px; right: -28px; top: 26px; height: 5px; background: #bfdccf; }
	.steps li::after { background: #0c5f48 !important; scale: 0 1; transform-origin: 0 0; transition: scale 0.6s ease 0.3s; }
	.steps li.on:not(.now)::after { scale: 1; transition-delay: 0s; }
	.steps span { position: relative; z-index: 1; display: grid; place-items: center; width: 56px; height: 56px; margin-bottom: 18px; border-radius: 50% 50% 50% 0; background: #bfdccf; color: #0a0f0d; font: 700 1.5rem/1 var(--serif); transition: background-color 0.3s ease, color 0.3s ease, scale 0.5s cubic-bezier(0.3, 1.8, 0.5, 1); transition-delay: 0.35s; }
	.steps .on span { background: #0c5f48; color: #fff; }
	.steps .now span { scale: 1.16; }
	.steps p { margin: 8px 0 0; color: var(--ink-2); }

	.examples { background: #4ec294; color: #0a0f0d; }
	.examples h2, .examples .note { color: inherit; }
	.stick { position: sticky; top: calc(var(--nav-h) + 48px); }
	.note { margin: 18px 0 0; }
	.chat { display: flex; flex-direction: column; gap: 10px; }
	.said, .done { max-width: 84%; margin: 0; padding: 20px 26px; font-weight: 500; line-height: 1.4; opacity: 0.55; transition: opacity 0.3s ease, translate 0.5s var(--ease-out); }
	.chat .on { opacity: 1; }
	.said { align-self: flex-end; border-radius: 28px 28px 0 28px; background: #0a0f0d; color: #fff; }
	.said p { margin: 0; }
	.wave { display: flex; align-items: center; gap: 4px; height: 30px; margin-bottom: 10px; }
	.wave i { width: 5px; border-radius: 3px; background: #4ec294; }
	.live .wave i { animation: talk 0.45s ease-in-out calc(var(--i) * -90ms) infinite alternate; }
	@keyframes talk { from { scale: 1 0.3; } }
	.done { align-self: flex-start; margin-bottom: 26px; border-radius: 28px 28px 28px 0; background: #fff; font-weight: 600; transition-delay: 0.9s; }
	.done:not(.on) { translate: -24px 0; transition-delay: 0s; }
	.done:last-child { margin-bottom: 0; }

	/* The syllabus climbs like the logo: six bars, each one taller. */
	.modules { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; align-items: end; margin: 0; padding: 0; list-style: none; }
	.modules li { min-height: calc(330px + var(--i) * 34px); padding: 30px 16px 24px 22px; border-radius: 52px 0 0 0; background: #0a4a39; color: #fff; }
	.modules li:nth-child(3n + 2) { background: #189f77; color: #0a0f0d; }
	.modules li:nth-child(3n) { background: #4ec294; color: #0a0f0d; }
	.modules li:last-child { background: #fff; }
	.modules b { display: block; margin: 0 0 20px 14px; font: 700 2.5rem/1 var(--serif); letter-spacing: -0.04em; }
	.modules h3 { margin: 0; color: inherit; font: 700 1.1875rem/1.18 var(--serif); letter-spacing: -0.025em; }
	.modules p { margin: 10px 0 0; font-size: 1rem; line-height: 1.45; }
	#syllabus { padding-bottom: 0; }

	.fit { background: #e6f4ef; color: #0a0f0d; }
	.fit h2 { color: inherit; }

	.join { overflow: hidden; background: #0c5f48; color: #fff; }
	.join h2, .join .b-lead { color: inherit; }
	.join .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(40px, 6vw, 96px); align-items: end; padding-top: clamp(56px, 7vw, 96px); }
	.teacher { position: relative; margin-top: 36px; aspect-ratio: 640 / 470; }
	.teacher svg { position: absolute; left: 0; bottom: 0; width: 100%; overflow: visible; }
	.teacher img { position: absolute; left: 6%; bottom: 0; width: 88%; height: auto; }
	.join .ticket { align-self: center; margin-bottom: clamp(56px, 7vw, 96px); background: #0a0f0d; }
	.ticket { padding: clamp(36px, 4.5vw, 64px); border-radius: var(--r-shoulder); background: var(--deep); color: #fff; }
	.ticket dl { margin: 0 0 32px; }
	.ticket dl div { display: grid; grid-template-columns: 8.5em 1fr; gap: 4px 16px; padding: 16px 0; border-bottom: 1px solid rgb(255 255 255 / 0.3); }
	.ticket dd { margin: 0; font-weight: 600; }
	.label { margin: 0 0 8px; }
	.clock { display: flex; gap: 24px; margin-bottom: 32px; }
	.clock span { display: block; }
	.clock b { display: block; font: 700 2rem/1 var(--serif); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }

	.mobile-bar { display: none; }

	@media (max-width: 960px) {
		.opening .wrap, .join .wrap { grid-template-columns: minmax(0, 1fr); }
		.opening-copy { padding-bottom: 0; }
		.opening { min-height: 0; }
		.opening :global(.flow) { justify-self: center; width: min(100%, 520px); }
		.steps { grid-template-columns: 1fr 1fr; }
		.steps li::before, .steps li::after { display: none; }
		.modules { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.modules li { min-height: 270px; }
		.join .ticket { align-self: stretch; }
		.stick { position: static; }
	}
	@media (max-width: 600px) {
		.steps, .modules { grid-template-columns: minmax(0, 1fr); }
		.modules { gap: 0; margin-inline: calc(var(--gut) * -1); }
		.modules li { display: grid; grid-template-columns: 44px 1fr; min-height: 0; padding: 28px var(--gut) 28px 32px; border-radius: 44px 0 0 0; box-shadow: none; }
		.modules li + li { margin-top: -2px; }
		.modules b { grid-row: 1 / 3; margin: 0; font-size: 2rem; }
		.said, .done { max-width: 92%; padding: 16px 20px; }
		.opening .b-actions :global(.b-btn) { flex: 1; width: auto; }
		.ticket dl div { grid-template-columns: 1fr; gap: 0; }
		.ticket :global(.b-btn) { width: 100%; }
		.mobile-bar { position: fixed; z-index: 40; inset: auto 0 0; display: block; padding: 10px 84px calc(10px + env(safe-area-inset-bottom)) 16px; background: var(--bg); border-top: 1px solid var(--rule-2); transition: translate 0.25s var(--ease-out), visibility 0.25s; }
		.mobile-bar :global(.b-btn) { width: 100%; padding-inline: 16px; }
		.mobile-bar.hidden { translate: 0 100%; visibility: hidden; }
	}
	@media (prefers-reduced-motion: reduce) { .steps *, .steps li::after, .said, .done, .wave i { transition: none; animation: none; } }
</style>
