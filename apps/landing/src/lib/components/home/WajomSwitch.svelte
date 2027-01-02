<script lang="ts">
	import { onMount } from 'svelte';
	import { copy } from '$lib/components/course/copy';
	import { t } from '$lib/i18n.svelte';
	import { Loop, motion } from './loop.svelte';

	// The admin pile drops in, buzzes and grows, then Wajom switches on and everything falls into line.
	let { shifts }: { shifts: { label: string; was: string; now: string }[] } = $props();

	const loop = new Loop([500, 5600, 5200], 1);
	let on = $derived(loop.step === 2);
	let landed = $state(true);
	let unread = $state(128);
	let knob = $state<HTMLElement>();
	let origin = $state('85% 22%');

	// Resting mess for each card: x, y (rem) and tilt (deg).
	const mess = [[0.4, -0.4, -6], [-0.8, -1.3, 4], [0.6, 0.2, 6], [1.4, 0.9, 5], [-0.5, 1.6, -5], [-1, 1.5, -6]];

	$effect(() => {
		if (loop.step === 1) landed = true;
	});

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		landed = false;
		unread = 0;
		const count = setInterval(() => {
			if (motion.paused || !landed) return;
			if (on) unread = Math.floor(unread * 0.72);
			else if (unread < 186) unread += 1 + ((unread * 7) % 4);
		}, 90);
		return () => clearInterval(count);
	});

	$effect(() => {
		if (!on || !knob) return;
		const k = knob.getBoundingClientRect();
		const box = knob.closest('section')!.getBoundingClientRect();
		origin = `${k.left - box.left + k.width / 2}px ${k.top - box.top + k.height / 2}px`;
	});
</script>

