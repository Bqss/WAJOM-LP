<script lang="ts">
	import { onMount } from 'svelte';
	import { ACTIVE_COURSE } from '$lib/data/course';
	import { copy, say } from './copy';

	const included = [
		['Kelas live melalui Zoom, anda boleh bertanya terus', 'A live class on Zoom, where you can ask questions directly'],
		['Bonus: 1.5 juta Token AI, supaya Agent AI anda boleh terus mula bekerja', 'Bonus: 1.5 million AI tokens, so your Agent AI can start working right away'],
		['Bonus: rakaman kelas, untuk ulang belajar bila-bila', 'Bonus: the class recording, to revisit whenever you like'],
		['Sesi khusus follow-up: urutan Yakin Sebelum Transfer', 'A dedicated follow-up session: the Confidence Before Payment sequence']
	] as const;

	const start = new Date(ACTIVE_COURSE.sessionDateTime).getTime();
	const end = start + 2 * 60 * 60 * 1000;

	// null until mounted, so the server never renders a stale clock.
	let now = $state<number | null>(null);

	onMount(() => {
		now = Date.now();
		const timer = setInterval(() => (now = Date.now()), 1000);
		return () => clearInterval(timer);
	});

	const units = $derived.by(() => {
		const s = Math.max(0, Math.floor((start - (now ?? start)) / 1000));
		return [
			[Math.floor(s / 86400), copy('hari', 'days')],
			[Math.floor(s / 3600) % 24, copy('jam', 'hrs')],
			[Math.floor(s / 60) % 60, copy('minit', 'min')],
			[s % 60, copy('saat', 'sec')]
		] as const;
	});
</script>

