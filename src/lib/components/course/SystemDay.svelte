<script lang="ts">
	import { onMount } from 'svelte';
	import { copy, say, type Pair } from './copy';

	const rows: { time: string; before: Pair; after: Pair; by: Pair }[] = [
		{
			time: '07:30',
			before: ['Copy-paste ke lima group. Satu tertinggal.', 'Paste into five groups. One gets missed.'],
			after: ['Peringatan masuk ke setiap group ikut jadual anda.', 'The reminder reaches every group on your schedule.'],
			by: ['Smart Campaign', 'Smart Campaign']
		},
		{
			time: '09:10',
			before: ['“Berdaftar ke?” Anda terlupa hantar cara semak.', '“Registered?” You forget to send how to check.'],
			after: ['Soalan lazim dijawab dalam minit, dengan cara semak yang anda sediakan.', 'Common questions get answered within minutes, with the checking steps you provide.'],
			by: ['Agent AI', 'Agent AI']
		},
		{
			time: '13:15',
			before: ['“Online lagi murah.” Tiada masa nak terangkan.', '“Cheaper online.” No time to explain.'],
			after: ['Setiap orang dapat jawapan yang seragam tentang apa yang anda tawarkan.', 'Everyone gets a consistent answer about what you offer.'],
			by: ['Agent AI', 'Agent AI']
		},
		{
			time: '17:30',
			before: ['40 chat serentak, seorang admin.', '40 chats at once, one admin.'],
			after: ['Satu pengumuman ke group. Soalan lazim dijawab tanpa admin menaip semula.', 'One announcement to the group. Common questions answered without your admin retyping.'],
			by: ['Smart Campaign + Agent AI', 'Smart Campaign + Agent AI']
		},
		{
			time: '21:00',
			before: ['Anda tak ingat siapa belum disapa semula.', 'You cannot remember who needs a follow-up.'],
			after: ['Prospek yang senyap disapa semula secara konsisten.', 'Quiet prospects receive consistent follow-ups.'],
			by: ['Follow-up automatik', 'Automatic follow-up']
		},
		{
			time: '23:42',
			before: ['Harga ditanya. Dibalas esok. Dia dah senyap.', 'Price asked. Answered tomorrow. They have gone quiet.'],
			after: ['Dia dapat jawapan malam itu juga. Bila dia mula tanya soal deposit, chat diserahkan kepada anda.', 'They get an answer that same night. Once they ask about a deposit, the chat is handed to you.'],
			by: ['Agent AI → anda', 'Agent AI → you']
		}
	];

	// Server render and no-JS show the "with system" day.
	let on = $state(true);
	let touched = false;
	let control: HTMLElement;
	let section: HTMLElement;

	onMount(() => {
		if (!('IntersectionObserver' in window)) return;
		// Only rewind to "without" if the visitor has not reached the switch yet.
		// Measured on the section: the switch itself may have no box yet.
		if (section.getBoundingClientRect().top > window.innerHeight) on = false;
		let timer = 0;
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
				io.disconnect();
				timer = window.setTimeout(() => {
					if (!touched) on = true;
				}, 900);
			},
			{ rootMargin: '0px 0px -40% 0px' }
		);
		io.observe(control);
		return () => {
			io.disconnect();
			clearTimeout(timer);
		};
	});

	function set(value: boolean) {
		touched = true;
		on = value;
	}
</script>