<section class="switch" class:on class:landed id="masalah" use:loop.watch>
	<div class="flood" style:--at={origin} aria-hidden="true"></div>
	<div class="wrap">
		<div class="top">
			<div>
				<h2 class="b-h2"><span>{copy('Siang jadi leader.', 'Leader by day.')}</span> {#key on}<span class="swap">{on ? copy('Malam, anda rehat.', 'Off duty by night.') : copy('Malam jadi admin.', 'Admin by night.')}</span>{/key}</h2>
				<p class="unread" aria-hidden="true"><b>{unread}</b> {copy('chat belum dibalas', 'chats unanswered')}</p>
			</div>
			<button type="button" role="switch" aria-checked={on} onclick={() => loop.stop(on ? 1 : 2)}>
				<span class="track" aria-hidden="true" bind:this={knob}><i></i></span>
				{on ? copy('Wajom hidup', 'Wajom is on') : copy('Hidupkan Wajom', 'Turn Wajom on')}
			</button>
		</div>
		<ul id="solusi">
			{#each shifts as s, i (s.label)}
				<li style="--x:{mess[i][0]}rem; --y:{mess[i][1]}rem; --tilt:{mess[i][2]}deg; --i:{i}">
					<div>
						<h3>{s.label}</h3>
						<p class="was" aria-hidden={on}><span class="sr">{t('home.before')}: </span>{s.was}</p>
						<p class="now" aria-hidden={!on}><span class="sr">{t('home.after')}: </span>{s.now}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.switch { --spring: linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1.004 83.8%, 1); position: relative; padding: clamp(72px, 8vw, 112px) 0 clamp(88px, 10vw, 136px); overflow: hidden; background: var(--mint); }
	/* Turning Wajom on floods the section with green, starting from the switch itself. */
	.flood { position: absolute; inset: 0; background: #4ec294; clip-path: circle(0 at var(--at)); transition: clip-path 0.7s cubic-bezier(0.6, 0, 0.3, 1); }
	.on .flood { clip-path: circle(150% at var(--at)); transition-duration: 1.1s; }
	.wrap { position: relative; }
	.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 28px 48px; margin-bottom: clamp(56px, 6vw, 76px); }
	h2 span { display: block; transition: color 0.4s ease; }
	.on h2 span { color: #0a0f0d; }
	.swap { animation: turn 0.5s var(--ease-out); }
	@keyframes turn { from { opacity: 0; translate: 0 0.5em; } }
	.unread { display: flex; align-items: center; gap: 12px; margin: 20px 0 0; font-weight: 600; transition: color 0.4s ease; }
	.unread b { min-width: 3.3em; padding: 5px 12px; border-radius: 99px; background: #a8443f; color: #fff; font: 700 1.125rem/1.3 var(--serif); text-align: center; font-variant-numeric: tabular-nums; transition: background-color 0.4s ease; }
	.on .unread { color: #0a0f0d; }
	.on .unread b { background: #0c5f48; }

	button { display: inline-flex; align-items: center; gap: 16px; padding: 10px 28px 10px 10px; border: 0; border-radius: 99px; background: #0c5f48; color: #fff; font: 600 1.125rem/1.2 var(--sans); cursor: pointer; transition: background-color 0.3s ease; }
	button:hover { background: #084a38; }
	.on button { background: #0a0f0d; }
	.track { display: block; width: 88px; height: 48px; padding: 6px; border-radius: 99px; background: rgb(255 255 255 / 0.28); transition: background-color 0.3s ease; }
	.track i { display: block; width: 36px; height: 36px; border-radius: 50% 50% 50% 0; background: #fff; transition: translate 0.7s var(--spring); }
	.on .track { background: #189f77; }
	.on .track i { translate: 40px 0; }

	ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin: 0; padding: 0; list-style: none; }
	li { translate: var(--x) -34rem; rotate: calc(var(--tilt) * -3); opacity: 0; }
	.landed li { translate: var(--x) var(--y); rotate: var(--tilt); opacity: 1; transition: translate 1.1s var(--spring), rotate 1.1s var(--spring), opacity 0.15s ease; transition-delay: calc(var(--i) * 110ms); }
	.landed.on li { translate: none; rotate: none; transition-delay: calc(var(--i) * 60ms + 120ms); }
	li div { position: relative; display: grid; align-content: start; height: 100%; padding: 26px 28px 28px; border-radius: 24px 24px 24px 0; background: #fff; color: #0a0f0d; transition: background-color 0.35s ease, color 0.35s ease, border-radius 0.5s ease; transition-delay: calc(var(--i) * 60ms + 120ms); }
	.landed:not(.on) li div { animation: buzz 2.8s ease-in-out calc(var(--i) * 0.47s + 1.3s) infinite; }
	@keyframes buzz { 0%, 12%, 100% { transform: none; } 2%, 6%, 10% { transform: translateX(-5px) rotate(-1.6deg); } 4%, 8% { transform: translateX(5px) rotate(1.6deg); } }
	.on li div { border-radius: 40px 0 0 0; background: #0c5f48; color: #fff; }
	/* The three bars of the logo rise as the tick. */
	li div::after { content: ""; position: absolute; right: 26px; top: 26px; width: 27px; height: 24px; background: linear-gradient(#4ec294 0 0) 0 100% / 7px 45%, linear-gradient(#4ec294 0 0) 50% 100% / 7px 72%, linear-gradient(#4ec294 0 0) 100% 100% / 7px 100%; background-repeat: no-repeat; transform: skewX(-14.3deg) scaleY(0); transform-origin: 0 100%; transition: transform 0.3s var(--ease-out); }
	.on li div::after { transform: skewX(-14.3deg); transition: transform 0.6s var(--spring) calc(var(--i) * 90ms + 0.6s); }
	h3 { margin: 0 0 8px; color: #a8443f; font: 600 1rem/1.3 var(--sans); transition: color 0.35s ease; }
	.on h3 { color: #b9e6d4; }
	li p { grid-column: 1; grid-row: 2; margin: 0; font: 700 clamp(1.125rem, 1.5vw, 1.3125rem)/1.26 var(--serif); letter-spacing: -0.02em; transition: opacity 0.3s ease; }
	.now, .on .was { opacity: 0; }
	.on .now { opacity: 1; }
	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

	@media (max-width: 860px) { ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; } }
	@media (max-width: 560px) {
		ul { grid-template-columns: minmax(0, 1fr); gap: 12px; }
		li div { padding: 18px 22px 20px; }
		.landed:not(.on) li { translate: calc(var(--x) * 0.5) 0; rotate: calc(var(--tilt) * 0.45); }
		button { width: 100%; }
	}
	@media (prefers-reduced-motion: reduce) { .switch *, .flood, li div::after { transition: none !important; animation: none !important; } }
</style>
