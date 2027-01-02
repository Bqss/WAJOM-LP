<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from './loop.svelte';

	// The four-step example from the Smart Campaign tutorial, with one contact moving through it.
	const steps: { name: Pair; when: Pair }[] = [
		{ name: ['Ucapan selamat datang', 'Welcome message'], when: ['Selepas 5 minit', 'After 5 minutes'] },
		{ name: ['Testimoni pelanggan', 'Customer testimonial'], when: ['1 hari kemudian', '1 day later'] },
		{ name: ['Tawaran istimewa', 'Special offer'], when: ['Pukul 8:00 malam', 'At 8:00 pm'] },
		{ name: ['Peringatan terakhir', 'Last reminder'], when: ['2 hari kemudian', '2 days later'] }
	];
	const loop = new Loop([700, 1500, 1500, 1500, 1500, 2800]);
	let s = $derived(loop.step);
	const state = (i: number) => (s > i + 2 ? copy('Dibaca', 'Read') : s === i + 2 ? copy('Sampai', 'Delivered') : s === i + 1 ? copy('Dihantar', 'Sent') : copy('Menunggu', 'Waiting'));
</script>

<ol use:loop.watch aria-label={copy('Contoh Smart Campaign empat langkah', 'Example four-step Smart Campaign')}>
	{#each steps as step, i (i)}
		<li class:on={s > i} class:now={s === i + 1} style="--i:{i}">
			<b>{i + 1}</b>
			<p>{say(step.name)}<small>{say(step.when)}</small></p>
			<span aria-hidden="true">{state(i)}</span>
		</li>
	{/each}
</ol>

<style>
	ol { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
	li { position: relative; display: flex; align-items: center; gap: 16px; width: 79%; margin-left: calc(var(--i) * 7%); padding: 16px 20px; border-radius: 36px 0 0 0; background: rgb(255 255 255 / 0.4); transition: background-color 0.4s ease, scale 0.5s var(--ease-out); }
	li.on { background: #fff; }
	li.now { scale: 1.035; }
	/* The line between two steps fills as the contact moves on. */
	li + li::before { content: ""; position: absolute; left: 34px; top: -14px; width: 4px; height: 14px; background: #0c5f48; scale: 1 0; transform-origin: 0 0; transition: scale 0.3s ease; }
	li.on::before { scale: 1; }
	b { display: grid; flex: none; place-items: center; width: 42px; height: 42px; border-radius: 50% 50% 50% 0; background: #0c5f48; color: #fff; font: 700 1.125rem/1 var(--serif); }
	p { flex: 1; margin: 0; font-weight: 600; font-size: 1.0625rem; line-height: 1.3; }
	small { display: block; font-weight: 500; font-size: 0.9375rem; }
	span { padding: 5px 12px; border-radius: 99px; font-weight: 600; font-size: 0.9375rem; }
	li.on span { background: #e6f4ef; color: #0c5f48; }
	li.now span { background: #0a0f0d; color: #fff; }
	@media (max-width: 620px) { li { width: 91%; margin-left: calc(var(--i) * 3%); padding: 12px 14px; gap: 12px; } p { font-size: 1rem; } span { padding-inline: 9px; font-size: 0.875rem; } }
	@media (prefers-reduced-motion: reduce) { li, li::before { transition: none; } }
</style>
