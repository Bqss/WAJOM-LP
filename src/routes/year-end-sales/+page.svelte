<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import Countdown from '$lib/components/Countdown.svelte';
	import { locale } from '$lib/i18n.svelte';
	import { trackViewContent, trackCtaClick } from '$lib/tracking';

	// Promo ends 1 Jan 2027, 23:59 Malaysia time (UTC+8)
	const END_DATE = new Date('2027-01-01T23:59:59+08:00');
	const CHECKOUT_URL = 'https://portal.wajom.co/checkout';

	type Coupon = {
		code: string;
		// Yearly plan in the portal that this coupon is restricted to
		planId: string;
		percent: number;
		pkg: string;
		normal: number;
		featured?: boolean;
		badge?: { ms: string; en: string };
		who: { ms: string; en: string };
	};

	// Prices follow the yearly plans on /pricing (1 WA RM499, 3 WA RM899, 5 WA RM1499)
	const coupons: Coupon[] = [
		{
			code: '20OFF',
			planId: 'b7288daa-d000-4ce9-9045-17ddf7ba4621',
			percent: 20,
			pkg: '1 WA',
			normal: 499,
			badge: { ms: 'UNTUK SOLO', en: 'FOR SOLO SELLERS' },
			who: {
				ms: 'Untuk anda yang urus sendiri satu nombor WhatsApp perniagaan.',
				en: 'For you if you run one business WhatsApp number yourself.'
			}
		},
		{
			code: '25OFF',
			planId: '84ea61dc-cdfa-40fe-adcd-1e1fbc633741',
			percent: 25,
			pkg: '3 WA',
			normal: 899,
			badge: { ms: 'UNTUK PASUKAN', en: 'FOR TEAMS' },
			who: {
				ms: 'Untuk anda yang ada team jualan, CS atau lebih dari satu nombor.',
				en: 'For you if you have a sales team, CS staff or more than one number.'
			}
		},
		{
			code: '35OFF',
			planId: '351bd8cb-5993-442d-9acb-c71b920c4c32',
			percent: 35,
			pkg: '5 WA',
			normal: 1499,
			featured: true,
			badge: { ms: 'JIMAT PALING BANYAK', en: 'BIGGEST SAVING' },
			who: {
				ms: 'Untuk HQ, agensi dan perniagaan yang urus banyak nombor serentak.',
				en: 'For HQs, agencies and businesses running many numbers at once.'
			}
		}
	];

	// Opens the portal checkout with the plan selected and the coupon applied
	const checkoutUrl = (c: Coupon) => `${CHECKOUT_URL}?planid=${c.planId}&coupons=${c.code}`;
	const priceAfter = (c: Coupon) => Math.round(c.normal * (100 - c.percent)) / 100;
	const perMonth = (c: Coupon) => (priceAfter(c) / 12).toFixed(2);
	const rm = (n: number) => n.toFixed(2).replace(/\.00$/, '');

	let copied = $state('');

	function copy(ms: string, en: string): string {
		return locale.current === 'en' ? en : ms;
	}

	async function copyCode(code: string) {
		try {
			await navigator.clipboard.writeText(code);
		} catch {
			// Clipboard can be blocked; the code is still visible on the card
		}
		copied = code;
		trackCtaClick({ ctaName: `copy_coupon_${code}`, ctaLocation: 'year_end_sales_coupons' });
		setTimeout(() => {
			if (copied === code) copied = '';
		}, 2000);
	}

	function onCheckout(code: string) {
		trackCtaClick({ ctaName: `checkout_${code}`, ctaLocation: 'year_end_sales_coupons' });
	}

	onMount(() => {
		trackViewContent({
			contentCategory: 'promo',
			contentName: 'Wajom Year End Sales',
			contentIds: coupons.map((c) => c.code)
		});
	});

	// Same flow wording as the /course MCP section
	const mcpSteps = [
		{
			t: { ms: 'Anda cakap', en: 'You speak' },
			d: { ms: 'Hantar voice note dalam ChatGPT, guna bahasa harian. Macam beri arahan kepada staf.', en: 'Send a voice note in ChatGPT, in everyday language. Just like briefing a staff member.' }
		},
		{
			t: { ms: 'AI faham dan tulis', en: 'AI understands and writes' },
			d: { ms: 'ChatGPT susun copywriting, urutan mesej dan jadual yang anda minta.', en: 'ChatGPT drafts the copy, the message sequence and the schedule you asked for.' }
		},
		{
			t: { ms: 'MCP buat setting dalam Wajom', en: 'MCP does the setup in Wajom' },
			d: { ms: 'Melalui MCP, semuanya terus masuk ke akaun Wajom anda sebagai draf. Tiada copy-paste.', en: 'Through MCP, everything goes straight into your Wajom account as a draft. No copy-paste.' }
		},
		{
			t: { ms: 'Anda semak, tekan Aktif', en: 'You review, press Active' },
			d: { ms: 'Keputusan tetap di tangan anda. Tiada apa dihantar sebelum anda aktifkan.', en: 'The decision stays with you. Nothing is sent until you activate it.' }
		}
	];

	const faqs = [
		{
			q: { ms: 'Kupon ini boleh guna untuk pakej bulanan?', en: 'Can I use these coupons on a monthly plan?' },
			a: {
				ms: 'Tidak. Semua kupon Year End Sales hanya untuk pakej Yearly: 20OFF untuk Yearly 1 WA, 25OFF untuk Yearly 3 WA dan 35OFF untuk Yearly 5 WA.',
				en: 'No. All Year End Sales coupons are for Yearly plans only: 20OFF for Yearly 1 WA, 25OFF for Yearly 3 WA and 35OFF for Yearly 5 WA.'
			}
		},
		{
			q: { ms: 'Apa itu MCP? Saya perlu tahu coding?', en: 'What is MCP? Do I need to code?' },
			a: {
				ms: 'Tak perlu. MCP cuma jambatan antara ChatGPT dan akaun Wajom anda. Setting sekali, lepas tu anda cuma bercakap atau hantar voice note, dan ChatGPT buat setting dalam Wajom sebagai draf untuk anda semak.',
				en: 'No. MCP is simply the bridge between ChatGPT and your Wajom account. Set it up once, then you just talk or send a voice note, and ChatGPT sets things up in Wajom as a draft for you to review.'
			}
		},
		{
			q: { ms: 'Bila promosi ini tamat?', en: 'When does this promo end?' },
			a: {
				ms: '1 Januari 2027, jam 11:59 malam waktu Malaysia. Selepas itu kupon tidak lagi sah.',
				en: '1 January 2027 at 11:59 PM Malaysia time. After that the coupons are no longer valid.'
			}
		},
		{
			q: { ms: 'Macam mana kalau saya rasa Wajom tak sesuai?', en: 'What if Wajom turns out not to fit me?' },
			a: {
				ms: 'Anda dilindungi Jaminan Pulangan Wang 30 Hari. Hubungi kami dalam tempoh 30 hari untuk bayaran balik penuh pelan langganan anda.',
				en: 'You are covered by our 30-Day Money-Back Guarantee. Contact us within 30 days for a full refund of your plan.'
			}
		},
		{
			q: { ms: 'Saya belum pernah guna Wajom. Boleh cuba dulu?', en: 'I have never used Wajom. Can I try it first?' },
			a: {
				ms: 'Boleh. Trial Percuma RM0 tanpa had masa: 100 mesej, 10 auto reply dan 11,000 AI token. Tapi kupon ini tamat 1 Jan 2027, jadi jangan tunggu terlalu lama.',
				en: 'Yes. The RM0 Free Trial has no time limit: 100 messages, 10 auto replies and 11,000 AI tokens. But these coupons end on 1 Jan 2027, so do not wait too long.'
			}
		}
	];
