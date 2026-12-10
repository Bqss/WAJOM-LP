<script lang="ts">
	import { onMount } from 'svelte';
	import { copy, say, type Pair } from './copy';

	interface Moment {
		time: string;
		tag: Pair;
		quote: Pair;
		after: Pair;
		sky: [string, string];
		unread: number;
		row: { name: Pair; text: Pair; badge: string; initials: string };
	}

	// Order follows the clock. Copy comes from the six everyday scenes; times are illustrative.
	const moments: Moment[] = [
		{
			time: '07:30',
			tag: ['Setiap pagi', 'Every morning'],
			quote: ['Peringatan sama, copy-paste ke lima group. Satu per satu.', 'The same reminder, pasted into five groups. One by one.'],
			after: ['Satu group tertinggal. Petang nanti ahli group itu tanya soalan sama, berulang kali.', 'One group gets missed. By afternoon its members are asking the same question again and again.'],
			sky: ['#8c4a4a', '#1c3434'],
			unread: 2,
			row: { name: ['Group pelanggan 5', 'Customer group 5'], text: ['Peringatan pagi belum dihantar', 'Morning reminder not sent'], badge: '!', initials: 'G5' }
		},
		{
			time: '09:10',
			tag: ['Soal percaya', 'A question of trust'],
			quote: ['“Boleh saya semak dulu perniagaan ni berdaftar ke tak?”', '“Can I check first that your business is registered?”'],
			after: ['Anda jawab sambil layan lima chat lain, dan terlupa hantar cara semaknya.', 'You reply while handling five other chats, and forget to send how to check.'],
			sky: ['#24706a', '#123330'],
			unread: 7,
			row: { name: ['Prospek · Encik Rahim', 'Prospect · Encik Rahim'], text: ['Perniagaan ni berdaftar ke tak?', 'Is your business registered?'], badge: '5', initials: 'ER' }
		},
		{
			time: '13:15',
			tag: ['Setiap minggu', 'Every week'],
			quote: ['“Beli sendiri online lagi murah, kan?”', '“I can just buy it cheaper online, right?”'],
			after: ['Anda tahu nilai anda lebih daripada harga. Siapa ada masa nak terangkan kepada setiap orang?', 'You know you offer more than a price. Who has time to explain that to every person?'],
			sky: ['#2a6a8c', '#14303f'],
			unread: 9,
			row: { name: ['Prospek · Kak Lina', 'Prospect · Kak Lina'], text: ['Online lagi murah, kan?', 'Cheaper online, right?'], badge: '2', initials: 'KL' }
		},
		{
			time: '17:30',
			tag: ['Rancangan tiba-tiba berubah', 'Plans suddenly change'],
			quote: ['40 pelanggan WhatsApp anda serentak.', '40 customers message you at once.'],
			after: ['Admin cuma seorang. Setiap minit tanpa jawapan menambah panik.', 'You have just one admin. Every minute without an answer adds to the panic.'],
			sky: ['#98512a', '#34222a'],
			unread: 49,
			row: { name: ['40 pelanggan', '40 customers'], text: ['Jadi ke tak esok?', 'Is tomorrow still on?'], badge: '40', initials: '40' }
		},
		{
			time: '21:00',
			tag: ['Hujung bulan', 'End of the month'],
			quote: ['Modal dah keluar. Slot masih kosong.', 'The money is spent. The slots are still empty.'],
			after: ['Prospek yang tanya minggu lepas belum disapa semula, dan anda tak ingat siapa.', 'Last week’s enquiries were never followed up, and you cannot remember who they were.'],
			sky: ['#33356b', '#12142a'],
			unread: 52,
			row: { name: ['Prospek minggu lepas', 'Last week’s prospect'], text: ['Masih ada slot?', 'Any slots left?'], badge: '3', initials: '?' }
		},
		{
			time: '23:42',
			tag: ['Anda dah nak tidur', 'You are about to sleep'],
			quote: ['Prospek tanya harga. Anda balas esok pagi.', 'A prospect asks your price. You reply the next morning.'],
			after: ['Dua tanda biru, tapi tiada balasan sampai sekarang.', 'Two blue ticks, but still no reply.'],
			sky: ['#1b2140', '#05070f'],
			unread: 53,
			row: { name: ['Prospek baharu', 'New prospect'], text: ['Berapa harga ya?', 'How much is it?'], badge: '1', initials: 'PB' }
		}
	];

	// The other four of the five groups, already sent by hand before the story starts.
	const sentGroups = [4, 3, 2, 1];

	let active = $state(0);
	let steps: HTMLElement;
	const now = $derived(moments[active]);
	const dayShare = $derived.by(() => {
		const [h, m] = now.time.split(':').map(Number);
		return (h * 60 + m) / 1440;
	});

	onMount(() => {
		if (!('IntersectionObserver' in window)) return;
		const narrow = window.matchMedia('(max-width: 880px)');
		let io: IntersectionObserver;
		function observe() {
			io?.disconnect();
			// A thin trigger line: below the sticky stage on phones, mid-screen on desktop.
			io = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						if (entry.isIntersecting) active = Number((entry.target as HTMLElement).dataset.i);
					}
				},
				{ rootMargin: narrow.matches ? '-76% 0px -23% 0px' : '-55% 0px -44% 0px' }
			);
			steps.querySelectorAll('[data-i]').forEach((el) => io.observe(el));
		}
		observe();
		narrow.addEventListener('change', observe);
		return () => {
			io.disconnect();
			narrow.removeEventListener('change', observe);
		};
	});
