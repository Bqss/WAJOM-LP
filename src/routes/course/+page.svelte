<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import DayStory from '$lib/components/course/DayStory.svelte';
	import Gallery from '$lib/components/course/Gallery.svelte';
	import HeroChat from '$lib/components/course/HeroChat.svelte';
	import Offer from '$lib/components/course/Offer.svelte';
	import SystemDay from '$lib/components/course/SystemDay.svelte';
	import { copy, say } from '$lib/components/course/copy';
	import { ACTIVE_COURSE } from '$lib/data/course';

	const doubts = [
		[['“Sah ke?”', '“Legit?”'], ['Dia mahu tahu perniagaan anda wujud dan boleh dipercayai.', 'They want to know your business is real and trustworthy.']],
		[['“Ada bukti?”', '“Proof?”'], ['Dia cari cerita pelanggan sebenar, bukan sekadar janji.', 'They look for stories from real customers, not just promises.']],
		[['“Kalau ada masalah?”', '“What if it goes wrong?”'], ['Dia mahu tahu siapa akan bantu selepas dia bayar.', 'They want to know who will help after they pay.']]
	] as const;

	const followUp = [
		['H0', ['Balas dalam minit, tanya apa yang dia perlukan', 'Reply within minutes, ask what they need'], ['“Perniagaan ni aktif ke?”', '“Is this business active?”']],
		['H+1', ['Nombor pendaftaran perniagaan dan cara semak sendiri', 'Your registration number and how to check it independently'], ['“Perniagaan ni sah ke?”', '“Is this business legitimate?”']],
		['H+2', ['Cerita pelanggan sebelum ini', 'Stories from past customers'], ['“Ada orang betul pernah beli?”', '“Have real people bought from them?”']],
		['H+3', ['Butiran, gambar sebenar dan apa yang dia dapat', 'Details, real photos and exactly what they get'], ['“Tawaran ni betul-betul wujud?”', '“Does this offer really exist?”']],
		['H+5', ['Apa yang berlaku jika ada masalah', 'What happens if something goes wrong'], ['“Kalau ada masalah, siapa yang tolong?”', '“Who will help me if something goes wrong?”']],
		['H+7', ['Soalan lembut tentang tarikh, lalu diserahkan kepada staf', 'A gentle question about dates, then a handover to your staff'], ['Jualan ditutup oleh manusia, bukan mesin.', 'People close the sale, not machines.']]
	] as const;

	const campaignSteps = [
		[['Jeda · 10 minit', 'Delay · 10 minutes'], ['Terima kasih, [name]! Ini senarai yang perlu disediakan.', 'Thank you, [name]! Here is what to prepare.']],
		[['Tarikh tepat', 'Exact date'], ['Peringatan tarikh, masa dan tempat kelas atau temujanji.', 'A reminder of the date, time and venue of the class or appointment.']],
		[['Tarikh tepat', 'Exact date'], ['Jadual penuh dalam PDF, dilampirkan terus dalam mesej.', 'The full schedule as a PDF, attached to the message.']],
		[['Tarikh tepat', 'Exact date'], ['Peringatan sehari sebelum: pukul berapa dan di mana.', 'A reminder the day before: what time and where.']]
	] as const;

	const features = [
		[['Mesej harian yang berulang sendiri', 'Daily messages that repeat on their own'], ['Anda tak perlu ingat hantar setiap pagi. Masa tetap menghantar pada slot harian seterusnya, dan mod Loop selamanya bermula semula dari langkah 1 selepas langkah terakhir. Tarikh tepat tidak boleh digunakan dalam mod Loop.', 'No need to remember to send every morning. Fixed time sends at the next daily slot, and Loop forever restarts from step 1 after the last step. Exact date cannot be used in Loop mode.']],
		[['Hantar ikut masa yang anda mahu', 'Send exactly when you want'], ['3 jenis: Jeda (tunggu beberapa minit, jam, hari atau minggu), Masa tetap (slot seterusnya mengikut jam, hari, minggu atau bulan) dan Tarikh tepat (satu tarikh dan masa).', '3 types: Delay (wait minutes, hours, days or weeks), Fixed time (the next hourly, daily, weekly or monthly slot) and Exact date (one specific date and time).']],
		[['Setiap pelanggan rasa diingati', 'Every customer feels remembered'], ['Panggil dengan [name], lampirkan PDF, gambar atau video, dan semak dengan Pratonton sebelum dihantar.', 'Address them by [name], attach PDFs, images or videos, and check with Preview before sending.']],
		[['Pelanggan baharu tak tertinggal', 'New customers are not left out'], ['Apabila kempen Aktif, semua kenalan dalam senarai didaftarkan automatik, termasuk yang masuk kemudian (contohnya dari import CSV atau borang). Mahu daftarkan kenalan sedia ada dengan segera? Guna Daftarkan kontak semasa.', 'When a campaign is Active, all contacts in the list are enrolled automatically, including those added later (for example by CSV import or a form). To enrol existing contacts immediately, use Enrol current contacts.']],
		[['Anda tahu mesej sampai atau tidak', 'You know whether messages arrived'], ['Lihat status Dihantar, Tertunda atau Gagal, serta Sampai ke peranti dan Dibaca bagi setiap kenalan.', 'See Sent, Pending or Failed, plus Delivered to device and Read for each contact.']],
		[['Mesej tak keluar serentak', 'Messages do not all go out at once'], ['Tetapkan Maks mesej seminit dan Jeda antara kontak (saat).', 'Set Max messages per minute and Delay between contacts (seconds).']],
		[['Cukup ruang untuk urutan panjang', 'Room for long sequences'], ['Sehingga 50 langkah setiap kempen, dan setiap langkah boleh mengandungi sehingga 10 mesej.', 'Up to 50 steps per campaign, with up to 10 messages in each step.']]
	] as const;

	const modules = [
		[['Mesej group jalan sendiri', 'Group messages that run themselves'], ['Smart Campaign: setting jadual sekali, dan peringatan, update tempahan atau pengumuman masuk ke group setiap hari.', 'Smart Campaign: set the schedule once, and reminders, booking updates or announcements reach your groups daily.']],
		[['Tahu apa boleh dilepaskan', 'Know what you can let go of'], ['Konsep AI automation: kerja mana AI boleh uruskan, dan mana yang tetap perlukan sentuhan anda.', 'AI automation concepts: what AI can handle, and what still needs your personal touch.']],
		[['Prospek tak tunggu sampai esok', 'Prospects do not wait until tomorrow'], ['Cara Agent AI menjawab soalan lazim dalam minit, termasuk di luar waktu pejabat.', 'How Agent AI answers common questions within minutes, including after office hours.']],
		[['Tak perlu ingat siapa nak dihubungi', 'No more remembering who to contact'], ['Follow-up automation: prospek yang senyap disapa semula secara konsisten.', 'Follow-up automation: quiet prospects receive consistent follow-ups.']],
		[['Anda masuk bila dia dah sedia', 'You step in when they are ready'], ['Human handover: bila prospek tanya tentang deposit, perbualan diserahkan kepada anda atau staf.', 'Human handover: when a prospect asks about a deposit, the chat passes to you or your staff.']],
		[['Staf jawab dengan cara sama', 'Staff answer the same way'], ['AI untuk sales team: satu aliran, jadi setiap bakal pelanggan terima jawapan yang seragam.', 'AI for your sales team: one workflow, so every potential customer receives consistent answers.']]
	] as const;

	const suitableFor = [
		['Anda pemilik perniagaan, seller atau penyedia servis yang masih balas WhatsApp prospek sendiri', 'You own a business, sell or provide a service, and still answer prospects on WhatsApp yourself'],
		['Anda admin group atau komuniti yang penat hantar peringatan sama setiap hari', 'You run groups or a community and are tired of sending the same reminders daily'],
		['Team marketing anda perlu hantar content harian ke group prospek dan pelanggan', 'Your marketing team sends daily content to prospect and customer groups'],
		['Admin anda sedikit, tetapi enquiry melimpah bila musim puncak', 'You have few admins, and enquiries surge in peak season'],
		['Anda nak faham AI automation dulu sebelum melabur dalam sebarang sistem', 'You want to understand AI automation before investing in any system'],
		['Anda nak staf menjawab bakal pelanggan dengan cara yang seragam', 'You want staff to answer potential customers consistently']
	] as const;

	const lessSuitableFor = [
		['Anda mahu servis siap pasang tanpa belajar. Ini kelas, bukan servis setup.', 'You want it done for you without learning. This is a class, not a setup service.'],
		['Anda belum guna WhatsApp untuk berhubung dengan prospek atau pelanggan.', 'You do not yet use WhatsApp with prospects or customers.']
	] as const;

	const faqs = [
		[['Saya perlu melanggan Wajom dulu ke?', 'Do I need a Wajom subscription first?'], ['Tidak. Kelas ini langkah pertama untuk faham cara Smart Campaign dan Agent AI berfungsi sebelum melaksanakan apa-apa. Ia tidak menggantikan sistem Wajom, dan anda tidak perlu melanggan untuk menyertainya.', 'No. The class is a first step to understanding how Smart Campaign and Agent AI work before implementing anything. It does not replace the Wajom system, and you do not need a subscription to attend.']],
		[['Kalau saya tak dapat hadir secara live?', 'What if I cannot attend live?'], ['Anda dapat rakaman kelas sebagai bonus, jadi anda boleh ulang belajar bila-bila masa yang sesuai.', 'You receive the class recording as a bonus, so you can watch it whenever it suits you.']],
		[['Apa itu 1.5 juta Token AI?', 'What are the 1.5 million AI tokens?'], ['Token ialah “tenaga” yang Agent AI gunakan untuk bekerja, contohnya menjawab dan follow-up prospek. Setiap peserta kelas dapat bonus 1.5 juta Token AI supaya Agent AI anda boleh terus mula bekerja.', 'Tokens are the “energy” Agent AI uses to work, for example answering and following up with prospects. Every participant gets 1.5 million bonus AI tokens so your Agent AI can start right away.']],
		[['Adakah Wajom akan setup sistem untuk perniagaan saya?', 'Will Wajom set up the system for my business?'], ['Ini kelas, bukan servis setup. Anda belajar setting Smart Campaign dan Agent AI untuk perniagaan anda sendiri, termasuk mesej harian ke group WhatsApp dan urutan Yakin Sebelum Transfer dalam sesi khusus follow-up.', 'This is a class, not a setup service. You learn to set up Smart Campaign and Agent AI for your own business, including daily group messages and the Confidence Before Payment sequence in the follow-up session.']],
		[['Perniagaan saya kecil. Masih berbaloi?', 'My business is small. Is it still worthwhile?'], ['Perniagaan yang adminnya sedikit paling terasa beban follow-up manual dan mesej harian. Kelas ini bantu anda faham cara Smart Campaign menghantar ikut jadual dan Agent AI menjawab prospek, lalu menyerahkan yang sudah sedia kepada anda.', 'Businesses with few admins feel manual follow-ups and daily messages most. This class shows how Smart Campaign sends on schedule and Agent AI answers prospects, then hands the ready ones to you.']],
		[['Bila dan di mana kelas berlangsung?', 'When and where is the class?'], [`Secara live melalui Zoom, ${ACTIVE_COURSE.sessionDateMs}, jam 9:00 hingga 11:00 pagi (waktu Malaysia).`, `Live on Zoom, ${ACTIVE_COURSE.sessionDateEn}, 9:00 to 11:00 am (Malaysia time).`]],
		[['Bagaimana cara mendaftar?', 'How do I register?'], ACTIVE_COURSE.registrationOpen
			? [`Tekan butang Daftar Kelas dan lengkapkan pembayaran RM${ACTIVE_COURSE.price} di wajom.co/checkout.`, `Press Register for the Class and complete your RM${ACTIVE_COURSE.price} payment at wajom.co/checkout.`] as const
			: ['Pendaftaran untuk kelas ini sudah ditutup. Hubungi kami di WhatsApp jika anda ada pertanyaan.', 'Registration for this class is now closed. Contact us on WhatsApp if you have any questions.'] as const]
	] as const;

	const sessionDay = $derived(copy(ACTIVE_COURSE.sessionDayShortMs, ACTIVE_COURSE.sessionDayShortEn));
	const registerLabel = $derived(copy('Daftar Kelas', 'Register for the Class'));
	const closedLabel = $derived(copy('Pendaftaran ditutup', 'Registration closed'));
	const askLabel = $derived(copy('Tanya kami di WhatsApp', 'Ask us on WhatsApp'));
	const className = $derived(copy(ACTIVE_COURSE.displayNameMs, ACTIVE_COURSE.displayNameEn));
	const bonusTokensLabel = $derived(`${ACTIVE_COURSE.bonusTokens / 1_000_000} ${copy('juta Token AI', 'million AI tokens')}`);

	// The phone bar steps aside while another register button is already on screen.
	let heroCta: HTMLElement;
	let page: HTMLElement;
	let barHidden = $state(false);

	onMount(() => {
		if (!('IntersectionObserver' in window)) return;
		const seen = new Set<Element>();
		const io = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) seen.add(entry.target);
				else seen.delete(entry.target);
			}
			barHidden = seen.size > 0;
		});
		io.observe(heroCta);
		const ticket = page.querySelector('#daftar aside');
		const closing = page.querySelector('.closing .cs-button');
		if (ticket) io.observe(ticket);
		if (closing) io.observe(closing);
		return () => {
			io.disconnect();
		};
	});

	const courseJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Course',
		name: className,
		description: copy('Kelas online untuk pemilik perniagaan, seller, penyedia servis dan admin komuniti: setting mesej harian automatik ke group WhatsApp dengan Smart Campaign, dan guna Agent AI untuk menjawab serta follow-up prospek.', 'An online class for business owners, sellers, service providers and community admins: set up automatic daily messages to WhatsApp groups with Smart Campaign, and use Agent AI to answer and follow up with prospects.'),
		provider: { '@type': 'Organization', name: 'Wajom Academy', url: 'https://wajom.co' },
		offers: {
			'@type': 'Offer', price: String(ACTIVE_COURSE.price), priceCurrency: 'MYR',
			availability: ACTIVE_COURSE.registrationOpen ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
			url: ACTIVE_COURSE.registrationOpen ? 'https://wajom.co/checkout' : 'https://wajom.co/course'
		},
		hasCourseInstance: {
			'@type': 'CourseInstance', courseMode: 'online', startDate: ACTIVE_COURSE.sessionDateTime,
			location: { '@type': 'VirtualLocation', name: 'Zoom' }
		}
	});