</script>

<SEO
	title="Year End Sales Wajom! — Jimat Sehingga 35% Pakej Yearly"
	description="Kupon Year End Sales Wajom!: 20OFF (20% Yearly 1 WA), 25OFF (25% Yearly 3 WA), 35OFF (35% Yearly 5 WA). Tamat 1 Januari 2027."
	keywords="wajom year end sales, kupon wajom, promosi wajom, diskaun whatsapp automation, wajom yearly"
	canonical="https://wajom.co/year-end-sales"
	ogImageAlt="Wajom Year End Sales"
/>

<!-- Hero -->
<section class="yes-hero">
	<div class="wrap hero-wrap">
		<span class="eyebrow-pill">YEAR END SALES · {copy('TAMAT 1 JAN 2027', 'ENDS 1 JAN 2027')}</span>
		<h1 class="hero-heading">
			{copy('Tahun depan, berhenti balas WhatsApp', 'Next year, stop answering WhatsApp')}
			<em>{copy('satu demi satu.', 'one chat at a time.')}</em>
		</h1>
		<p class="hero-subtext">
			{copy(
				'Penat copy-paste jawapan sama sampai tengah malam? Risau lead yang dah tanya harga terus senyap sebab anda lambat reply? Di 2027, anda cuma hantar satu voice note ke ChatGPT. Melalui MCP, ia tulis mesej dan buat setting follow-up terus dalam Wajom anda. Jimat sehingga 35% bila langgan setahun.',
				'Tired of copy-pasting the same answers until midnight? Worried that leads who asked for the price go quiet because you replied too late? In 2027, you just send one voice note to ChatGPT. Through MCP, it writes the messages and sets up your follow-ups right inside Wajom. Save up to 35% on a yearly plan.'
			)}
		</p>

		<div class="hero-countdown">
			<Countdown endDate={END_DATE} label={copy('KUPON TAMAT DALAM', 'COUPONS END IN')} />
		</div>

		<a class="hero-cta" href="#kupon" onclick={() => trackCtaClick({ ctaName: 'hero_see_coupons', ctaLocation: 'year_end_sales_hero' })}>
			{copy('Pilih Kupon Saya', 'Pick My Coupon')} ↓
		</a>
	</div>
