<script lang="ts">
	import { copy, say, type Pair } from './copy';
	import { Loop } from '$lib/components/home/loop.svelte';

	// Six jobs land on one person, one after another. Tap any of them to read it.
	let { pains }: { pains: readonly (readonly [Pair, Pair])[] } = $props();
	const loop = new Loop([1500, 1500, 1500, 1500, 1500, 1500, 3600], 6);
	let picked = $state<number | null>(null);
	let active = $derived(picked ?? Math.min(loop.step, 5));
	const tilt = [-2, 3, -3, 2, -4, 3];
	const shift = [-3, 7, -8, 4, -2, 9];

	function pick(i: number) {
		loop.stop(6);
		picked = i;
	}
</script>

<div class="burden" use:loop.watch>
	<div class="texts">
		{#each pains as [title, text], i (title[0])}<div class:on={active === i}><h3>{say(title)}</h3><p>{say(text)}</p></div>{/each}
	</div>
	<div class="pile">
		<ul>
			{#each pains as [title], i (title[0])}
				<li class:down={loop.step >= i} style="--tilt:{tilt[i]}deg; --shift:{shift[i]}%"><button type="button" class:active={active === i} aria-pressed={active === i} onclick={() => pick(i)}>{say(title)}</button></li>
			{/each}
		</ul>
		{#key loop.step}<div class="you" style="--load:{loop.step}">{copy('Anda', 'You')}</div>{/key}
	</div>
</div>

<style>
	.burden { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(28px, 5vw, 80px); align-items: center; }
	.texts { display: grid; }
	.texts > div { grid-area: 1 / 1; opacity: 0; visibility: hidden; translate: 0 14px; transition: opacity 0.3s ease, translate 0.5s var(--ease-out), visibility 0s 0.3s; }
	.texts > .on { opacity: 1; visibility: visible; translate: none; transition-delay: 0s; }
	h3 { margin: 0; font: 700 clamp(1.375rem, 2.2vw, 1.875rem)/1.15 var(--serif); letter-spacing: -0.03em; }
	p { margin: 12px 0 0; max-width: 30em; color: var(--ink-2); }
	.pile { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; min-height: 510px; padding: 0 9%; }
	ul { display: flex; flex-direction: column-reverse; align-items: center; width: 100%; margin: 0; padding: 0; list-style: none; }
	li { width: min(100%, 420px); margin-bottom: -3px; translate: var(--shift) -70vh; rotate: calc(var(--tilt) * -4); opacity: 0; }
	li.down { translate: var(--shift) 0; rotate: var(--tilt); opacity: 1; transition: translate 0.55s cubic-bezier(0.5, 0, 0.9, 1), rotate 0.75s cubic-bezier(0.3, 1.6, 0.5, 1), opacity 0.1s ease; }
	button { width: 100%; padding: 19px 26px; border: 0; border-radius: 26px 26px 26px 0; background: #0c5f48; color: #fff; font: 700 1.1875rem/1.2 var(--serif); letter-spacing: -0.02em; text-align: left; cursor: pointer; transition: background-color 0.25s ease, color 0.25s ease; }
	li:nth-child(2) button, li:nth-child(5) button { background: #4ec294; color: #0a0f0d; }
	li:nth-child(3) button { border-radius: 26px 26px 0 26px; background: #189f77; color: #0a0f0d; }
	li:nth-child(6) button { border-radius: 26px 26px 0 26px; }
	button.active { background: #a8443f !important; color: #fff !important; }
	.you { display: grid; place-items: center; width: calc(180px + var(--load) * 12px); height: calc(122px - var(--load) * 9px); border-radius: 42px 42px 42px 0; background: #0a0f0d; color: #fff; font: 700 2rem/1 var(--serif); letter-spacing: -0.035em; transform-origin: 50% 100%; animation: squash 0.5s ease-out 0.42s; }
	:global([data-theme='dark']) .you { background: #fff; color: #0a0f0d; }
	@keyframes squash { 30% { transform: scale(1.1, 0.78); } 65% { transform: scale(0.97, 1.05); } }
	@media (max-width: 860px) { .burden { grid-template-columns: minmax(0, 1fr); } .texts { min-height: 150px; } button { padding: 15px 20px; font-size: 1.0625rem; } .pile { padding: 0 11%; } }
	@media (prefers-reduced-motion: reduce) { .burden * { transition: none !important; animation: none !important; } }
</style>