</script>

<SEO
	title={copy('Kelas Setting Smart Campaign & Agent AI Wajom — Mesej Harian ke Group WhatsApp (RM30)', 'Wajom Smart Campaign & Agent AI Setup Class — Daily Messages to WhatsApp Groups (RM30)')}
	description={copy('Untuk pemilik perniagaan, seller dan admin group di Malaysia: setting sekali, mesej harian ke group WhatsApp berjalan automatik. Kelas online melalui Zoom, RM30, bonus 1.5 juta Token AI dan rakaman kelas.', 'For business owners, sellers and group admins in Malaysia: set it up once, and your daily WhatsApp group messages run automatically. Online class via Zoom, RM30, with 1.5 million bonus AI tokens and the class recording.')}
	keywords="kelas smart campaign, agent ai wajom, group whatsapp, mesej automatik whatsapp, smart campaign, agent ai, pemilik perniagaan, peniaga online, admin group whatsapp, follow-up whatsapp, ai automation, kursus wajom"
	canonical="https://wajom.co/course"
	ogImage="https://wajom.co/og-course.jpg"
	ogImageAlt="Dari 7:30 pagi ke 11:42 malam, semua tunggu anda. Kelas Setting Smart Campaign & Agent AI Wajom, RM30, 13 Dis 2026"
	jsonLd={courseJsonLd}