</section>

<!-- Pain -->
<section class="pain-section">
	<div class="wrap">
		<div class="section-title-block">
			<h2>{copy('Kenal situasi ni?', 'Sound familiar?')}</h2>
			<p>{copy('Kalau satu pun kena dengan anda, 2026 dah cukup penat. Jangan bawa masalah sama ke tahun depan.', 'If even one of these is you, 2026 was tiring enough. Do not carry the same problem into next year.')}</p>
		</div>

		<div class="pain-grid">
			<div class="pain-card">
				<span class="pain-tag">{copy('SEBELUM', 'BEFORE')}</span>
				<h3>{copy('Telefon tak berhenti berbunyi', 'Your phone never stops buzzing')}</h3>
				<p>{copy('Soalan sama, berulang kali: "Harga berapa?", "Ada stok?". Anda jawab sampai lewat malam, dan masa untuk keluarga hilang.', 'The same questions again and again: "How much?", "In stock?". You answer late into the night, and family time disappears.')}</p>
				<div class="pain-fix">
					<span class="fix-tag">{copy('SELEPAS', 'AFTER')}</span>
					{copy('Auto Reply & AI Chatbot jawab soalan biasa, 24 jam, walaupun anda tidur.', 'Auto Reply & AI Chatbot answer the usual questions, 24 hours, even while you sleep.')}
				</div>
			</div>

			<div class="pain-card">
				<span class="pain-tag">{copy('SEBELUM', 'BEFORE')}</span>
				<h3>{copy('Nak setting follow-up, tapi tak sempat', 'You want follow-ups set up, but never get to it')}</h3>
				<p>{copy('Tulis mesej, cari menu, set jadual, ulang untuk setiap mesej. Akhirnya tertangguh, dan prospek yang berminat beli dengan orang lain.', 'Write the message, find the menu, set the schedule, repeat for every message. It keeps getting postponed, and interested prospects buy elsewhere.')}</p>
				<div class="pain-fix">
					<span class="fix-tag">{copy('SELEPAS', 'AFTER')}</span>
					{copy('Satu voice note ke ChatGPT. Melalui MCP, Smart Campaign follow-up siap dalam Wajom sebagai draf.', 'One voice note to ChatGPT. Through MCP, your follow-up Smart Campaign is ready in Wajom as a draft.')}
				</div>
			</div>

			<div class="pain-card">
				<span class="pain-tag">{copy('SEBELUM', 'BEFORE')}</span>
				<h3>{copy('Promosi hujung tahun, hantar manual', 'Year-end promos, sent by hand')}</h3>
				<p>{copy('Nak umum promosi, tapi kena hantar satu-satu ke ratusan contact. Separuh hari habis, jari pun lenguh.', 'You want to announce a promo, but have to send it one by one to hundreds of contacts. Half a day gone, sore fingers too.')}</p>
				<div class="pain-fix">
					<span class="fix-tag">{copy('SELEPAS', 'AFTER')}</span>
					{copy('Bulk Broadcast hantar ke chat peribadi dan group WhatsApp sekaligus.', 'Bulk Broadcast sends to personal chats and WhatsApp groups in one go.')}
				</div>
			</div>
		</div>
	</div>
