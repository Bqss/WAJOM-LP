<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { motion } from './loop.svelte';
	import Clock from './Clock.svelte';
	import Towers from './Towers.svelte';

	// A full day on repeat, from 6 pm to 6 pm. The night gets most of the time.
	let { children }: { children: Snippet } = $props();

	const NIGHT = 18000;
	const DAY = 6000;
	let hour = $state(18); // 18 to 42, so the night never wraps

	const ramp = (from: number, to: number) => {
		const x = Math.min(1, Math.max(0, (hour - from) / (to - from)));
		return x * x * (3 - 2 * x);
	};
	// Keep the unlit end dark enough for white small text to stay above 4.5:1.
	let night = $derived(Math.max(20, Math.round((ramp(18.4, 20.6) - ramp(30, 31.8)) * 100)));
	let lit = $derived(hour < 33 ? (hour - 18) / 13 : 1 - (hour - 33) / 7);

	// Half-hour steps keep the digits readable while the hands move smoothly.
	let digits = $derived.by(() => {
		const half = Math.floor(hour * 2) / 2;
		const h = Math.floor(half) % 24;
		const h12 = h % 12 || 12;
		return {
			cols: [h12 > 9 ? 1 : -1, h12 % 10, half % 1 ? 3 : 0, 0],
			text: `${h12}:${half % 1 ? '30' : '00'}`,
			part: h >= 19 ? copy('malam', 'pm') : h >= 12 ? copy('petang', 'pm') : copy('pagi', 'am')
		};
	});

	const story: { until: number; you: Pair; wajom: Pair }[] = [
		{ until: 19.3, you: ['Anda tutup laptop.', 'You close the laptop.'], wajom: ['Wajom ambil alih.', 'Wajom takes over.'] },
		{ until: 22.7, you: ['Anda makan malam.', 'You have dinner.'], wajom: ['Wajom hantar follow-up.', 'Wajom sends the follow-ups.'] },
		{ until: 30, you: ['Anda tidur.', 'You sleep.'], wajom: ['Agent AI jawab prospek.', 'Agent AI answers prospects.'] },
		{ until: 32.5, you: ['Anda bangun.', 'You wake up.'], wajom: ['Prospek dah nak daftar.', 'A prospect wants to sign up.'] },
		{ until: 99, you: ['Anda jumpa team.', 'You meet your team.'], wajom: ['Wajom terus jaga chat.', 'Wajom keeps the chats going.'] }
	];
	let now = $derived(story.findIndex((s) => hour < s.until));

	const chats: { from: number; to: number; time: string; who: 'us' | 'them'; spot: string; text: Pair }[] = [
		{ from: 19.5, to: 24.2, time: '7:30', who: 'us', spot: 'a', text: ['Salam Kak Aina, ini info pakej yang diminta.', 'Hi Aina, here are the package details you asked for.'] },
		{ from: 21.5, to: 25.6, time: '9:30', who: 'us', spot: 'b', text: ['Dah sempat tengok? Saya boleh terangkan.', 'Had a chance to look? I can walk you through it.'] },
		{ from: 24.5, to: 30.6, time: '12:30', who: 'them', spot: 'c', text: ['Boleh bayar ansuran?', 'Can I pay in instalments?'] },
		{ from: 25.3, to: 32, time: '12:30', who: 'us', spot: 'd', text: ['Boleh. Nak saya hantar pilihan bayaran?', 'Yes. Shall I send the payment options?'] },
		{ from: 31, to: 38, time: '7:00', who: 'them', spot: 'e', text: ['Nak. Saya daftar hari ini.', 'Please. I will sign up today.'] },
		{ from: 32.6, to: 39, time: '8:30', who: 'us', spot: 'f', text: ['Terima kasih Kak. Ini link pendaftaran.', 'Thank you. Here is the sign-up link.'] }
	];

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			hour = 26.5;
			return;
		}
		let frame = 0;
		let last = performance.now() + 900;
		const step = (time: number) => {
			const ms = Math.min(60, Math.max(0, time - last));
			if (time > last) last = time;
			if (!motion.paused && ms) {
				hour += hour < 32 ? (ms / NIGHT) * 14 : (ms / DAY) * 10;
				if (hour >= 42) hour -= 24;
			}
			frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	});
</script>

