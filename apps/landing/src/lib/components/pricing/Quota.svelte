<script lang="ts">
	import { onMount } from 'svelte';
	import { copy } from '$lib/components/course/copy';

	// The free quota, one shape per message, being used up and refilled.
	let sent = $state(100);
	let box: HTMLElement;
	const messages = Array.from({ length: 100 }, (_, i) => i);
	const replies = Array.from({ length: 5 }, (_, i) => i);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		sent = 0;
		let seen = false;
		const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
		io.observe(box);
		const timer = setInterval(() => {
			if (seen) sent = sent >= 135 ? 0 : sent + 1;
		}, 60);
		return () => {
			clearInterval(timer);
			io.disconnect();
		};
	});
</script>

<dl bind:this={box}>
	<div class="messages"><dt>{copy('mesej', 'messages')}</dt><dd>100</dd><div class="grid" aria-hidden="true">{#each messages as m (m)}<i class:on={m < sent}></i>{/each}</div></div>
	<div class="replies"><dt>auto reply</dt><dd>5</dd><div class="row" aria-hidden="true">{#each replies as r (r)}<i class:on={r * 20 < sent}></i>{/each}</div></div>
	<div class="number"><dt>{copy('nombor WhatsApp', 'WhatsApp number')}</dt><dd>1</dd></div>
	<div class="tokens"><dt>{copy('token AI', 'AI tokens')}</dt><dd>10,000</dd></div>
</dl>

<style>
	dl { display: grid; grid-template-columns: 6fr 5fr; gap: 12px; margin: 0; }
	dl > div { display: grid; grid-template-columns: auto 1fr; align-items: baseline; align-content: start; gap: 0 10px; padding: 24px 26px; background: #0c5f48; color: #fff; }
	dt { grid-column: 2; grid-row: 1; font-weight: 600; }
	dd { grid-column: 1; grid-row: 1; margin: 0; font: 700 clamp(1.75rem, 2.8vw, 2.375rem)/1 var(--serif); letter-spacing: -0.035em; }
	.messages { grid-row: span 3; border-radius: 56px 0 0 0; padding: 36px 32px 32px 40px; background: #4ec294; color: #0a0f0d; }
	.grid, .row { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(10, 1fr); gap: 5px; margin-top: 22px; }
	i { aspect-ratio: 5 / 4; border-radius: 34% 34% 34% 0; background: rgb(255 255 255 / 0.35); transition: background-color 0.15s ease, scale 0.35s var(--ease-out); scale: 0.82; }
	i.on { background: #fff; scale: 1; }
	.messages i.on { background: #0c5f48; }
	.number { background: #fff; color: #0a0f0d; }
	.tokens { background: #1d2a25; }
	@media (max-width: 560px) { dl { grid-template-columns: minmax(0, 1fr); } .messages { padding: 30px 26px; } }
	@media (prefers-reduced-motion: reduce) { i { transition: none; } }
</style>