</section>

<!-- MCP -->
<section class="mcp-section">
	<div class="wrap">
		<div class="section-title-block">
			<span class="eyebrow-pill">{copy('KENAPA 2027 LAIN · MCP', 'WHY 2027 IS DIFFERENT · MCP')}</span>
			<h2>{copy('AI bukan lagi sekadar beri idea.', 'AI no longer just gives ideas.')} <em>{copy('Ia buat kerja.', 'It does the work.')}</em></h2>
			<p>{copy('Dulu, AI beri cadangan dan anda yang kena copy-paste, cari menu, set jadual. MCP ialah jambatan yang membenarkan ChatGPT bekerja terus dalam akaun Wajom anda. Anda bercakap, ia yang klik.', 'Before, AI gave suggestions and you still had to copy-paste, hunt menus and set schedules. MCP is the bridge that lets ChatGPT work directly in your Wajom account. You talk, it does the clicking.')}</p>
		</div>

		<ol class="mcp-flow">
			{#each mcpSteps as s, i (s.t.en)}
				<li>
					<span class="step-num">0{i + 1}</span>
					<h3>{copy(s.t.ms, s.t.en)}</h3>
					<p>{copy(s.d.ms, s.d.en)}</p>
				</li>
			{/each}
		</ol>

		<p class="mcp-close">
			{copy('Langgan setahun, dan AI ini bekerja untuk anda sepanjang 2027 dengan harga Year End Sales.', 'Subscribe for a year, and this AI works for you all through 2027 at the Year End Sales price.')}
		</p>
	</div>
</section>

<!-- Coupons -->
<section class="coupon-section" id="kupon">
	<div class="wrap">
		<div class="section-title-block">
			<span class="eyebrow-pill gold">{copy('KUPON YEAR END SALES', 'YEAR END SALES COUPONS')}</span>
			<h2>{copy('Pilih kupon yang sesuai dengan', 'Pick the coupon that fits')} <em>{copy('perniagaan anda.', 'your business.')}</em></h2>
			<p>{copy('Klik Checkout sahaja. Pakej Yearly dan kupon terus dimasukkan untuk anda.', 'Just click Checkout. Your Yearly plan and coupon are filled in for you.')}</p>
		</div>

		<div class="coupon-grid">
			{#each coupons as c (c.code)}
				<article class="coupon-card {c.featured ? 'featured' : ''}">
					{#if c.badge}
						<span class="coupon-badge">{copy(c.badge.ms, c.badge.en)}</span>
					{/if}

					<div class="coupon-top">
						<span class="coupon-percent">{c.percent}%<small>OFF</small></span>
						<span class="coupon-pkg">Yearly {c.pkg}</span>
					</div>

					<p class="coupon-who">{copy(c.who.ms, c.who.en)}</p>

					<div class="coupon-price">
						<span class="was">RM{rm(c.normal)}</span>
						<span class="now">RM{rm(priceAfter(c))}<small>/{copy('tahun', 'year')}</small></span>
						<span class="per-month">{copy('Cuma', 'Only')} RM{perMonth(c)} / {copy('bulan', 'month')} · {copy('jimat', 'save')} RM{rm(c.normal - priceAfter(c))}</span>
					</div>

					<button type="button" class="code-box" onclick={() => copyCode(c.code)} aria-label={copy(`Salin kod ${c.code}`, `Copy code ${c.code}`)}>
						<span class="code">{c.code}</span>
						<span class="code-action">{copied === c.code ? copy('Disalin ✓', 'Copied ✓') : copy('Salin', 'Copy')}</span>
					</button>

					<a
						class="coupon-cta {c.featured ? 'primary' : 'secondary'}"
						href={checkoutUrl(c)}
						target="_blank"
						rel="noopener"
						onclick={() => onCheckout(c.code)}
					>
						{copy(`Checkout Yearly ${c.pkg}`, `Checkout Yearly ${c.pkg}`)} →
					</a>
				</article>
			{/each}
		</div>

		<p class="coupon-note">
			{copy('* Kupon hanya sah untuk pakej yang dinyatakan dan tamat 1 Januari 2027, 11:59 malam (MYT).', '* Coupons are valid only for the stated plan and end on 1 January 2027, 11:59 PM (MYT).')}
		</p>
	</div>
</section>

<!-- How to redeem -->
<section class="steps-section">
	<div class="wrap">
		<div class="section-title-block">
			<h2>{copy('Guna kupon dalam 3 langkah', 'Use your coupon in 3 steps')}</h2>
		</div>
		<ol class="steps-grid">
			<li>
				<span class="step-num">01</span>
				<h3>{copy('Pilih kupon', 'Pick a coupon')}</h3>
				<p>{copy('Pilih 1 WA, 3 WA atau 5 WA ikut bilangan nombor WhatsApp perniagaan anda.', 'Choose 1 WA, 3 WA or 5 WA to match how many business WhatsApp numbers you have.')}</p>
			</li>
			<li>
				<span class="step-num">02</span>
				<h3>{copy('Klik Checkout', 'Click Checkout')}</h3>
				<p>{copy('Pakej Yearly sudah dipilih dan harga sudah ditolak kupon. Tak perlu salin atau tampal kod.', 'The Yearly plan is already selected and the coupon already taken off the price. No code to copy or paste.')}</p>
			</li>
			<li>
				<span class="step-num">03</span>
				<h3>{copy('Isi maklumat & bayar', 'Fill in your details & pay')}</h3>
				<p>{copy('Masukkan nama, nombor WhatsApp dan email, kemudian teruskan ke bayaran.', 'Enter your name, WhatsApp number and email, then continue to payment.')}</p>
			</li>
		</ol>
	</div>
</section>

<!-- Why yearly -->
<section class="yearly-section">
	<div class="wrap">
		<div class="yearly-card">
			<div class="yearly-copy">
				<h2>{copy('Bayar sekali.', 'Pay once.')} <em>{copy('Lupakan bil bulanan setahun.', 'Forget monthly bills for a year.')}</em></h2>
				<p>{copy('Tiada lagi peringatan bayaran setiap bulan, tiada risiko akaun terhenti di tengah kempen. Anda fokus jual, sementara WhatsApp dan AI melalui MCP terus bekerja dalam Wajom sepanjang 2027.', 'No more monthly payment reminders, no risk of your account stopping mid-campaign. You focus on selling while WhatsApp and AI through MCP keep working inside Wajom through 2027.')}</p>
			</div>
			<div class="yearly-compare">
				<div class="compare-row muted">
					<span>{copy('5 WA bulanan × 12', '5 WA monthly × 12')}</span>
					<strong>RM1788</strong>
				</div>
				<div class="compare-row muted">
					<span>{copy('5 WA Yearly (harga biasa)', '5 WA Yearly (normal price)')}</span>
					<strong>RM1499</strong>
				</div>
				<div class="compare-row highlight">
					<span>{copy('5 WA Yearly + kupon 35OFF', '5 WA Yearly + 35OFF coupon')}</span>
					<strong>RM974.35</strong>
				</div>
				<p class="compare-foot">{copy('Jimat RM813.65 berbanding bayar bulanan.', 'Save RM813.65 compared to paying monthly.')}</p>
			</div>
		</div>
	</div>
</section>

<!-- Guarantee -->
<section class="guarantee-section">
	<div class="wrap">
		<div class="guarantee-inner">
			<div class="g-icon-wrapper">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
			</div>
			<h3>{copy('Takut menyesal? Anda dilindungi 30 hari.', 'Afraid of regretting it? You are covered for 30 days.')}</h3>
			<p>
				{copy('Kalau dalam 30 hari Wajom! tidak membantu perniagaan anda, hubungi kami untuk pulangan wang penuh pelan langganan, tanpa perlu beri sebab.', 'If Wajom does not help your business within 30 days, contact us for a full refund of your plan, no reason needed.')}
				<a class="g-policy-link" href="/refund-policy">{copy('Baca Polisi Bayaran Balik', 'Read the Refund Policy')} →</a>
			</p>
		</div>
	</div>
</section>

<!-- FAQ -->
<section class="faq-section">
	<div class="wrap faq-wrap">
		<h2>{copy('Soalan lazim', 'FAQ')}</h2>
		{#each faqs as f (f.q.en)}
			<details class="faq-item">
				<summary>{copy(f.q.ms, f.q.en)}</summary>
				<p>{copy(f.a.ms, f.a.en)}</p>
			</details>
		{/each}
	</div>
</section>

<!-- Final CTA -->
<section class="final-section">
	<div class="wrap">
		<div class="final-card">
			<h2>{copy('2027 boleh jadi tahun anda', '2027 can be the year you')} <em>{copy('tak kejar chat lagi.', 'stop chasing chats.')}</em></h2>
			<p>{copy('Anda cakap, AI buat setting dalam Wajom. Kupon tamat 1 Januari 2027, lepas tu harga kembali normal.', 'You talk, AI does the setup in Wajom. Coupons end on 1 January 2027, then prices go back to normal.')}</p>
			<a class="hero-cta" href="#kupon" onclick={() => trackCtaClick({ ctaName: 'final_see_coupons', ctaLocation: 'year_end_sales_final' })}>
				{copy('Ambil Kupon Sekarang', 'Grab a Coupon Now')} ↑
			</a>
		</div>
	</div>
</section>

<style>
	section {
		padding: clamp(40px, 6vw, 72px) 0;
	}

	.yes-hero {
		padding: clamp(56px, 8vw, 96px) 0 clamp(32px, 5vw, 56px);
	}

	.hero-wrap {
		text-align: center;
	}

	.eyebrow-pill {
		font-family: var(--mono);
		font-size: 0.75rem;
		color: var(--emerald-2);
		background: var(--emerald-dim);
		border: 1px solid rgba(78, 194, 148, 0.25);
		padding: 5px 14px;
		border-radius: var(--r-pill);
		display: inline-block;
		margin-bottom: 16px;
		letter-spacing: 0.04em;
	}

	.eyebrow-pill.gold {
		color: var(--gold-2);
		background: rgba(212, 175, 55, 0.1);
		border-color: rgba(212, 175, 55, 0.3);
	}

	.hero-heading {
		font-family: var(--serif);
		font-size: clamp(2.2rem, 5vw, 3.8rem);
		font-weight: 600;
		color: var(--ink);
		margin: 0 auto 18px;
		line-height: 1.1;
		max-width: 18ch;
	}

	h1 em,
	h2 em {
		font-family: var(--accent-serif);
		color: var(--emerald-2);
		font-style: italic;
		font-weight: 500;
	}

	.hero-subtext {
		color: var(--ink-2);
		font-size: 1.08rem;
		max-width: 64ch;
		margin: 0 auto 28px;
		line-height: 1.65;
	}

	.hero-countdown {
		margin-bottom: 28px;
	}

	.hero-cta {
		display: inline-block;
		background: var(--gold);
		color: var(--cta-ink);
		font-weight: 700;
		padding: 14px 32px;
		border-radius: var(--r-pill);
		text-decoration: none;
		box-shadow: 0 10px 30px -10px var(--gold-glow);
		transition: background 0.2s, transform 0.2s;
	}

	.hero-cta:hover {
		background: var(--gold-2);
		transform: translateY(-1px);
	}

	.section-title-block {
		text-align: center;
		max-width: 680px;
		margin: 0 auto 36px;
	}

	.section-title-block h2,
	.faq-wrap h2,
	.final-card h2,
	.yearly-copy h2 {
		font-family: var(--serif);
		font-size: clamp(1.7rem, 3.4vw, 2.5rem);
		font-weight: 600;
		color: var(--ink);
		margin: 0 0 12px;
		line-height: 1.15;
	}

	.section-title-block p {
		color: var(--ink-2);
		line-height: 1.6;
		margin: 0;
	}

	/* Pain */
	.pain-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 18px;
	}

	.pain-card {
		background: var(--bg-2);
		border: 1px solid var(--rule-2);
		border-radius: var(--r-lg);
		padding: 24px;
		display: flex;
		flex-direction: column;
	}

	.pain-tag,
	.fix-tag {
		font-family: var(--mono);
		font-size: 0.68rem;
		letter-spacing: 0.06em;
		font-weight: 700;
		align-self: flex-start;
		padding: 3px 10px;
		border-radius: var(--r-pill);
	}

	.pain-tag {
		color: var(--ruby);
		background: var(--ruby-glow);
		margin-bottom: 14px;
	}

	.fix-tag {
		color: var(--emerald-2);
		background: rgba(55, 159, 118, 0.15);
		display: inline-block;
		margin-bottom: 8px;
	}

	.pain-card h3 {
		font-family: var(--serif);
		font-size: 1.2rem;
		color: var(--ink);
		margin: 0 0 8px;
	}

	.pain-card p {
		color: var(--ink-2);
		line-height: 1.6;
		margin: 0 0 18px;
		flex-grow: 1;
	}

	.pain-fix {
		border-top: 1px dashed var(--rule-2);
		padding-top: 14px;
		color: var(--ink);
		font-size: 0.95rem;
		line-height: 1.55;
	}

	/* MCP */
	.mcp-flow {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}

	.mcp-flow li {
		background: var(--bg-2);
		border: 1px solid var(--rule-2);
		border-radius: var(--r-lg);
		padding: 22px;
	}

	.mcp-flow li:nth-child(3) {
		border-color: var(--emerald);
		box-shadow: 0 16px 40px -24px var(--emerald-glow);
	}

	.mcp-flow h3 {
		font-family: var(--serif);
		color: var(--ink);
		font-size: 1.1rem;
		margin: 8px 0 6px;
	}

	.mcp-flow p {
		color: var(--ink-2);
		line-height: 1.6;
		margin: 0;
		font-size: 0.95rem;
	}

	.mcp-close {
		text-align: center;
		color: var(--ink);
		font-family: var(--serif);
		font-size: clamp(1.1rem, 2vw, 1.35rem);
		margin: 28px auto 0;
		max-width: 52ch;
	}

	/* Coupons */
	.coupon-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
		align-items: stretch;
	}

	.coupon-card {
		position: relative;
		background: var(--bg-2);
		border: 1px solid var(--rule-2);
		border-radius: var(--r-lg);
		padding: 28px 24px 24px;
		display: flex;
		flex-direction: column;
		gap: 16px;
		backdrop-filter: blur(12px) saturate(140%);
	}

	.coupon-card.featured {
		border-color: var(--gold);
		box-shadow: 0 20px 50px -24px var(--gold-glow);
	}

	.coupon-badge {
		position: absolute;
		top: -12px;
		left: 24px;
		font-family: var(--mono);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		background: var(--bg-3);
		color: var(--emerald-2);
		border: 1px solid var(--rule-2);
		padding: 4px 12px;
		border-radius: var(--r-pill);
	}

	.featured .coupon-badge {
		background: var(--gold);
		color: var(--cta-ink);
		border-color: var(--gold);
	}

	.coupon-top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 12px;
	}

	.coupon-percent {
		font-family: var(--serif);
		font-size: 3rem;
		font-weight: 700;
		color: var(--ink);
		line-height: 1;
	}

	.featured .coupon-percent {
		color: var(--gold-2);
	}

	.coupon-percent small {
		font-size: 0.9rem;
		margin-left: 4px;
		color: var(--ink-3);
		font-family: var(--mono);
	}

	.coupon-pkg {
		font-family: var(--mono);
		font-size: 0.8rem;
		color: var(--emerald-2);
		background: var(--emerald-dim);
		padding: 4px 10px;
		border-radius: var(--r-pill);
		white-space: nowrap;
	}

	.coupon-who {
		color: var(--ink-2);
		line-height: 1.55;
		margin: 0;
		flex-grow: 1;
	}

	.coupon-price {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.coupon-price .was {
		color: var(--ink-3);
		text-decoration: line-through;
		font-size: 0.95rem;
	}

	.coupon-price .now {
		font-family: var(--serif);
		font-size: 2rem;
		font-weight: 700;
		color: var(--ink);
	}

	.coupon-price .now small {
		font-size: 0.9rem;
		color: var(--ink-3);
		font-weight: 500;
	}

	.coupon-price .per-month {
		font-size: 0.85rem;
		color: var(--emerald-2);
	}

	.code-box {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		background: var(--bg-3);
		border: 1.5px dashed var(--rule-2);
		border-radius: var(--r-md);
		padding: 12px 16px;
		cursor: pointer;
		color: var(--ink);
		transition: border-color 0.2s;
	}

	.code-box:hover {
		border-color: var(--emerald);
	}

	.code {
		font-family: var(--mono);
		font-size: 1.3rem;
		font-weight: 800;
		letter-spacing: 0.06em;
	}

	.code-action {
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--emerald-2);
	}

	.coupon-cta {
		display: block;
		text-align: center;
		font-weight: 700;
		padding: 13px 18px;
		border-radius: var(--r-pill);
		text-decoration: none;
		transition: background 0.2s, border-color 0.2s;
	}

	.coupon-cta.primary {
		background: var(--gold);
		color: var(--cta-ink);
	}

	.coupon-cta.primary:hover {
		background: var(--gold-2);
	}

	.coupon-cta.secondary {
		border: 1px solid var(--rule-2);
		color: var(--ink);
	}

	.coupon-cta.secondary:hover {
		border-color: var(--emerald);
	}

	.coupon-note {
		text-align: center;
		color: var(--ink-3);
		font-size: 0.82rem;
		margin: 22px 0 0;
	}

	/* Steps */
	.steps-grid {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 18px;
	}

	.steps-grid li {
		border-top: 1px solid var(--rule-2);
		padding-top: 18px;
	}

	.step-num {
		font-family: var(--mono);
		color: var(--gold-2);
		font-weight: 700;
	}

	.steps-grid h3 {
		font-family: var(--serif);
		color: var(--ink);
		font-size: 1.15rem;
		margin: 8px 0 6px;
	}

	.steps-grid p {
		color: var(--ink-2);
		line-height: 1.6;
		margin: 0;
	}

	/* Yearly */
	.yearly-card {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: 32px;
		align-items: center;
		background: var(--bg-2);
		border: 1px solid var(--rule-2);
		border-radius: var(--r-lg);
		padding: clamp(24px, 4vw, 44px);
	}

	.yearly-copy p {
		color: var(--ink-2);
		line-height: 1.65;
		margin: 0;
	}

	.compare-row {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 12px 0;
		border-bottom: 1px solid var(--rule);
		color: var(--ink-2);
	}

	.compare-row.muted strong {
		color: var(--ink-3);
		text-decoration: line-through;
	}

	.compare-row.highlight {
		color: var(--ink);
		border-bottom: none;
	}

	.compare-row.highlight strong {
		color: var(--gold-2);
		font-size: 1.2rem;
	}

	.compare-foot {
		color: var(--emerald-2);
		font-size: 0.9rem;
		margin: 6px 0 0;
	}

	/* Guarantee */
	.guarantee-inner {
		text-align: center;
		max-width: 680px;
		margin: 0 auto;
	}

	.g-icon-wrapper {
		width: 52px;
		height: 52px;
		margin: 0 auto 14px;
		color: var(--emerald-2);
	}

	.guarantee-inner h3 {
		font-family: var(--serif);
		font-size: 1.5rem;
		color: var(--ink);
		margin: 0 0 10px;
	}

	.guarantee-inner p {
		color: var(--ink-2);
		line-height: 1.65;
		margin: 0;
	}

	.g-policy-link {
		color: var(--emerald-2);
		display: inline-block;
		margin-top: 6px;
	}

	/* FAQ */
	.faq-wrap {
		max-width: 760px;
	}

	.faq-wrap h2 {
		text-align: center;
		margin-bottom: 24px;
	}

	.faq-item {
		border-bottom: 1px solid var(--rule-2);
		padding: 16px 0;
	}

	.faq-item summary {
		cursor: pointer;
		color: var(--ink);
		font-weight: 600;
		font-size: 1.02rem;
	}

	.faq-item p {
		color: var(--ink-2);
		line-height: 1.65;
		margin: 10px 0 0;
	}

	/* Final */
	.final-card {
		text-align: center;
		background: linear-gradient(180deg, rgba(212, 175, 55, 0.08), transparent);
		border: 1px solid var(--rule-2);
		border-radius: var(--r-lg);
		padding: clamp(32px, 5vw, 56px) 24px;
	}

	.final-card p {
		color: var(--ink-2);
		margin: 0 0 24px;
	}

	@media (max-width: 1000px) {
		.mcp-flow {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 600px) {
		.mcp-flow {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 900px) {
		.pain-grid,
		.coupon-grid,
		.steps-grid,
		.yearly-card {
			grid-template-columns: 1fr;
		}

		.coupon-grid {
			gap: 28px;
		}
	}
</style>