<section class="cs-band offer" id="daftar" aria-labelledby="offer-title">
	<div class="wrap layout" id="enroll">
		<div class="pitch">
			<p class="cs-stamp">09:00 · {copy(ACTIVE_COURSE.sessionDayShortMs, ACTIVE_COURSE.sessionDayShortEn)}</p>
			<h2 id="offer-title" class="cs-h2">{copy('Satu pagi untuk berhenti ', 'One morning to stop ')}<em>{copy('kejar prospek seorang diri.', 'chasing prospects alone.')}</em></h2>
			<ul>
				{#each included as item}
					<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg><span>{say(item)}</span></li>
				{/each}
			</ul>
		</div>

		<aside class="ticket" aria-label={copy('Ringkasan pendaftaran', 'Registration summary')}>
			<div class="top">
				<strong class="name">{copy(ACTIVE_COURSE.displayNameMs, ACTIVE_COURSE.displayNameEn)}</strong>
				<dl>
					<div><dt>{copy('Tarikh', 'Date')}</dt><dd><time datetime={ACTIVE_COURSE.sessionDateTime}>{copy(ACTIVE_COURSE.sessionDateMs, ACTIVE_COURSE.sessionDateEn)}</time></dd></div>
					<div><dt>{copy('Masa (Malaysia)', 'Time (Malaysia)')}</dt><dd>{copy('9:00 – 11:00 pagi, Zoom', '9:00 – 11:00 am, Zoom')}</dd></div>
				</dl>
				{#if !ACTIVE_COURSE.registrationOpen}
					<p class="passed">{copy('Pendaftaran untuk kelas ini sudah ditutup.', 'Registration for this class is now closed.')}</p>
				{:else if now !== null}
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
						<p class="passed">
							{now < end ? copy('Kelas sedang berlangsung sekarang.', 'The class is in session now.') : copy('Sesi pada tarikh ini sudah berlangsung.', 'The session on this date has already taken place.')}
							<a href="https://wa.me/60108102455?text=Hi%20saya%20nak%20tanya%20tentang%20kelas%20Wajom" target="_blank" rel="noopener">{copy('Tanya kami di WhatsApp', 'Ask us on WhatsApp')}</a>
						</p>
					{/if}
				{/if}
			</div>
			<div class="bottom">
				{#if ACTIVE_COURSE.registrationOpen}
					<div class="price">
						<span>{copy('Harga asal', 'Original price')} <s>RM200</s></span>
						<strong><small>RM</small>{ACTIVE_COURSE.price}</strong>
					</div>
					<a href="/checkout" class="cs-button">{copy('Daftar sekarang', 'Register now')} <span aria-hidden="true">→</span></a>
					<p>{copy('Pembayaran di wajom.co/checkout. Tidak perlu melanggan sistem Wajom.', 'Payment at wajom.co/checkout. No Wajom subscription is required.')}</p>
				{:else}
					<span class="cs-closed" role="status">{copy('Pendaftaran ditutup', 'Registration closed')}</span>
					<a href="https://wa.me/60108102455?text=Hi%20saya%20nak%20tanya%20tentang%20kelas%20Wajom" target="_blank" rel="noopener" class="cs-button">{copy('Tanya kami di WhatsApp', 'Ask us on WhatsApp')}</a>
				{/if}
			</div>
		</aside>
	</div>
</section>

<style>
	.layout { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: clamp(32px, 6vw, 88px); align-items: center; scroll-margin-top: calc(var(--nav-h) + 24px); }
	.pitch ul { margin: 36px 0 0; padding: 0; list-style: none; }
	.pitch li { display: flex; gap: 14px; padding-block: 15px; border-top: 1px solid var(--rule-2); line-height: 1.55; }
	.pitch svg { width: 22px; height: 22px; flex: none; fill: none; stroke: var(--cs-accent); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

	/* A ticket: two stubs joined by a perforation with real notches. */
	.ticket { width: 100%; max-width: 500px; justify-self: center; filter: drop-shadow(0 30px 40px rgba(0, 0, 0, 0.22)); }
	.top, .bottom { --notch: 13px; padding: clamp(20px, 3vw, 32px); background: var(--cs-ticket); }
	.top { border-radius: 24px 24px 0 0; border-bottom: 2px dashed var(--rule-2); -webkit-mask: radial-gradient(var(--notch) at 0 100%, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(var(--notch) at 100% 100%, #0000 98%, #000) right / 51% 100% no-repeat; mask: radial-gradient(var(--notch) at 0 100%, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(var(--notch) at 100% 100%, #0000 98%, #000) right / 51% 100% no-repeat; }
	.bottom { border-radius: 0 0 24px 24px; -webkit-mask: radial-gradient(var(--notch) at 0 0, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(var(--notch) at 100% 0, #0000 98%, #000) right / 51% 100% no-repeat; mask: radial-gradient(var(--notch) at 0 0, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(var(--notch) at 100% 0, #0000 98%, #000) right / 51% 100% no-repeat; }
	.name { display: block; font-family: var(--serif); font-size: 1.3rem; line-height: 1.25; text-wrap: balance; }
	dl { display: grid; gap: 12px; margin: 20px 0 0; }
	dt { color: var(--ink-3); font-family: var(--mono); font-size: 0.7rem; }
	dd { margin: 2px 0 0; font-weight: 700; }
	.countdown { margin-top: 22px; }
	.label { color: var(--cs-gold-text); font-size: 0.8rem; font-weight: 700; }
	.countdown div { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 8px; }
	.countdown div span { display: grid; justify-items: center; padding-block: 10px 8px; border: 1px solid var(--rule-2); border-radius: 12px; color: var(--ink-3); font-size: 0.68rem; }
	.countdown b { color: var(--ink); font-family: var(--mono); font-size: 1.5rem; line-height: 1.2; font-variant-numeric: tabular-nums; }
	.passed { margin: 22px 0 0; color: var(--cs-gold-text); font-weight: 600; line-height: 1.5; }
	.passed a { display: inline-flex; align-items: center; min-height: 44px; color: var(--cs-accent); text-decoration: underline; }
	.price { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 20px; }
	.price > span { color: var(--ink-3); font-size: 0.88rem; }
	.price strong { font-family: var(--serif); font-size: clamp(4.4rem, 9vw, 6rem); font-weight: 750; line-height: 0.8; letter-spacing: -0.06em; }
	.price small { margin-right: 6px; font-family: var(--sans); font-size: 1.4rem; letter-spacing: 0; }
	.bottom :global(.cs-button), .bottom :global(.cs-closed) { width: 100%; }
	.bottom :global(.cs-closed) { margin-bottom: 12px; }
	.bottom p { margin: 14px 0 0; color: var(--ink-3); font-size: 0.76rem; line-height: 1.6; text-align: center; }

	@media (max-width: 880px) {
		.layout { grid-template-columns: minmax(0, 1fr); }
	}
</style>
