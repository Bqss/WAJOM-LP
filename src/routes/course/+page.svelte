<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import Gallery from '$lib/components/course/Gallery.svelte';
	import HeroFlow from '$lib/components/course/HeroFlow.svelte';
	import { copy, say } from '$lib/components/course/copy';
	import { FREE_CLASS } from '$lib/data/course';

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
		[['Anda cakap', 'You speak'], ['Hantar voice note dalam ChatGPT, guna bahasa harian. Macam anda beri arahan kepada staf.', 'Send a voice note in ChatGPT, in everyday language. Just like briefing a staff member.']],
		[['AI faham dan tulis', 'AI understands and writes'], ['ChatGPT susun copywriting, urutan mesej dan jadual yang anda minta.', 'ChatGPT drafts the copy, the message sequence and the schedule you asked for.']],
		[['MCP buat setting dalam Wajom', 'MCP does the setup in Wajom'], ['Melalui MCP, ChatGPT terus masukkan semuanya ke akaun Wajom anda sebagai draf. Tiada copy-paste.', 'Through MCP, ChatGPT puts everything straight into your Wajom account as a draft. No copy-paste.']],
		[['Anda semak, tekan Aktif', 'You review, press Active'], ['Keputusan tetap di tangan anda. Tiada apa dihantar sebelum anda aktifkan.', 'The decision stays with you. Nothing is sent until you activate it.']]
	] as const;

	const examples = [
		[['“Prospek yang senyap, follow-up 5 hari, hantar pukul 9 pagi.”', '“Quiet prospects, follow up for 5 days, send at 9 am.”'], ['Smart Campaign 5 langkah, siap dengan copywriting', 'A 5-step Smart Campaign, copy included'], ['Terlupa follow-up', 'Forgetting to follow up']],
		[['“Tulis promosi hujung tahun, jadualkan ke group pelanggan esok 8 malam.”', '“Write a year-end promo, schedule it to my customer groups tomorrow at 8 pm.”'], ['Promosi ditulis dan dijadualkan ke setiap group', 'The promo written and scheduled to every group'], ['Buntu copywriting, penat post satu-satu', 'Stuck on copy, posting one by one']],
		[['“Harga pakej baru RM1,200. Ajar Agent AI jawab soalan harga.”', '“The new package is RM1,200. Teach Agent AI to answer price questions.”'], ['Jawapan Agent AI dikemas kini, sedia balas prospek 24 jam', 'Agent AI answers updated, ready for prospects around the clock'], ['Tak sempat reply WhatsApp', 'No time to reply']]
	] as const;

	const modules = [
		[['Apa itu MCP, dalam bahasa mudah', 'What MCP is, in plain words'], ['Kenapa AI yang dulu cuma beri cadangan, kini boleh buat kerja terus dalam Wajom.', 'Why AI that used to only give suggestions can now do the work in Wajom itself.']],
		[['Sambung ChatGPT ke Wajom', 'Connect ChatGPT to Wajom'], ['Setting sekali, lepas tu anda cuma bercakap.', 'Set it up once, then you just talk.']],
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

	const faqs = [
		[['Betul ke kelas ni percuma?', 'Is the class really free?'], ['Ya, percuma. Sertai group WhatsApp WAJOM Malaysia untuk dapat maklumat kelas.', 'Yes, it is free. Join the WAJOM Malaysia WhatsApp group to get the class details.']],
		[['Kalau saya tak dapat hadir live?', 'What if I cannot attend live?'], ['Rakaman kelas juga percuma, jadi anda boleh tonton bila-bila masa yang sesuai.', 'The recording is free too, so you can watch it whenever it suits you.']],
		[['Saya tak pandai teknikal. Boleh ikut?', 'I am not technical. Can I follow along?'], ['Kelas ini memang untuk anda. Kalau anda boleh hantar voice note di WhatsApp, anda boleh ikut.', 'This class is made for you. If you can send a WhatsApp voice note, you can follow along.']],
		[['Selamat ke biar AI buat setting dalam akaun saya?', 'Is it safe to let AI set things up in my account?'], ['Smart Campaign yang AI sediakan bermula sebagai Draf dan tidak menghantar apa-apa sehingga anda sendiri tukar kepada Aktif. Dalam kelas, kami tunjuk cara semak sebelum aktifkan.', 'Smart Campaigns the AI prepares start as Drafts and send nothing until you switch them to Active yourself. In class, we show how to review before activating.']],
		[['Apa yang saya perlukan untuk guna selepas kelas?', 'What do I need to use this after class?'], ['Dalam kelas, kami terangkan apa yang anda perlukan untuk mula, langkah demi langkah.', 'In class, we explain what you need to get started, step by step.']],
		[['Bila dan di mana kelas berlangsung?', 'When and where is the class?'], [`Live melalui Zoom, ${FREE_CLASS.sessionDateMs}, jam ${FREE_CLASS.sessionTimeMs} (waktu Malaysia).`, `Live on Zoom, ${FREE_CLASS.sessionDateEn}, at ${FREE_CLASS.sessionTimeEn} (Malaysia time).`]]
	] as const;

	const sessionDay = $derived(copy(FREE_CLASS.sessionDayShortMs, FREE_CLASS.sessionDayShortEn));
	const sessionTime = $derived(copy(FREE_CLASS.sessionTimeMs, FREE_CLASS.sessionTimeEn));
	const joinLabel = $derived(copy('Sertai Group WhatsApp WAJOM Malaysia', 'Join the WAJOM Malaysia WhatsApp Group'));
	const joinShort = $derived(copy('Sertai Group WhatsApp', 'Join the WhatsApp Group'));

	// Countdown to the session; null until mounted so the server never renders a stale clock.
	const start = new Date(FREE_CLASS.sessionDateTime).getTime();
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
		for (const el of page.querySelectorAll('#daftar .ticket, .closing .cs-button')) io.observe(el);
		return () => {
			clearInterval(timer);
			io.disconnect();
		};
	});

	const courseJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Course',
		name: copy('Kelas Percuma Wajom: Voice Note Je, AI Buat Kerja', 'Wajom Free Class: Just a Voice Note, AI Does the Work'),
		description: copy('Kelas percuma untuk pemilik perniagaan: hantar voice note kepada ChatGPT, dan melalui MCP ia menulis copywriting serta membuat setting follow-up dan Agent AI dalam Wajom.', 'A free class for business owners: send a voice note to ChatGPT, and through MCP it writes the copy and sets up follow-ups and Agent AI in Wajom.'),
		provider: { '@type': 'Organization', name: 'Wajom', url: 'https://wajom.co' },
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'MYR', availability: 'https://schema.org/InStock', url: 'https://wajom.co/course' },
		hasCourseInstance: {
			'@type': 'CourseInstance', courseMode: 'online', startDate: FREE_CLASS.sessionDateTime,
			location: { '@type': 'VirtualLocation', name: 'Zoom' },
			instructor: { '@type': 'Person', name: 'Hamizah Hamdan' }
		}
	});