/>

{#snippet cta()}
	{#if ACTIVE_COURSE.registrationOpen}
		<a href="/checkout" class="cs-button">{registerLabel} · RM{ACTIVE_COURSE.price} <span class="cs-arrow" aria-hidden="true">→</span></a>
	{:else}
		<div class="cta-closed">
			<span class="cs-closed" role="status">{closedLabel}</span>
			<a href="https://wa.me/60108102455?text=Hi%20saya%20nak%20tanya%20tentang%20kelas%20Wajom" target="_blank" rel="noopener" class="cs-button">{askLabel}</a>
		</div>
	{/if}
{/snippet}

<div class="cs" bind:this={page}>
	<a class="skip" href="#course-content">{copy('Langkau ke kandungan kelas', 'Skip to class content')}</a>

	<section class="opening" id="course-content" aria-labelledby="course-title">
		<div class="wrap opening-grid">
			<div class="opening-copy">
				<p class="cs-stamp">{className}</p>
				<h1 id="course-title">
					<span>{copy('Dari 7:30 pagi', 'From 7:30 am')}</span>
					<span>{copy('ke 11:42 malam,', 'to 11:42 pm,')}</span>
					<em>{copy('semua tunggu anda.', 'all waiting on you.')}</em>
				</h1>
				<p class="standfirst">{copy('Belajar setting sekali, supaya peringatan sampai ke setiap group ikut jadual dan prospek dijawab walaupun anda dah tidur.', 'Learn to set it up once, so reminders reach every group on schedule and prospects get answers even after you are asleep.')}</p>
				<div class="opening-cta" bind:this={heroCta}>
					{@render cta()}
					<p><time datetime={ACTIVE_COURSE.sessionDateTime}>{sessionDay} · {copy('9–11 pagi', '9–11 am')}</time> · Zoom{#if ACTIVE_COURSE.registrationOpen}<span>{copy('Harga asal', 'Original price')} <s>RM200</s></span>{/if}</p>
				</div>
				<p class="bonus">{copy('Bonus:', 'Bonus:')} {bonusTokensLabel} + {copy('rakaman kelas', 'the class recording')}</p>
			</div>
			<div class="opening-visual">
				<span class="ghost" aria-hidden="true">07:30</span>
				<HeroChat />
			</div>
		</div>
	</section>

	<DayStory />
	<SystemDay />

	<section class="cs-band" aria-labelledby="trust-title">
		<div class="wrap">
			<header class="cs-head">
				<p class="cs-stamp">{copy('Sebelum dia bayar', 'Before they pay')}</p>
				<h2 id="trust-title" class="cs-h2">{copy('Dia berminat. ', 'They are interested. ')}<em>{copy('Cuma dia takut tertipu.', 'They are just afraid of being cheated.')}</em></h2>
				<p>{copy('Orang lain yang buat hal, anda pula kena jawab kecurigaan. Dia semak dulu, dan pilihan lain cuma satu klik. Yang dia perlukan ialah bukti, pada masa yang betul.', 'Others caused the problem, yet you answer for the doubt. They check first, and another option is one tap away. What they need is evidence, at the right time.')}</p>
			</header>
			<dl class="doubts">
				{#each doubts as [quote, text]}
					<div><dt>{say(quote)}</dt><dd>{say(text)}</dd></div>
				{/each}
			</dl>

			<div class="sequence">
				<div class="sequence-head">
					<h3>{copy('Yakin Sebelum Transfer', 'Confidence Before Payment')}</h3>
					<p>{copy('Urutan follow-up 7 hari yang anda belajar bina. Setiap mesej jawab satu kebimbangan, sebelum dia sedia untuk transfer.', 'A 7-day follow-up sequence you learn to build. Each message answers one worry before they are ready to pay.')}</p>
				</div>
				<ol>
					{#each followUp as [day, title, question]}
						<li><span>{day}</span><div><strong>{say(title)}</strong><small>{copy('Menjawab: ', 'Answers: ')}{say(question)}</small></div></li>
					{/each}
				</ol>
				<p class="cs-note">{copy('Bukti dalam setiap mesej (pendaftaran, gambar sebenar, butiran tawaran) datang daripada perniagaan anda sendiri. Kelas ini ajar cara menyusun dan menghantarnya pada masa yang tepat.', 'The evidence in each message (registration, real photos, offer details) comes from your own business. The class teaches you to organise and send it at the right time.')}</p>
			</div>
		</div>
	</section>

	<section class="cs-band tinted" id="smart-campaign" aria-labelledby="campaign-title">
		<div class="wrap">
			<header class="cs-head">
				<p class="cs-stamp">{copy('Smart Campaign · Selepas dia transfer', 'Smart Campaign · After they pay')}</p>
				<h2 id="campaign-title" class="cs-h2">{copy('Dia dah bayar. ', 'They have paid. ')}<em>{copy('Jangan biar dia tertanya-tanya.', 'Do not leave them wondering.')}</em></h2>
				<p>{copy('Bila maklumat lambat sampai, soalan sama datang berulang kali. Susun mesej sekali, dan setiap pelanggan serta group terima mesej betul pada masanya, tanpa anda perlu ingat siapa belum dihubungi.', 'When information arrives late, the same questions keep coming. Organise the messages once, and every customer and group gets the right one on time, without you remembering who has not heard from you.')}</p>
			</header>
			<div class="campaign">
				<div class="example">
					<div class="example-head">
						<h3>{copy('Senarai Peserta Kelas Mac', 'March Class Participants')}</h3>
						<span>{copy('Contoh', 'Example')}</span>
					</div>
					<p class="example-meta">{copy('Mod: Sekali lalu · Zon waktu: UTC+8', 'Mode: One pass · Time zone: UTC+8')}</p>
					<ol>
						{#each campaignSteps as [when, text]}
							<li><span>{say(when)}</span><p>{say(text)}</p></li>
						{/each}
					</ol>
					<p class="cs-note">{copy('Contoh sahaja. Kandungan, tarikh dan lampiran ditentukan oleh perniagaan anda.', 'An example only. Your business decides the content, dates and attachments.')}</p>
				</div>
				<div>
					<div class="features">
						{#each features as [title, text]}
							<details name="feature"><summary><h3>{say(title)}</h3><span aria-hidden="true">+</span></summary><p>{say(text)}</p></details>
						{/each}
					</div>
					<p class="cs-note">{copy('Smart Campaign ialah alat Wajom untuk mesej dan follow-up automatik, ke kenalan dan group WhatsApp anda. Kempen bermula sebagai Draf dan hanya menghantar selepas anda tukar kepada Aktif.', 'Smart Campaign is Wajom’s tool for automatic messages and follow-ups, to your contacts and WhatsApp groups. Campaigns start as Draft and only send after you switch them to Active.')}</p>
					<a class="text-link" href="/tutorials/cara-setting-smart-campaign">{copy('Lihat tutorial Smart Campaign', 'View the Smart Campaign tutorial')} <span aria-hidden="true">→</span></a>
				</div>
			</div>
		</div>
	</section>

	<section class="cs-band" id="syllabus" aria-labelledby="learn-title">
		<div class="wrap">
			<header class="cs-head">
				<p class="cs-stamp">{copy('Apa yang anda bawa balik', 'What you take home')}</p>
				<h2 id="learn-title" class="cs-h2">{copy('Balik dengan sistem yang ', 'Leave with a system you can ')}<em>{copy('anda sendiri boleh setting.', 'set up yourself.')}</em></h2>
			</header>
			<ol class="modules">
				{#each modules as [title, text], i}
					<li><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{say(title)}</h3><p>{say(text)}</p></li>
				{/each}
			</ol>

			<div class="fit">
				<div>
					<h3>{copy('Ini anda? Kelas ini sesuai', 'Is this you? Then it fits')}</h3>
					<ul class="yes">{#each suitableFor as item}<li>{say(item)}</li>{/each}</ul>
				</div>
				<div>
					<h3>{copy('Kurang sesuai jika', 'Less suitable if')}</h3>
					<ul class="no">{#each lessSuitableFor as item}<li>{say(item)}</li>{/each}</ul>
				</div>
			</div>
		</div>
	</section>

	<Gallery />
	<Offer />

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
			<p class="closing-time" aria-hidden="true">23:42</p>
			<h2 id="closing-title" class="cs-h2">{copy('Malam ini, ada lagi yang akan ', 'Tonight, someone else will ')}<em>{copy('tanya harga.', 'ask the price.')}</em></h2>
			<p class="closing-text">{copy('Pastikan dia dapat jawapan, bukti dan follow-up yang buat dia yakin, walaupun anda sedang berehat.', 'Make sure they get the answers, evidence and follow-ups that build confidence, even while you rest.')}</p>
			<p class="tagline">{copy('Setting sekali, mesej berjalan automatik!', 'Set it up once, your messages run automatically!')}</p>
			{@render cta()}
			<p class="illustration-note">{copy('Wajom · Kelas Setting Smart Campaign & Agent AI. Group WhatsApp dan perbualan dalam halaman ini ialah ilustrasi.', 'Wajom · Smart Campaign & Agent AI setup class. The WhatsApp group and conversations on this page are illustrations.')}</p>
		</div>
	</section>

	<div class="mobile-bar" class:hidden={barHidden} class:closed={!ACTIVE_COURSE.registrationOpen} role="region" aria-label={ACTIVE_COURSE.registrationOpen ? registerLabel : closedLabel}>
		{#if ACTIVE_COURSE.registrationOpen}
			<div><strong>RM{ACTIVE_COURSE.price}</strong><span><s>RM200</s></span></div>
			<a href="/checkout" class="cs-button">{registerLabel}</a>
		{:else}
			<div><strong>{closedLabel}</strong></div>
			<a href="https://wa.me/60108102455?text=Hi%20saya%20nak%20tanya%20tentang%20kelas%20Wajom" target="_blank" rel="noopener" class="cs-button">{askLabel}</a>
		{/if}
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
		--cs-chat-read: #53bdeb;
		--cs-dawn: #0c1d17;
		--cs-dusk: #1a1112;
		--cs-ruby-solid: #a8443f;
		--cs-ruby-text: #e8807a;
		--cs-switch-ink: #06140e;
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
		--cs-chat-read: #0874a8;
		--cs-dawn: #eef8f1;
		--cs-dusk: #fbf0ee;
		--cs-ruby-text: #a8443f;
		--cs-switch-ink: #ffffff;
		--cs-ticket: #f1f4f2;
	}
	:global(:where(.cs) :is(h1, h2, h3)) { margin: 0; font-family: var(--serif); font-weight: 650; text-wrap: balance; }
	:global(:where(.cs) h3) { font-size: 1.15rem; line-height: 1.3; letter-spacing: -0.015em; }
	.cs :global(.cs-h2) { font-size: clamp(2.25rem, 5vw, 4rem); line-height: 1.02; letter-spacing: -0.04em; }
	.cs :global(.cs-h2 em), h1 em { font-family: var(--accent-serif); font-style: italic; font-weight: 400; letter-spacing: -0.025em; color: var(--cs-accent); }
	.cs :global(.cs-stamp) { margin: 0 0 18px; color: var(--cs-gold-text); font-family: var(--mono); font-size: 0.76rem; font-weight: 600; line-height: 1.6; }
	.cs :global(:is(a, button, summary):focus-visible) { outline: 2px solid var(--cs-accent); outline-offset: 4px; }
	.cs :global(section) { scroll-margin-top: var(--nav-h); }
	.cs :global(.cs-band) { padding-block: clamp(72px, 9vw, 130px); }
	.cs :global(.cs-head) { max-width: 780px; margin-bottom: clamp(32px, 5vw, 56px); }
	.cs :global(.cs-head > p:last-child) { max-width: 58ch; margin: 22px 0 0; color: var(--ink-2); line-height: 1.7; }
	.cs :global(.cs-button) { display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-height: 56px; padding: 14px 28px; border-radius: 999px; background: var(--gold); color: var(--cta-ink); font-size: 1.05rem; font-weight: 800; line-height: 1.3; text-align: center; transition: background-color 0.18s; }
	.cs :global(.cs-button:hover) { background: var(--gold-2); }
	.cs :global(.cs-closed) { display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 14px 28px; border: 2px solid var(--rule-2); border-radius: 999px; color: var(--ink-3); font-size: 1.05rem; font-weight: 800; line-height: 1.3; text-align: center; cursor: not-allowed; }
	.cta-closed { display: flex; flex-wrap: wrap; align-items: center; justify-content: inherit; gap: 12px; }
	.closing .cta-closed { justify-content: center; }
	.cs-arrow { transition: translate 0.18s; }
	.cs :global(.cs-button:hover .cs-arrow) { translate: 4px 0; }
	.cs-note { margin: 24px 0 0; color: var(--ink-3); font-size: 0.82rem; line-height: 1.65; }
	.skip { position: fixed; top: 12px; left: 16px; z-index: 100; padding: 12px 20px; border-radius: 8px; background: var(--gold); color: var(--cta-ink); transform: translateY(-180%); }
	.skip:focus { transform: none; }

	/* Hero */
	.opening { display: grid; align-items: center; min-height: min(calc(100svh - var(--nav-h)), 860px); overflow: clip; padding-block: clamp(36px, 5vw, 72px) clamp(56px, 7vw, 96px); background: radial-gradient(90% 70% at 85% 0%, color-mix(in srgb, var(--gold) 13%, transparent), transparent 70%), radial-gradient(70% 60% at 0% 100%, color-mix(in srgb, var(--emerald) 14%, transparent), transparent 70%); }
	.opening-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.72fr); gap: clamp(32px, 5vw, 72px); align-items: center; }
	h1 span { display: block; }
	h1 { font-size: clamp(2.7rem, 5.4vw, 4.9rem); line-height: 0.98; letter-spacing: -0.048em; }
	h1 em { display: block; font-size: 1.07em; }
	.standfirst { max-width: 46ch; margin: 24px 0 0; color: var(--ink-2); font-size: clamp(1rem, 1.4vw, 1.16rem); line-height: 1.6; }
	.opening-cta { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; margin-top: 28px; }
	.opening-cta p { margin: 0; font-size: 0.86rem; font-weight: 700; line-height: 1.6; }
	.opening-cta p span { display: block; color: var(--ink-3); font-weight: 400; }
	.bonus { margin: 20px 0 0; color: var(--cs-gold-text); font-size: 0.86rem; }
	.opening-visual { position: relative; width: 100%; max-width: 390px; justify-self: end; }
	.opening-visual > :global(figure) { position: relative; rotate: 2deg; }
	.ghost { position: absolute; right: -8px; bottom: 100%; margin-bottom: -18px; color: transparent; -webkit-text-stroke: 1px color-mix(in srgb, var(--cs-gold-text) 55%, transparent); font-family: var(--serif); font-size: 6.5rem; font-weight: 750; line-height: 1; letter-spacing: -0.06em; pointer-events: none; }

	/* The phone drifts up a little as the day begins to move. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.ghost { animation: drift linear both; animation-timeline: scroll(root); animation-range: 0 700px; }
		}
	}
	@keyframes drift { to { translate: -40px 70px; } }

	/* Trust and follow-up sequence */
	.doubts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; margin: 0; }
	.doubts div { padding-top: 22px; border-top: 2px solid var(--cs-gold-text); }
	.doubts dt { font-family: var(--accent-serif); font-style: italic; font-size: clamp(2.2rem, 3.8vw, 3.2rem); line-height: 1.05; color: var(--cs-gold-text); }
	.doubts dd { margin: 12px 0 0; color: var(--ink-2); line-height: 1.6; }
	.sequence { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 0 clamp(32px, 6vw, 80px); align-items: start; margin-top: clamp(64px, 8vw, 104px); }
	.sequence-head { position: sticky; top: calc(var(--nav-h) + 32px); grid-row: span 2; }
	.sequence-head h3 { font-size: clamp(1.8rem, 3.2vw, 2.6rem); line-height: 1.08; letter-spacing: -0.03em; }
	.sequence-head p { margin: 16px 0 0; color: var(--ink-2); line-height: 1.65; }
	.sequence ol { margin: 0; padding: 0; list-style: none; }
	.sequence li { position: relative; display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 18px; padding-bottom: 26px; }
	.sequence li:not(:last-child)::before { content: ''; position: absolute; left: 27px; top: 34px; bottom: 4px; width: 2px; background: color-mix(in srgb, var(--emerald) 45%, transparent); }
	.sequence li > span { display: grid; place-items: center; height: 30px; border: 1px solid var(--cs-accent); border-radius: 99px; color: var(--cs-accent); font-family: var(--mono); font-size: 0.74rem; font-weight: 700; }
	.sequence li div { display: grid; gap: 4px; padding-top: 3px; }
	.sequence strong { line-height: 1.45; }
	.sequence small { color: var(--ink-3); font-size: 0.86rem; line-height: 1.5; }
	.sequence > .cs-note { margin-top: 0; padding-top: 18px; border-top: 1px solid var(--rule-2); }

	/* Smart Campaign */
	.tinted { background: var(--bg-2); }
	.campaign { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: clamp(32px, 6vw, 80px); align-items: start; }
	.example { padding: clamp(18px, 3vw, 30px); border: 1px solid var(--rule-2); border-radius: 24px; background: var(--bg); }
	.example-head { display: flex; justify-content: space-between; align-items: start; gap: 12px; }
	.example-head span { flex: none; padding: 3px 9px; border: 1px solid var(--rule-2); border-radius: 99px; color: var(--cs-gold-text); font-family: var(--mono); font-size: 0.68rem; }
	.example-meta { margin: 8px 0 22px; color: var(--ink-3); font-size: 0.78rem; }
	.example ol { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
	.example li { justify-self: end; width: min(100%, 360px); }
	.example li > span { display: block; margin-bottom: 5px; color: var(--cs-accent); font-family: var(--mono); font-size: 0.7rem; font-weight: 600; text-align: right; }
	.example li p { margin: 0; padding: 11px 14px; border-radius: 14px 3px 14px 14px; background: var(--cs-chat-out); color: var(--cs-chat-ink); font-size: 0.9rem; line-height: 1.5; }
	.features { border-top: 1px solid var(--rule-2); }
	details { border-bottom: 1px solid var(--rule-2); }
	summary { display: flex; align-items: center; justify-content: space-between; gap: 18px; min-height: 60px; padding-block: 14px; list-style: none; font-weight: 700; line-height: 1.45; cursor: pointer; }
	summary::-webkit-details-marker { display: none; }
	summary > span { flex: none; color: var(--cs-accent); font-size: 1.5rem; font-weight: 400; line-height: 1; transition: rotate 0.2s; }
	details[open] summary > span { rotate: 45deg; }
	details > p { max-width: 62ch; margin: 0; padding-bottom: 20px; color: var(--ink-2); font-size: 0.94rem; line-height: 1.7; }
	.text-link { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; margin-top: 12px; color: var(--cs-accent); font-weight: 700; text-decoration: underline; text-underline-offset: 5px; }

	/* Learning and fit */
	.modules { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 32px; margin: 0; padding: 0; list-style: none; }
	.modules li { padding-block: 24px 32px; border-top: 1px solid var(--rule-2); }
	.modules li > span { color: var(--cs-accent); font-family: var(--mono); font-size: 0.76rem; }
	.modules h3 { margin-top: 12px; font-size: 1.35rem; line-height: 1.2; }
	.modules p { margin: 10px 0 0; color: var(--ink-2); font-size: 0.95rem; line-height: 1.65; }
	.fit { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr); gap: 20px; margin-top: 40px; }
	.fit > div { padding: clamp(22px, 3vw, 34px); border: 1px solid var(--rule-2); border-radius: 24px; }
	.fit > div:first-child { border-color: color-mix(in srgb, var(--emerald) 45%, transparent); background: color-mix(in srgb, var(--emerald) 7%, transparent); }
	.fit ul { margin: 18px 0 0; padding: 0; list-style: none; }
	.fit li { position: relative; padding: 8px 0 8px 30px; color: var(--ink-2); line-height: 1.55; }
	.fit li::before { position: absolute; left: 0; font-weight: 800; }
	.yes li::before { content: '✓'; color: var(--cs-accent); }
	.no li::before { content: '✕'; color: var(--ink-3); }

	/* FAQ */
	.faq { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: clamp(32px, 5vw, 72px); align-items: start; }
	.faq-list { border-top: 1px solid var(--rule-2); }

	/* Closing is night in both themes. */
	.closing { padding-block: clamp(80px, 11vw, 150px) 48px; background: radial-gradient(80% 60% at 50% 0%, #1d2547, transparent 70%), #05070f; color: #f5f1e8; text-align: center; --cs-accent: #4ec294; --cs-gold-text: #e8c75a; --ink: #f5f1e8; }
	.closing-time { margin: 0 0 12px; font-family: var(--serif); font-size: clamp(6rem, 25vw, 19rem); font-weight: 750; line-height: 0.85; letter-spacing: -0.065em; color: #2d3866; font-variant-numeric: tabular-nums; }
	.closing h2 { max-width: 16ch; margin-inline: auto; }
	.closing-text { max-width: 48ch; margin: 24px auto 0; color: #c9c4b6; line-height: 1.7; }
	.tagline { margin: 22px 0 30px; color: #e8c75a; font-family: var(--serif); font-size: 1.25rem; font-weight: 600; }
	.illustration-note { max-width: 60ch; margin: 72px auto 0; color: #8f93a8; font-size: 0.75rem; line-height: 1.6; }

	.mobile-bar { display: none; }

	@media (max-width: 1050px) {
		.modules { grid-template-columns: repeat(2, minmax(0, 1fr)); }
	}
	@media (max-width: 880px) {
		.opening-grid, .sequence, .campaign, .faq, .fit { grid-template-columns: minmax(0, 1fr); }
		.opening-grid { gap: 56px; }
		.opening-visual { max-width: 420px; justify-self: center; }
		.opening-visual > :global(figure) { rotate: 1deg; }
		.sequence-head { position: static; margin-bottom: 32px; }
		.doubts { grid-template-columns: minmax(0, 1fr); gap: 24px; }
	}
	@media (max-width: 600px) {
		.cs :global(.wrap) { padding-inline: max(20px, env(safe-area-inset-left, 0px)) max(20px, env(safe-area-inset-right, 0px)); }
		:global(body:has(.cs)) { padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px)); }
		:global(body:has(.cs) .topbar .lang-text) { display: none; }
		:global(body:has(.cs) .wa-float-btn) { width: 44px; height: 44px; right: max(14px, env(safe-area-inset-right, 0px)); bottom: calc(15px + env(safe-area-inset-bottom, 0px)); box-shadow: none; }
		.opening { padding-top: 24px; }
		.opening .cs-stamp { margin-bottom: 12px; font-size: 0.68rem; }
		h1 { font-size: clamp(2.15rem, 10.3vw, 3.4rem); }
		.standfirst { margin-top: 18px; }
		.opening-cta { margin-top: 22px; gap: 10px; }
		.opening-cta :global(.cs-button), .closing :global(.cs-button), .cta-closed, .cs-closed { width: 100%; }
		.opening-cta p { width: 100%; text-align: center; font-size: 0.8rem; }
		.opening-cta p span { display: inline-block; margin-left: 8px; white-space: nowrap; }
		.bonus { margin-top: 6px; text-align: center; font-size: 0.78rem; }
		.ghost { font-size: 5rem; margin-bottom: -16px; }
		.modules { grid-template-columns: minmax(0, 1fr); }
		.modules li { display: grid; grid-template-columns: 34px minmax(0, 1fr); padding-block: 18px; }
		.modules li > span { grid-row: span 2; padding-top: 3px; }
		.modules h3 { margin: 0; font-size: 1.15rem; }
		.modules p { margin-top: 6px; }
		.mobile-bar { display: flex; align-items: center; gap: 14px; position: fixed; inset: auto 0 0; z-index: 40; padding: 10px 70px calc(10px + env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px)); border-top: 1px solid var(--rule-2); background: var(--bg); transition: translate 0.3s ease, visibility 0.3s; }
		.mobile-bar.hidden { translate: 0 100%; visibility: hidden; }
		.mobile-bar > div { display: grid; flex: none; line-height: 1.2; }
		.mobile-bar strong { font-family: var(--serif); font-size: 1.45rem; }
		.mobile-bar.closed > div strong { font-size: 1.05rem; }
		.mobile-bar span { color: var(--ink-3); font-size: 0.72rem; }
		.mobile-bar .cs-button { flex: 1; min-width: 0; min-height: 48px; padding: 10px; font-size: 0.9rem; }
	}
	@media (prefers-reduced-motion: reduce) {
		.cs :global(.cs-button), .cs-arrow, summary > span, .mobile-bar { transition: none; }
	}
</style>
