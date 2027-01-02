<script lang="ts">
	import { copy, say } from '../course/copy';
	import { COMPANY } from '$lib/data/company';
	import { Loop } from '../home/loop.svelte';
	import { CLOSE, DAYS, OPEN, WORKDAYS, clockText, statusText, type Status } from './hours';

	let { status }: { status: Status | null } = $props();

	// Every window is one open hour, 9 am at the bottom. They light up once, hour by hour,
	// when the week comes into view, and then stay lit (the last step never ends in practice).
	const rows = Array.from({ length: CLOSE - OPEN }, (_, i) => i);
	const day = new Loop([400, ...rows.slice(1).map(() => 110), 2_000_000_000]);

	let line = $derived(status && statusText(status));
	let white = $derived(status ? (status.open ? status.hour - OPEN : 0) : -1);
</script>

<section class="b-sec" id="waktu-operasi">
	<div class="wrap">
		<div class="words">
			<h2 class="b-h2">{copy('Lima hari kami buka, dua hari kami rehat.', 'Open five days, resting for two.')}</h2>
			<p class="b-lead">{copy(COMPANY.hoursMs, COMPANY.hoursEn)}.</p>
			<p class="b-lead">{copy('Mesej boleh dihantar bila-bila masa. Kami baca dan balas pada waktu operasi.', 'You can send a message at any time. We read and reply during office hours.')}</p>
			<p class="clock">
				{#if status}<strong>{clockText(status.hour, status.minute)}</strong>{copy(`Hari ${say(DAYS[status.day].name)}, waktu Malaysia`, `${say(DAYS[status.day].name)}, Malaysia time`)}{:else}<strong>{clockText(OPEN)}</strong>{copy('Waktu buka, waktu Malaysia', 'Opening time, Malaysia time')}{/if}
			</p>
		</div>

		<div class="week" use:day.watch>
			<p class={["say", { open: status?.open, late: status && status.target > 2 }]} style="--c:{status?.target ?? 0}">
				{#if line}<strong>{line.now}</strong>{line.next}{:else}<strong>{copy('Isnin hingga Jumaat', 'Monday to Friday')}</strong>{clockText(OPEN)} – {clockText(CLOSE)}{/if}
			</p>
			<ol>
				{#each DAYS as d, i (i)}
					<li class={{ rest: i >= WORKDAYS, today: status?.day === i }}>
						<div class="bar" aria-hidden="true">
							{#if i < WORKDAYS}{#each rows as r (r)}<i class={{ lit: r < day.step, now: status && i === status.target && r === white, live: status?.open }}></i>{/each}{/if}
						</div>
						<p><span class="long">{say(d.name)}</span><span class="short" aria-hidden="true">{say(d.short)}</span>
							{#if i >= WORKDAYS}<small>{copy('Tutup', 'Closed')}</small>{:else if status?.day === i}<small>{copy('Hari ini', 'Today')}</small>{/if}</p>
					</li>
				{/each}
			</ol>
			<p class="key">{copy('Satu tingkap ialah satu jam, bermula 9:00 pagi dari bawah. Status ini tidak mengambil kira cuti umum; kami tutup pada hari itu.', 'One window is one hour, starting at 9:00 AM from the bottom. This status does not know about public holidays; we are closed on those days.')}</p>
		</div>
	</div>
</section>

<style>
	:global([data-theme="dark"]) section { background: var(--mint); }
	.wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: clamp(32px, 6vw, 88px); }
	.words { display: flex; flex-direction: column; }
	.b-lead + .b-lead { margin-top: 12px; }
	.clock { margin: auto 0 0; padding-top: 32px; color: var(--ink-2); }
	.clock strong { display: block; margin-bottom: 6px; color: var(--ink); font: 700 clamp(2rem, 3vw, 2.5rem)/1 var(--serif); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }

	.week { --tall: 340px; --lean: calc(var(--tall) * 0.2554); position: relative; min-width: 0; padding-top: 88px; }
	ol { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 0 10px; margin: 0; padding: 0 22px 0 0; list-style: none; }
	li { display: grid; grid-row: span 2; grid-template-rows: subgrid; align-items: end; }
	li p { align-self: start; }
	.bar { display: flex; flex-direction: column-reverse; gap: 7px; height: var(--tall); padding: 34px 20% 16px; border-radius: 52px 0 0 0; background: #0c5f48; transform: skewX(-14.3deg); transform-origin: 0 100%; }
	.rest .bar { height: 84px; border-radius: 40px 0 0 0; background: var(--rule-2); }
	i { flex: 1; border-radius: 9px 9px 9px 0; background: #0a4a39; transition: background-color 0.3s ease; }
	i.lit { background: #4ec294; }
	i.now { background: #fff; }
	i.now.live { animation: blink 2.4s ease-in-out infinite; }
	@keyframes blink { 50% { background: #4ec294; } }
	li p { margin: 14px 0 0; min-height: 3em; font-weight: 600; line-height: 1.3; }
	li small { display: block; font-size: 1rem; font-weight: 500; color: var(--ink-2); }
	.today small { color: var(--brand-ink); font-weight: 600; }
	.short { display: none; }

	/* The status sits on top of the day it talks about. */
	.say { position: absolute; z-index: 1; top: 0; left: calc((100% - 12px) / 7 * var(--c) + var(--lean)); width: max-content; margin: 0; padding: 14px 20px; border-radius: 22px 22px 22px 0; background: var(--ink); color: var(--bg); line-height: 1.35; transition: left 0.6s var(--ease-out); }
	.say strong { display: block; font: 700 1.25rem/1.25 var(--serif); letter-spacing: -0.02em; }
	.say.open { background: #4ec294; color: #0a0f0d; }
	.key { margin: 12px 0 0; max-width: 44em; color: var(--ink-2); font-size: 1rem; line-height: 1.5; }

	@media (max-width: 980px) {
		.wrap { grid-template-columns: minmax(0, 1fr); }
		.clock { padding-top: 24px; }
	}
	@media (max-width: 620px) {
		.week { --tall: 250px; padding-top: 92px; }
		ol { gap: 0 6px; padding-right: 14px; }
		.bar { gap: 5px; padding: 20px 18% 10px; border-radius: 26px 0 0 0; }
		.rest .bar { height: 54px; border-radius: 22px 0 0 0; }
		i { border-radius: 6px 6px 6px 0; }
		.long { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
		.short { display: inline; }
		li p { font-size: 0.9375rem; }
		li small { font-size: 0.8125rem; }
		.say { left: min(calc((100% - 8px) / 7 * var(--c) + var(--lean)), calc(100% - 258px)); padding: 12px 16px; font-size: 1rem; }
		.say.late { left: auto; right: 0; border-radius: 22px 22px 0 22px; }
	}
	@media (prefers-reduced-motion: reduce) { i, i.now.live, .say { animation: none; transition: none; } }
</style>