<section class="night under-nav" id="hero" style:--night="{night}%">
	<svg class="city" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
		{#each [[0, 120], [95, 170], [190, 90], [330, 140], [425, 200], [560, 110], [655, 160], [800, 100], [900, 180], [1040, 130], [1135, 210], [1280, 120], [1375, 190], [1500, 150]] as [x, h] (x)}
			<path d="M{x} 260l{h * 0.2554 - 12} {-(h - 46)}q12-46 52-46h40l{-h * 0.2554} {h}z" />
		{/each}
	</svg>

	<div class="wrap">
		<div class="words">
			{@render children()}
			<div class="time">
				<p class="digits">
					<span class="sr">{digits.text} {digits.part}</span>
					<span aria-hidden="true">
						{#each digits.cols as d, i (i)}{#if i === 2}<i>:</i>{/if}<b style:--d={d} class:blank={d < 0}><u>{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as n (n)}<s>{n}</s>{/each}</u></b>{/each}
						<em>{digits.part}</em>
					</span>
				</p>
				{#key now}<p class="story">{say(story[now].you)}<strong>{say(story[now].wajom)}</strong></p>{/key}
			</div>
		</div>

		<div class="scene" role="img" aria-label={copy('Contoh satu malam: Wajom menghantar follow-up, Agent AI menjawab soalan ansuran selepas tengah malam, dan prospek mahu mendaftar pada waktu pagi.', 'Example night: Wajom sends follow-ups, Agent AI answers an instalment question after midnight, and the prospect wants to sign up in the morning.')}>
			<div class="clock"><Clock hours={hour} /></div>
			<Towers {lit} />
			{#each chats as c (c.spot)}
				<p class="chat {c.who} {c.spot}" class:on={hour >= c.from && hour < c.to}>{say(c.text)}<small>{c.time}</small></p>
			{/each}
		</div>
	</div>
</section>

<style>
	.night { position: relative; display: flex; min-height: 100svh; padding: 0; overflow: hidden; background: color-mix(in oklab, #0a0f0d var(--night), #189f77); color: #fff; }
	.wrap { position: relative; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(16px, 3vw, 48px); align-items: end; }
	.words { position: relative; display: flex; flex-direction: column; align-self: stretch; justify-content: center; padding: 40px 0 150px; }
	.words :global(h1) { max-width: 8.5em; color: inherit; }
	.words :global(.b-lead) { max-width: 25em; margin-top: 20px; color: #fff; font-size: 1.1875rem; font-weight: 600; line-height: 1.45; }
	.words :global(.b-actions) { margin-top: 30px; }
	.city { position: absolute; inset: auto 0 0; width: 100%; height: 190px; fill: #0c5f48; opacity: 0.45; }

	.time { position: absolute; left: 0; bottom: 38px; display: flex; align-items: center; gap: 16px; }
	.time p { margin: 0; }
	.digits { font: 700 2.75rem/1 var(--serif); letter-spacing: -0.03em; white-space: nowrap; }
	.digits > span:last-child { display: flex; align-items: baseline; }
	.digits b { display: inline-block; width: 0.68em; height: 1em; overflow: hidden; text-align: center; }
	.digits b.blank { width: 0; }
	.digits u { display: block; text-decoration: none; translate: 0 calc(var(--d) * -1em); transition: translate 0.4s var(--ease-out); }
	.digits s { display: block; height: 1em; text-decoration: none; }
	.digits i { width: 0.28em; font-style: normal; text-align: center; }
	.digits em { margin-left: 8px; font-size: 1.1875rem; letter-spacing: -0.01em; }
	.story { padding-left: 16px; border-left: 2px solid rgb(255 255 255 / 0.5); font-weight: 600; line-height: 1.35; animation: swap 0.45s var(--ease-out); }
	.story strong { display: block; font-weight: 700; }
	@keyframes swap { from { translate: 0 10px; } }
	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

	/* The clock rises above the towers, so the scene is capped by the height of the screen. */
	.scene { position: relative; justify-self: end; width: min(100%, calc((100svh - var(--nav-h)) * 0.93)); min-width: 0; container-type: inline-size; }
	.scene :global(.towers) { position: relative; }
	.clock { position: absolute; left: -7%; top: -15%; width: 47%; animation: arrive 0.9s var(--ease-out) 0.15s both; transform-origin: 0 100%; }
	@keyframes arrive { from { opacity: 0; scale: 0.5; } }
	.chat { position: absolute; width: max-content; max-width: 37%; margin: 0; padding: 1.9cqw 2.5cqw; border-radius: 3cqw 3cqw 3cqw 0; background: #fff; color: #0a0f0d; font-weight: 600; font-size: clamp(0.8125rem, 2.3cqw, 1rem); line-height: 1.3; opacity: 0; scale: 0.6; transform-origin: 0 100%; transition: opacity 0.2s ease, scale 0.45s var(--ease-out); }
	.chat.us { border-radius: 3cqw 3cqw 0 3cqw; background: #4ec294; transform-origin: 100% 100%; }
	.chat.on { opacity: 1; scale: 1; }
	.chat small { display: block; margin-top: 2px; font-weight: 500; font-size: 0.82em; }
	.a { left: -2%; top: 64%; }
	.b { left: 29%; top: 47%; }
	.c { left: 48%; top: 10%; }
	.d { left: 63%; top: 27%; }
	.e { left: 36%; top: 53%; }
	.f { left: 60%; top: 71%; }

	@media (max-width: 980px) {
		.wrap { grid-template-columns: minmax(0, 1fr); align-content: space-between; gap: 20px; }
		.words { align-self: start; justify-content: flex-start; padding: 36px 0 0; }
		.time { position: static; margin-top: 26px; }
		.scene { justify-self: center; width: min(100%, 560px); }
		.clock { left: 0; top: -2%; width: 41%; }
		.city { height: 120px; }
	}
	@media (max-width: 620px) {
		.words { padding-top: 28px; }
		.words :global(.b-lead) { margin-top: 14px; font-size: 1.125rem; }
		.words :global(.b-actions) { flex-wrap: nowrap; margin-top: 22px; }
		.words :global(.b-actions .b-btn) { flex: 1; width: auto; padding-inline: 12px; }
		.digits { font-size: 2.125rem; }
		.digits em { font-size: 1.0625rem; }
		.time { gap: 12px; }
		.story { padding-left: 12px; font-size: 0.9375rem; }
		/* Small screens keep the messages that carry the story. */
		.a, .b { display: none; }
		.chat { max-width: 54%; padding: 9px 13px; border-radius: 15px 15px 15px 0; font-size: 0.875rem; }
		.chat.us { border-radius: 15px 15px 0 15px; }
		/* Clear of the WhatsApp button in the corner. */
		.c { left: 45%; top: 8%; }
		.d { left: auto; right: 0; top: 29%; }
		.e { left: 0; top: 50%; }
		.f { left: auto; right: 0; top: 52%; }
	}
	@media (max-width: 620px) and (max-height: 760px) { .d, .f { right: 74px; } }
	@media (prefers-reduced-motion: reduce) { .chat, .digits u { transition: none; } .story, .clock { animation: none; } }
</style>