<section class="turn" class:on bind:this={section} aria-labelledby="turn-title">
	<div class="wrap layout">
		<header class="head">
			<p class="cs-stamp">{copy('Esoknya, 07:30', 'The next day, 07:30')}</p>
			<h2 id="turn-title" class="cs-h2">{copy('Hari yang sama. ', 'The same day. ')}<em>{copy('Kali ini anda ada sistem.', 'This time you have a system.')}</em></h2>
			<div class="switch" bind:this={control} role="group" aria-label={copy('Bandingkan hari anda', 'Compare your day')}>
				<button type="button" aria-pressed={!on} onclick={() => set(false)}>{copy('Tanpa sistem', 'Without a system')}</button>
				<button type="button" aria-pressed={on} onclick={() => set(true)}>{copy('Dengan sistem', 'With a system')}</button>
				<i aria-hidden="true"></i>
			</div>
			<p class="note">{copy('Ilustrasi perkara yang anda belajar setting. Jawapan, jadual dan bukti datang daripada perniagaan anda sendiri.', 'An illustration of what you learn to set up. The answers, schedule and evidence come from your own business.')}</p>
		</header>

		<ol class="rows">
			{#each rows as row, i}
				<li style="--i: {i}">
					<time>{row.time}</time>
					<div class="swap">
						<p class="before">{say(row.before)}</p>
						<p class="after">{say(row.after)}<span>{say(row.by)}</span></p>
					</div>
					<span class="status" aria-hidden="true">
						<svg class="yes" viewBox="0 0 24 16"><path d="m1 8 5 5L17 2m-6 10 2 2L24 3" /></svg>
						<svg class="no" viewBox="0 0 24 16"><path d="m7 3 10 10M17 3 7 13" /></svg>
					</span>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.turn { position: relative; padding-block: clamp(72px, 9vw, 130px); background: var(--cs-dawn); transition: background-color 0.8s ease; }
	.turn:not(.on) { background: var(--cs-dusk); }
	.layout { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: clamp(32px, 6vw, 88px); align-items: start; }
	.head { position: sticky; top: calc(var(--nav-h) + 32px); }
	.switch { display: none; position: relative; grid-template-columns: 1fr 1fr; max-width: 400px; margin-top: 32px; padding: 5px; border: 1px solid var(--rule-2); border-radius: 99px; background: var(--bg); }
	@media (scripting: enabled) {
		.switch { display: grid; }
	}
	.switch button { position: relative; z-index: 1; min-height: 48px; padding: 8px 12px; border: 0; border-radius: 99px; background: none; color: var(--ink-2); font: 700 0.88rem/1.25 var(--sans); cursor: pointer; transition: color 0.3s; }
	.switch i { position: absolute; top: 5px; bottom: 5px; left: 5px; width: calc(50% - 5px); border-radius: 99px; background: var(--cs-ruby-solid); transition: translate 0.45s var(--ease-out), background-color 0.45s; }
	.on .switch i { translate: 100% 0; background: var(--cs-accent); }
	.switch button[aria-pressed='true'] { color: var(--cs-switch-ink); }
	.note { max-width: 40ch; margin: 24px 0 0; color: var(--ink-3); font-size: 0.82rem; line-height: 1.6; }

	.rows { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--rule-2); }
	.rows li { display: grid; grid-template-columns: 64px minmax(0, 1fr) 30px; gap: 16px; align-items: start; padding-block: 24px; border-bottom: 1px solid var(--rule-2); }
	time { font-family: var(--mono); font-weight: 700; font-size: 0.95rem; line-height: 1.7; color: var(--cs-gold-text); font-variant-numeric: tabular-nums; }
	.swap { display: grid; }
	.swap p { grid-area: 1 / 1; margin: 0; font-size: clamp(1.05rem, 1.7vw, 1.32rem); line-height: 1.42; text-wrap: pretty; transition: opacity 0.45s ease calc(var(--i) * 90ms), translate 0.55s var(--ease-out) calc(var(--i) * 90ms), visibility 0s linear calc(var(--i) * 90ms); }
	.after { font-weight: 600; }
	.after span { display: block; margin-top: 8px; font-family: var(--mono); font-size: 0.72rem; font-weight: 600; color: var(--cs-accent); }
	.before { color: var(--ink-2); }
	.on .before, .turn:not(.on) .after { opacity: 0; visibility: hidden; }
	.on .before { translate: 0 -10px; }
	.turn:not(.on) .after { translate: 0 12px; }
	.status { display: grid; margin-top: 5px; }
	.status svg { grid-area: 1 / 1; width: 26px; height: 18px; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: opacity 0.35s ease calc(var(--i) * 90ms); }
	.yes { stroke: var(--cs-chat-read); }
	.no { stroke: var(--cs-ruby-text); }
	.on .no, .turn:not(.on) .yes { opacity: 0; }

	@media (max-width: 880px) {
		.layout { grid-template-columns: minmax(0, 1fr); gap: 20px; }
		/* The header scrolls away; only the switch follows the reader down the list. */
		.head { display: contents; }
		.layout > :global(*) { min-width: 0; }
		.head > .cs-stamp { margin-bottom: -10px; }
		.switch { position: sticky; top: calc(var(--nav-h) + 6px); z-index: 4; outline: 7px solid var(--cs-dawn); width: 100%; margin: 4px 0 0; box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.55); }
		.turn:not(.on) .switch { outline-color: var(--cs-dusk); }
		.rows li { grid-template-columns: minmax(0, 1fr) 26px; gap: 6px 12px; padding-block: 20px; }
		time { grid-column: 1; }
		.swap { grid-column: 1; }
		.status { grid-column: 2; grid-row: 1; margin: 2px 0 0; }
		.note { order: 3; margin: 0; }
	}
	@media (prefers-reduced-motion: reduce) {
		.turn, .switch i, .swap p, .status svg { transition: none; }
	}
</style>