</script>

<SEO
	title={copy('Kelas Percuma Wajom — Voice Note Je, AI Buat Kerja (27 Dis 2026)', 'Wajom Free Class — Just a Voice Note, AI Does the Work (27 Dec 2026)')}
	description={copy('Penat buat semua benda sendiri? Kelas percuma live Zoom: hantar voice note, dan AI melalui MCP tulis copywriting, setting follow-up dan Agent AI dalam Wajom. Ahad 27 Dis 2026, 10 pagi. Rakaman percuma.', 'Tired of doing everything yourself? Free live Zoom class: send a voice note, and AI through MCP writes the copy and sets up follow-ups and Agent AI in Wajom. Sunday 27 Dec 2026, 10 am. Free recording.')}
	keywords="kelas percuma wajom, mcp, chatgpt mcp, voice note ai, ai automation whatsapp, follow-up whatsapp, agent ai, smart campaign, copywriting ai, pemilik perniagaan malaysia"
	canonical="https://wajom.co/course"
	ogImage="https://wajom.co/og-kelas-percuma.jpg"
	ogImageAlt="Penat buat semua benda sendiri? Voice note je, AI buat kerja! Kelas Percuma Wajom, 10 pagi, Live Zoom"
	jsonLd={courseJsonLd}
/>

{#snippet cta(label: string)}
	<a href={FREE_CLASS.whatsappGroupUrl} target="_blank" rel="noopener" class="cs-button">{label} <span class="cs-arrow" aria-hidden="true">→</span></a>
{/snippet}

<div class="cs" bind:this={page}>
	<a class="skip" href="#course-content">{copy('Langkau ke kandungan kelas', 'Skip to class content')}</a>

	<section class="opening" id="course-content" aria-labelledby="course-title">
		<div class="wrap opening-grid">
			<div class="opening-copy">
				<p class="cs-stamp">{copy('Kelas Percuma · Live Zoom', 'Free Class · Live Zoom')}</p>
				<h1 id="course-title">
					<span>{copy('Penat buat semua', 'Tired of doing')}</span>
					<span>{copy('benda sendiri?', 'everything yourself?')}</span>
					<em>{copy('Voice note je, AI buat kerja.', 'Just a voice note, AI does the work.')}</em>
				</h1>
				<p class="standfirst">{copy('Cakap macam anda brief staf. AI tulis copywriting, setting follow-up dan ajar Agent AI dalam Wajom untuk anda. Anda cuma semak, dan tekan Aktif.', 'Talk like you are briefing staff. AI writes the copy, sets up follow-ups and teaches Agent AI in Wajom for you. You just review, and press Active.')}</p>
				<div class="opening-cta" bind:this={heroCta}>
					{@render cta(joinLabel)}
					<p><time datetime={FREE_CLASS.sessionDateTime}>{sessionDay} · {sessionTime}</time> · Zoom<span>{copy('Percuma · rakaman juga percuma', 'Free · recording also free')}</span></p>
				</div>
			</div>
			<div class="opening-visual">
				<HeroFlow />
			</div>
		</div>
	</section>

	<section class="cs-band" aria-labelledby="pain-title">
		<div class="wrap">
			<header class="cs-head">
				<p class="cs-stamp">{copy('Kalau ini hari-hari anda', 'If this is your every day')}</p>
				<h2 id="pain-title" class="cs-h2">{copy('Semuanya atas bahu anda. ', 'It all sits on your shoulders. ')}<em>{copy('Seorang diri.', 'Alone.')}</em></h2>
				<p>{copy('Jual, balas chat, follow-up, tulis promosi, post ke group. Setiap satu nampak kecil, tapi bila semua jatuh pada anda, yang tertinggal ialah prospek, duit dan masa dengan keluarga.', 'Selling, replying, following up, writing promos, posting to groups. Each looks small, but when it all falls on you, what slips is prospects, money and time with family.')}</p>
			</header>
			<ul class="pains">
				{#each pains as [title, text]}
					<li><span class="x" aria-hidden="true">✕</span><div><h3>{say(title)}</h3><p>{say(text)}</p></div></li>
				{/each}
			</ul>
			<p class="pain-close">{copy('Bukan anda malas. Anda cuma ', 'You are not lazy. You are just ')}<em>{copy('seorang.', 'one person.')}</em></p>
		</div>
	</section>

	<section class="cs-band tinted" id="mcp" aria-labelledby="mcp-title">
		<div class="wrap">
			<header class="cs-head">
				<p class="cs-stamp">{copy('Kenapa sekarang lain · MCP', 'Why it is different now · MCP')}</p>
				<h2 id="mcp-title" class="cs-h2">{copy('AI bukan lagi sekadar beri idea. ', 'AI no longer just gives ideas. ')}<em>{copy('Ia buat kerja.', 'It does the work.')}</em></h2>
				<p>{copy('Dulu, AI beri cadangan dan anda yang kena copy-paste, cari menu, set jadual. MCP ialah jambatan yang membenarkan ChatGPT bekerja terus dalam akaun Wajom anda. Anda bercakap, ia yang klik.', 'Before, AI gave suggestions and you still had to copy-paste, hunt menus and set schedules. MCP is the bridge that lets ChatGPT work directly in your Wajom account. You talk, it does the clicking.')}</p>
			</header>

			<div class="compare">
				<div class="old">
					<h3>{copy('Cara lama', 'The old way')}</h3>
					<ol>
						<li>{copy('Fikir ayat, tulis mesej', 'Think up the words, write the message')}</li>
						<li>{copy('Buka Wajom, cari menu yang betul', 'Open Wajom, find the right menu')}</li>
						<li>{copy('Copy-paste, set jadual, simpan', 'Copy-paste, set the schedule, save')}</li>
						<li>{copy('Ulang untuk setiap mesej', 'Repeat for every message')}</li>
					</ol>
				</div>
				<div class="new">
					<h3>{copy('Dengan MCP', 'With MCP')}</h3>
					<p class="one">{copy('Satu voice note.', 'One voice note.')}</p>
					<p>{copy('Selebihnya AI buat dalam Wajom, sebagai draf untuk anda semak.', 'AI does the rest in Wajom, as a draft for you to review.')}</p>
				</div>
			</div>

			<ol class="flow-steps">
				{#each steps as [title, text], i}
					<li><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{say(title)}</h3><p>{say(text)}</p></li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="cs-band" aria-labelledby="examples-title">
		<div class="wrap">
			<header class="cs-head">
				<p class="cs-stamp">{copy('Contoh arahan', 'Example instructions')}</p>
				<h2 id="examples-title" class="cs-h2">{copy('Anda cakap satu ayat. ', 'You say one sentence. ')}<em>{copy('Kerja seminggu siap.', 'A week of work is done.')}</em></h2>
			</header>
			<div class="examples">
				{#each examples as [said, result, solves]}
					<article>
						<p class="said">{say(said)}</p>
						<p class="result"><span aria-hidden="true">→</span> {say(result)}</p>
						<small>{copy('Selesaikan: ', 'Solves: ')}{say(solves)}</small>
					</article>
				{/each}
			</div>
			<p class="cs-note">{copy('Contoh sahaja. Harga dan kandungan ditentukan oleh perniagaan anda.', 'Examples only. Prices and content come from your own business.')}</p>
		</div>
	</section>

	<section class="cs-band tinted" id="syllabus" aria-labelledby="learn-title">
		<div class="wrap">
			<header class="cs-head">
				<p class="cs-stamp">{copy('Dalam kelas percuma ini', 'In this free class')}</p>
				<h2 id="learn-title" class="cs-h2">{copy('Balik dengan cara kerja baru, ', 'Leave with a new way to work, ')}<em>{copy('bukan tutorial baru.', 'not another tutorial.')}</em></h2>
			</header>
			<ol class="modules">
				{#each modules as [title, text], i}
					<li><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{say(title)}</h3><p>{say(text)}</p></li>
				{/each}
			</ol>

			<div class="fit-row">
				<div class="fit">
					<h3>{copy('Kelas ini untuk anda jika', 'This class is for you if')}</h3>
					<ul>{#each suitableFor as item}<li>{say(item)}</li>{/each}</ul>
				</div>
				<div class="speaker">
					<p class="cs-stamp">{copy('Bersama', 'With')}</p>
					<strong>Hamizah Hamdan</strong>
					<span>Ex-Engineer · Founder Wajom.co</span>
				</div>
			</div>
		</div>
	</section>

	<Gallery />

	<section class="cs-band join" id="daftar" aria-labelledby="join-title">
		<div class="wrap layout">
			<div>
				<p class="cs-stamp">{sessionTime} · {sessionDay}</p>
				<h2 id="join-title" class="cs-h2">{copy('Satu pagi untuk berhenti ', 'One morning to stop ')}<em>{copy('buat semua benda sendiri.', 'doing everything yourself.')}</em></h2>
				<p class="join-text">{copy('Sertai group WhatsApp WAJOM Malaysia. Maklumat kelas dan link Zoom dikongsi di sana.', 'Join the WAJOM Malaysia WhatsApp group. Class details and the Zoom link are shared there.')}</p>
			</div>
			<aside class="ticket" aria-label={copy('Maklumat kelas', 'Class details')}>
				<strong class="name">{copy('Kelas Percuma: Voice Note Je, AI Buat Kerja', 'Free Class: Just a Voice Note, AI Does the Work')}</strong>
				<dl>
					<div><dt>{copy('Tarikh', 'Date')}</dt><dd><time datetime={FREE_CLASS.sessionDateTime}>{copy(FREE_CLASS.sessionDateMs, FREE_CLASS.sessionDateEn)}</time></dd></div>
					<div><dt>{copy('Masa (Malaysia)', 'Time (Malaysia)')}</dt><dd>{sessionTime} · Live Zoom</dd></div>
					<div><dt>{copy('Yuran', 'Fee')}</dt><dd>{copy('Percuma · rakaman percuma', 'Free · free recording')}</dd></div>
				</dl>
				{#if now !== null}
					{#if now < start}
						<div class="countdown">
							<span class="label">{copy('Kelas bermula dalam', 'Class starts in')}</span>
							<div role="timer" aria-label={`${units[0][0]} ${units[0][1]}, ${units[1][0]} ${units[1][1]}`}>
								{#each units as unit}
									<span aria-hidden="true"><b>{String(unit[0]).padStart(2, '0')}</b>{unit[1]}</span>
								{/each}
							</div>
						</div>
					{:else}
						<p class="passed">{copy('Kelas sudah bermula. Sertai group untuk dapat rakaman.', 'The class has started. Join the group to get the recording.')}</p>
					{/if}
				{/if}
				{@render cta(joinShort)}
			</aside>
		</div>
	</section>

	<section class="cs-band" id="faq" aria-labelledby="faq-title">
		<div class="wrap faq">
			<h2 id="faq-title" class="cs-h2">{copy('Masih ragu? ', 'Still unsure? ')}<em>{copy('Tanya dulu.', 'Ask first.')}</em></h2>
			<div class="faq-list">
				{#each faqs as [question, answer]}
					<details><summary>{say(question)}<span aria-hidden="true">+</span></summary><p>{say(answer)}</p></details>
				{/each}
			</div>
		</div>
	</section>

	<section class="closing" aria-labelledby="closing-title">
		<div class="wrap">
			<h2 id="closing-title" class="cs-h2">{copy('Esok, mulakan hari dengan ', 'Tomorrow, start your day with ')}<em>{copy('satu voice note.', 'one voice note.')}</em></h2>
			<p class="closing-text">{copy('Biar AI yang tulis, setting dan follow-up. Anda kembali buat kerja yang hanya anda boleh buat.', 'Let AI write, set up and follow up. You get back to the work only you can do.')}</p>
			{@render cta(joinLabel)}
			<p class="cs-contact">wajom.co · {copy('Customer Service', 'Customer Service')}: <a href="https://wa.me/60108102455" target="_blank" rel="noopener">010-810 2455</a></p>
			<p class="illustration-note">{copy('Perbualan dan setting dalam halaman ini ialah ilustrasi.', 'The conversations and setups on this page are illustrations.')}</p>
		</div>
	</section>

	<div class="mobile-bar" class:hidden={barHidden} role="region" aria-label={joinShort}>
		<div><strong>{copy('Percuma', 'Free')}</strong><span>{sessionDay}</span></div>
		<a href={FREE_CLASS.whatsappGroupUrl} target="_blank" rel="noopener" class="cs-button">{joinShort}</a>
	</div>
</div>

<style>
	/* Tokens and primitives shared with the components under lib/components/course. */
	.cs {
		--cs-accent: var(--emerald-2);
		--cs-gold-text: var(--gold-2);
		--cs-chat-out: #123d2e;
		--cs-chat-ink: #f0f5f2;
		--cs-chat-muted: #b5d0c0;
		--cs-ruby-text: #e8807a;
		--cs-ticket: #141d1a;
		position: relative;
		isolation: isolate;
		background: var(--bg);
		color: var(--ink);
	}
	:global([data-theme='light']) .cs {
		--cs-accent: #146c4e;
		--cs-gold-text: #795d0d;
		--cs-chat-out: #dcf3e4;
		--cs-chat-ink: #143d2b;
		--cs-chat-muted: #3d6951;
		--cs-ruby-text: #a8443f;
		--cs-ticket: #f1f4f2;
	}
	:global(:where(.cs) :is(h1, h2, h3)) { margin: 0; font-family: var(--serif); font-weight: 650; text-wrap: balance; }
	:global(:where(.cs) h3) { font-size: 1.15rem; line-height: 1.3; letter-spacing: -0.015em; }
	.cs :global(.cs-h2) { font-size: clamp(2.25rem, 5vw, 4rem); line-height: 1.02; letter-spacing: -0.04em; }
	.cs :global(.cs-h2 em), h1 em, .pain-close em { font-family: var(--accent-serif); font-style: italic; font-weight: 400; letter-spacing: -0.025em; color: var(--cs-accent); }
	.cs :global(.cs-stamp) { margin: 0 0 18px; color: var(--cs-gold-text); font-family: var(--mono); font-size: 0.76rem; font-weight: 600; line-height: 1.6; }
	.cs :global(:is(a, button, summary):focus-visible) { outline: 2px solid var(--cs-accent); outline-offset: 4px; }
	.cs :global(section) { scroll-margin-top: var(--nav-h); }
	.cs :global(.cs-band) { padding-block: clamp(72px, 9vw, 130px); }
	.cs :global(.cs-head) { max-width: 780px; margin-bottom: clamp(32px, 5vw, 56px); }
	.cs :global(.cs-head > p:last-child) { max-width: 58ch; margin: 22px 0 0; color: var(--ink-2); line-height: 1.7; }
	.cs :global(.cs-button) { display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-height: 56px; padding: 14px 28px; border-radius: 999px; background: var(--gold); color: var(--cta-ink); font-size: 1.05rem; font-weight: 800; line-height: 1.3; text-align: center; transition: background-color 0.18s; }
	.cs :global(.cs-button:hover) { background: var(--gold-2); }
	.cs-arrow { transition: translate 0.18s; }
	.cs :global(.cs-button:hover .cs-arrow) { translate: 4px 0; }
	.cs-note { margin: 24px 0 0; color: var(--ink-3); font-size: 0.82rem; line-height: 1.65; }
	.skip { position: fixed; top: 12px; left: 16px; z-index: 100; padding: 12px 20px; border-radius: 8px; background: var(--gold); color: var(--cta-ink); transform: translateY(-180%); }
	.skip:focus { transform: none; }
	.tinted { background: var(--bg-2); }

	/* Hero */
	.opening { display: grid; align-items: center; min-height: min(calc(100svh - var(--nav-h)), 860px); overflow: clip; padding-block: clamp(36px, 5vw, 72px) clamp(56px, 7vw, 96px); background: radial-gradient(90% 70% at 85% 0%, color-mix(in srgb, var(--gold) 13%, transparent), transparent 70%), radial-gradient(70% 60% at 0% 100%, color-mix(in srgb, var(--emerald) 14%, transparent), transparent 70%); }
	.opening-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr); gap: clamp(32px, 5vw, 72px); align-items: center; }
	h1 span { display: block; }
	h1 { font-size: clamp(2.6rem, 5.2vw, 4.7rem); line-height: 0.98; letter-spacing: -0.048em; }
	h1 em { display: block; margin-top: 0.12em; font-size: 0.86em; }
	.standfirst { max-width: 48ch; margin: 24px 0 0; color: var(--ink-2); font-size: clamp(1rem, 1.4vw, 1.16rem); line-height: 1.6; }
	.opening-cta { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; margin-top: 28px; }
	.opening-cta p { margin: 0; font-size: 0.86rem; font-weight: 700; line-height: 1.6; }
	.opening-cta p span { display: block; color: var(--cs-gold-text); font-weight: 600; }
	.opening-visual { width: 100%; max-width: 420px; justify-self: end; }
	.opening-visual > :global(figure) { rotate: 1.5deg; }

	/* Pains */
	.pains { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 32px; margin: 0; padding: 0; list-style: none; }
	.pains li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 10px; padding-block: 22px 28px; border-top: 1px solid var(--rule-2); }
	.x { color: var(--cs-ruby-text); font-weight: 800; line-height: 1.4; }
	.pains p { margin: 8px 0 0; color: var(--ink-2); font-size: 0.95rem; line-height: 1.65; }
	.pain-close { margin: clamp(32px, 5vw, 56px) 0 0; font-family: var(--serif); font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 650; line-height: 1.15; letter-spacing: -0.03em; }

	/* MCP */
	.compare { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; }
	.compare > div { padding: clamp(22px, 3vw, 34px); border: 1px solid var(--rule-2); border-radius: 24px; background: var(--bg); }
	.compare h3 { font-family: var(--mono); font-size: 0.76rem; font-weight: 700; letter-spacing: 0; }
	.old h3 { color: var(--cs-ruby-text); }
	.old ol { margin: 16px 0 0; padding-left: 20px; color: var(--ink-2); line-height: 1.9; }
	.new { border-color: color-mix(in srgb, var(--emerald) 50%, transparent) !important; background: color-mix(in srgb, var(--emerald) 8%, var(--bg)) !important; }
	.new h3 { color: var(--cs-accent); }
	.new .one { margin: 14px 0 0; font-family: var(--serif); font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; line-height: 1.05; letter-spacing: -0.04em; }
	.new p:last-child { margin: 12px 0 0; color: var(--ink-2); line-height: 1.6; }
	.flow-steps, .modules { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 28px; margin: clamp(40px, 6vw, 72px) 0 0; padding: 0; list-style: none; }
	.modules { grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 0; }
	.flow-steps li, .modules li { padding-block: 22px 28px; border-top: 1px solid var(--rule-2); }
	.flow-steps li > span, .modules li > span { color: var(--cs-accent); font-family: var(--mono); font-size: 0.76rem; }
	.flow-steps h3, .modules h3 { margin-top: 10px; font-size: 1.25rem; line-height: 1.2; }
	.flow-steps p, .modules p { margin: 8px 0 0; color: var(--ink-2); font-size: 0.95rem; line-height: 1.65; }

	/* Examples */
	.examples { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
	.examples article { display: grid; align-content: start; gap: 14px; padding: clamp(20px, 3vw, 28px); border: 1px solid var(--rule-2); border-radius: 24px; }
	.said { margin: 0; padding: 12px 14px; border-radius: 14px 3px 14px 14px; background: var(--cs-chat-out); color: var(--cs-chat-ink); font-style: italic; line-height: 1.5; }
	.result { margin: 0; font-weight: 700; line-height: 1.45; }
	.result span { color: var(--cs-accent); }
	.examples small { color: var(--ink-3); font-size: 0.8rem; }

	/* Fit and speaker */
	.fit-row { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr); gap: 20px; margin-top: 40px; }
	.fit, .speaker { padding: clamp(22px, 3vw, 34px); border: 1px solid var(--rule-2); border-radius: 24px; }
	.fit { border-color: color-mix(in srgb, var(--emerald) 45%, transparent); background: color-mix(in srgb, var(--emerald) 7%, transparent); }
	.fit ul { margin: 18px 0 0; padding: 0; list-style: none; }
	.fit li { position: relative; padding: 8px 0 8px 30px; color: var(--ink-2); line-height: 1.55; }
	.fit li::before { content: '✓'; position: absolute; left: 0; color: var(--cs-accent); font-weight: 800; }
	.speaker { display: grid; align-content: center; background: var(--bg); }
	.speaker strong { font-family: var(--serif); font-size: clamp(1.6rem, 3vw, 2.2rem); line-height: 1.1; letter-spacing: -0.03em; }
	.speaker span { margin-top: 8px; color: var(--ink-2); }

	/* Join */
	.layout { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: clamp(32px, 6vw, 88px); align-items: center; }
	.join-text { max-width: 46ch; margin: 22px 0 0; color: var(--ink-2); line-height: 1.7; }
	.ticket { display: grid; width: 100%; max-width: 500px; justify-self: center; padding: clamp(20px, 3vw, 32px); border-radius: 24px; background: var(--cs-ticket); box-shadow: 0 30px 40px -20px rgba(0, 0, 0, 0.3); }
	.name { font-family: var(--serif); font-size: 1.3rem; line-height: 1.25; text-wrap: balance; }
	dl { display: grid; gap: 12px; margin: 20px 0 0; }
	dt { color: var(--ink-3); font-family: var(--mono); font-size: 0.7rem; }
	dd { margin: 2px 0 0; font-weight: 700; }
	.countdown { margin-top: 22px; }
	.label { color: var(--cs-gold-text); font-size: 0.8rem; font-weight: 700; }
	.countdown div { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 8px; }
	.countdown div span { display: grid; justify-items: center; padding-block: 10px 8px; border: 1px solid var(--rule-2); border-radius: 12px; color: var(--ink-3); font-size: 0.68rem; }
	.countdown b { color: var(--ink); font-family: var(--mono); font-size: 1.5rem; line-height: 1.2; font-variant-numeric: tabular-nums; }
	.passed { margin: 22px 0 0; color: var(--cs-gold-text); font-weight: 600; line-height: 1.5; }
	.ticket :global(.cs-button) { width: 100%; margin-top: 24px; }

	/* FAQ */
	.faq { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: clamp(32px, 5vw, 72px); align-items: start; }
	.faq-list { border-top: 1px solid var(--rule-2); }
	details { border-bottom: 1px solid var(--rule-2); }
	summary { display: flex; align-items: center; justify-content: space-between; gap: 18px; min-height: 60px; padding-block: 14px; list-style: none; font-weight: 700; line-height: 1.45; cursor: pointer; }
	summary::-webkit-details-marker { display: none; }
	summary > span { flex: none; color: var(--cs-accent); font-size: 1.5rem; font-weight: 400; line-height: 1; transition: rotate 0.2s; }
	details[open] summary > span { rotate: 45deg; }
	details > p { max-width: 62ch; margin: 0; padding-bottom: 20px; color: var(--ink-2); font-size: 0.94rem; line-height: 1.7; }

	/* Closing is night in both themes. */
	.closing { padding-block: clamp(80px, 11vw, 150px) 48px; background: radial-gradient(80% 60% at 50% 0%, #1d2547, transparent 70%), #05070f; color: #f5f1e8; text-align: center; --cs-accent: #4ec294; --cs-gold-text: #e8c75a; --ink: #f5f1e8; }
	.closing h2 { max-width: 18ch; margin-inline: auto; }
	.closing-text { max-width: 48ch; margin: 24px auto 30px; color: #c9c4b6; line-height: 1.7; }
	.cs-contact { margin: 28px 0 0; color: #c9c4b6; font-size: 0.9rem; }
	.cs-contact a { color: #e8c75a; text-decoration: underline; text-underline-offset: 4px; }
	.illustration-note { max-width: 60ch; margin: 56px auto 0; color: #8f93a8; font-size: 0.75rem; line-height: 1.6; }

	.mobile-bar { display: none; }

	@media (max-width: 1050px) {
		.flow-steps, .modules { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.pains, .examples { grid-template-columns: repeat(2, minmax(0, 1fr)); }
	}
	@media (max-width: 880px) {
		.opening-grid, .compare, .layout, .faq, .fit-row { grid-template-columns: minmax(0, 1fr); }
		.opening-grid { gap: 48px; }
		.opening-visual { justify-self: center; }
		.opening-visual > :global(figure) { rotate: 0.5deg; }
	}
	@media (max-width: 600px) {
		.cs :global(.wrap) { padding-inline: max(20px, env(safe-area-inset-left, 0px)) max(20px, env(safe-area-inset-right, 0px)); }
		:global(body:has(.cs)) { padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px)); }
		:global(body:has(.cs) .topbar .lang-text) { display: none; }
		:global(body:has(.cs) .wa-float-btn) { width: 44px; height: 44px; right: max(14px, env(safe-area-inset-right, 0px)); bottom: calc(15px + env(safe-area-inset-bottom, 0px)); box-shadow: none; }
		.opening { padding-top: 24px; }
		.opening .cs-stamp { margin-bottom: 12px; font-size: 0.68rem; }
		h1 { font-size: clamp(2.1rem, 10vw, 3.3rem); }
		.standfirst { margin-top: 18px; }
		.opening-cta { margin-top: 22px; gap: 10px; }
		.opening-cta :global(.cs-button), .closing :global(.cs-button) { width: 100%; }
		.opening-cta p { width: 100%; text-align: center; font-size: 0.8rem; }
		.pains, .examples, .flow-steps, .modules { grid-template-columns: minmax(0, 1fr); }
		.flow-steps li, .modules li { display: grid; grid-template-columns: 34px minmax(0, 1fr); padding-block: 18px; }
		.flow-steps li > span, .modules li > span { grid-row: span 2; padding-top: 3px; }
		.flow-steps h3, .modules h3 { margin: 0; font-size: 1.15rem; }
		.flow-steps p, .modules p { margin-top: 6px; }
		.mobile-bar { display: flex; align-items: center; gap: 14px; position: fixed; inset: auto 0 0; z-index: 40; padding: 10px 70px calc(10px + env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px)); border-top: 1px solid var(--rule-2); background: var(--bg); transition: translate 0.3s ease, visibility 0.3s; }
		.mobile-bar.hidden { translate: 0 100%; visibility: hidden; }
		.mobile-bar > div { display: grid; flex: none; line-height: 1.2; }
		.mobile-bar strong { font-family: var(--serif); font-size: 1.2rem; }
		.mobile-bar span { color: var(--ink-3); font-size: 0.72rem; }
		.mobile-bar .cs-button { flex: 1; min-width: 0; min-height: 48px; padding: 10px; font-size: 0.9rem; }
	}
	@media (prefers-reduced-motion: reduce) {
		.cs :global(.cs-button), .cs-arrow, summary > span, .mobile-bar { transition: none; }
	}
</style>