</script>

<section class="day" id="mechanism" aria-labelledby="day-title">
	<div class="wrap">
		<header class="intro">
			<p class="cs-stamp">{copy('Satu hari di WhatsApp anda', 'One day on your WhatsApp')}</p>
			<h2 id="day-title" class="cs-h2">{copy('Kira berapa kali hari anda ', 'Count how often your day gets ')}<em>{copy('terhenti.', 'interrupted.')}</em></h2>
		</header>

		<div class="story">
			<div class="stage" aria-hidden="true">
				<div class="sky">
					{#each moments as m, i}
						<span style="background: linear-gradient(165deg, {m.sky[0]}, {m.sky[1]} 70%)" class:on={i === active}></span>
					{/each}
				</div>
				<div class="stage-inner">
					<div class="clock">
						<strong>{now.time}</strong>
						<div class="unread">
							{#key now.unread}<b>{now.unread}</b>{/key}
							<span>{copy('belum dibaca', 'unread')}</span>
						</div>
					</div>
					<div class="track" style="--t: {dayShare}"><i></i></div>
					<ul class="inbox">
						{#each moments.map((m, i) => ({ m, i })).reverse() as { m, i } (m.time)}
							<li class:shown={i <= active} class:fresh={i === active}>
								<div>
									<div class="row">
										<span class="avatar">{m.row.initials}</span>
										<span class="row-text"><strong>{say(m.row.name)}</strong><span>{say(m.row.text)}</span></span>
										<span class="row-side"><time>{m.time}</time><b>{m.row.badge}</b></span>
									</div>
								</div>
							</li>
						{/each}
						{#each sentGroups as n}
							<li class="shown">
								<div>
									<div class="row sent">
										<span class="avatar">G{n}</span>
										<span class="row-text"><strong>{copy('Group pelanggan', 'Customer group')} {n}</strong><span>{copy('Anda: Selamat pagi semua…', 'You: Good morning, everyone…')}</span></span>
										<span class="row-side"><time>07:3{n - 1}</time><i>✓✓</i></span>
									</div>
								</div>
							</li>
						{/each}
					</ul>
					<span class="note">{copy('Ilustrasi', 'Illustration')}</span>
				</div>
			</div>

			<ol class="moments" bind:this={steps}>
				{#each moments as m, i}
					<li data-i={i} class:current={i === active}>
						<div class="moment">
							<p class="when"><time>{m.time}</time> <span>{say(m.tag)}</span></p>
							<h3>{say(m.quote)}</h3>
							<p class="after">{say(m.after)}</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>

		<div class="verdict">
			<p class="big">{copy('Terlalu banyak perbualan, ', 'Too many conversations, ')}<em>{copy('terlalu sedikit tangan.', 'too few hands.')}</em></p>
			<p>{copy('Anda tak perlu kerja lebih lama. Anda perlukan sistem yang terus menghantar dan menjawab bila anda sedang sibuk.', 'You do not need longer hours. You need a system that keeps sending and answering while you are busy.')}</p>
		</div>
	</div>
</section>

<style>
	.day { padding-block: clamp(72px, 9vw, 130px) clamp(64px, 8vw, 110px); }
	.intro { max-width: 820px; }
	.story { display: grid; gap: clamp(32px, 6vw, 96px); margin-top: 40px; }

	.stage {
		display: none;
		position: sticky;
		top: calc(var(--nav-h) + 20px);
		align-self: start;
		grid-column: 2;
		grid-row: 1;
		height: min(640px, calc(100svh - var(--nav-h) - 40px));
		overflow: hidden;
		border-radius: 28px;
		color: #fff;
		isolation: isolate;
	}
	.sky, .sky span { position: absolute; inset: 0; }
	.sky { z-index: -1; }
	.sky span { opacity: 0; transition: opacity 0.9s ease; }
	.sky span.on { opacity: 1; }
	.stage-inner { display: flex; flex-direction: column; height: 100%; padding: clamp(18px, 3vw, 34px); }
	.clock { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
	.clock strong { font-family: var(--serif); font-size: clamp(3.6rem, 8vw, 7rem); font-weight: 700; line-height: 0.85; letter-spacing: -0.055em; font-variant-numeric: tabular-nums; }
	.unread { display: grid; justify-items: end; gap: 4px; font-size: 0.72rem; color: rgba(255, 255, 255, 0.85); }
	.unread b { display: grid; place-items: center; min-width: 44px; height: 32px; padding-inline: 10px; border-radius: 99px; background: #25d366; color: #052814; font-size: 1.1rem; font-variant-numeric: tabular-nums; }
	.track { position: relative; height: 2px; flex: none; margin-block: 20px 18px; background: rgba(255, 255, 255, 0.22); }
	.track i { position: absolute; top: -5px; left: calc(var(--t) * (100% - 12px)); width: 12px; height: 12px; border-radius: 50%; background: #ffd873; box-shadow: 0 0 0 5px rgba(255, 216, 115, 0.2); transition: left 0.7s var(--ease-out); }
	.inbox { flex: 1; min-height: 0; margin: 0; padding: 0; overflow: hidden; list-style: none; -webkit-mask-image: linear-gradient(#000 78%, transparent); mask-image: linear-gradient(#000 78%, transparent); }
	.inbox li { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.55s var(--ease-out), opacity 0.35s ease; }
	.inbox li.shown { grid-template-rows: 1fr; opacity: 1; }
	.inbox li > div { overflow: hidden; }
	.row { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; align-items: center; gap: 11px; margin-bottom: 8px; padding: 11px 12px; border: 1px solid rgba(255, 255, 255, 0.09); border-radius: 15px; background: rgba(6, 12, 14, 0.5); transition: background-color 0.4s; }
	.fresh .row { background: rgba(4, 10, 12, 0.82); border-color: rgba(255, 255, 255, 0.28); }
	.avatar { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: rgba(255, 255, 255, 0.14); font-size: 0.78rem; font-weight: 700; }
	.row-text { display: grid; min-width: 0; line-height: 1.35; }
	.row-text strong { font-size: 0.86rem; }
	.row-text strong, .row-text span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.row-text span { font-size: 0.8rem; color: rgba(255, 255, 255, 0.78); }
	.row-side { display: grid; justify-items: end; gap: 4px; }
	.row-side time { font-size: 0.66rem; color: rgba(255, 255, 255, 0.7); font-variant-numeric: tabular-nums; }
	.row-side b { display: grid; place-items: center; min-width: 20px; height: 20px; padding-inline: 6px; border-radius: 99px; background: #25d366; color: #052814; font-size: 0.68rem; }
	.sent { opacity: 0.75; }
	.row-side i { color: #7fd4ff; font-size: 0.72rem; font-style: normal; letter-spacing: -0.2em; }
	.note { align-self: flex-end; margin-top: 6px; font-family: var(--mono); font-size: 0.66rem; color: rgba(255, 255, 255, 0.72); }

	.moments { margin: 0; padding: 0; list-style: none; }
	.moments li { display: flex; align-items: center; padding-block: 28px; }
	.moment { position: relative; padding-left: 24px; border-left: 2px solid var(--rule-2); transition: border-color 0.4s; }
	.moment::before { content: ''; position: absolute; left: -7px; top: 8px; width: 12px; height: 12px; border-radius: 50%; background: var(--bg); border: 2px solid var(--ink-3); transition: background-color 0.4s, border-color 0.4s; }
	.current .moment { border-color: var(--cs-gold-text); }
	.current .moment::before { background: var(--cs-gold-text); border-color: var(--cs-gold-text); }
	.when { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; margin: 0; font-family: var(--mono); font-size: 0.78rem; color: var(--ink-3); }
	.when time { font-size: 1.25rem; font-weight: 700; color: var(--cs-gold-text); }
	.moment h3 { margin: 14px 0 0; font-size: clamp(1.55rem, 2.8vw, 2.3rem); line-height: 1.12; letter-spacing: -0.03em; }
	.after { max-width: 44ch; margin: 14px 0 0; color: var(--ink-2); font-size: 1.02rem; line-height: 1.65; }

	.verdict { max-width: 900px; margin: 64px auto 0; text-align: center; }
	.verdict .big { margin: 0; font-family: var(--serif); font-size: clamp(2.1rem, 5.6vw, 4.4rem); font-weight: 650; line-height: 1.02; letter-spacing: -0.04em; text-wrap: balance; }
	.verdict em { font-family: var(--accent-serif); font-weight: 400; color: var(--cs-accent); }
	.verdict > p:last-child { max-width: 52ch; margin: 24px auto 0; color: var(--ink-2); line-height: 1.7; }

	/* The pinned stage is chosen in CSS, so the page keeps its height through hydration and
	   links to later sections land correctly. Without JS the moments read as a timeline. */
	.story { grid-template-columns: minmax(0, 720px); justify-content: center; }
	@media (scripting: enabled) {
		.story { grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); justify-content: normal; }
		.stage { display: block; }
		.moments { grid-column: 1; grid-row: 1; }
		.moments li { min-height: 68vh; }
	}

	@media (max-width: 880px) {
		.day { padding-top: 64px; }
		.story { display: block; margin-top: 28px; }
		.stage { top: var(--nav-h); z-index: 5; height: clamp(300px, 52svh, 440px); margin-inline: -8px; border-radius: 0 0 24px 24px; box-shadow: 0 18px 30px -18px rgba(0, 0, 0, 0.6); }
		.stage-inner { padding: 16px 14px 10px; }
		.clock strong { font-size: 3.7rem; }
		.track { margin-block: 14px 12px; }
		.row { padding: 8px 10px; margin-bottom: 6px; }
		.row { grid-template-columns: 34px minmax(0, 1fr) auto; }
		.avatar { width: 34px; height: 34px; }
		.moments { padding-left: 6px; }
		.verdict { margin-top: 32px; text-align: left; }
		.verdict > p:last-child { margin-inline: 0; }
	}
	@media (scripting: enabled) and (max-width: 880px) {
		.moments li { min-height: 46svh; align-items: flex-start; padding-block: 36px 0; }
		.moments li:last-child { min-height: 36svh; }
	}
	/* Short phones (in-app browsers): keep the stage compact so the story stays readable. */
	@media (max-width: 880px) and (max-height: 700px) {
		.stage { height: 260px; }
		.clock strong { font-size: 2.8rem; }
		.track { margin-block: 10px; }
		.unread span, .note { display: none; }
	}
	/* Landscape phones: no room to pin anything, so the moments read as a plain timeline. */
	@media (max-width: 880px) and (max-height: 500px) {
		.stage { display: none; }
		.moments li, .moments li:last-child { min-height: 0; padding-block: 24px; }
	}
	@media (prefers-reduced-motion: reduce) {
		.sky span, .inbox li, .track i, .row, .moment, .moment::before { transition: none; }
	}
</style>
