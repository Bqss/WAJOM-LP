<script lang="ts">
	import { tick } from 'svelte';
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { Loop } from './loop.svelte';

	// Agent AI does not only reply: between messages it uses its tools.
	const lines: { kind: 'them' | 'us' | 'act'; text: Pair }[] = [
		{ kind: 'them', text: ['Baju hitam saiz L ada lagi?', 'Do you still have the black one in L?'] },
		{ kind: 'act', text: ['Semak stok di Google Sheets', 'Checks stock in Google Sheets'] },
		{ kind: 'us', text: ['Ada, tinggal 4 helai. Nak saya simpankan satu?', 'Yes, 4 left. Shall I set one aside for you?'] },
		{ kind: 'them', text: ['Nak. Boleh jumpa staf esok?', 'Please. Can I meet your staff tomorrow?'] },
		{ kind: 'act', text: ['Masukkan ke senarai Prospek Panas', 'Adds them to the Hot Prospects list'] },
		{ kind: 'act', text: ['Panggil admin', 'Calls in an admin'] },
		{ kind: 'us', text: ['Boleh. Aina dari team kami akan sambung di sini.', 'Of course. Aina from our team will take over here.'] }
	];
	const loop = new Loop([700, 1200, 1500, 2000, 1300, 1100, 1300, 4200], lines.length);
	let box = $state<HTMLElement>();
	$effect(() => {
		void loop.step;
		tick().then(() => box?.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }));
	});
</script>

<div class="demo" use:loop.watch bind:this={box} role="img" aria-label={copy('Contoh: Agent AI menyemak stok di Google Sheets, menjawab pelanggan, memasukkannya ke senarai dan memanggil admin.', 'Example: Agent AI checks stock in Google Sheets, answers the customer, adds them to a list and calls in an admin.')}>
	{#each lines.slice(0, loop.step) as line, i (i)}
		<p class={line.kind}>{#if line.kind === 'act'}<i></i>{/if}{say(line.text)}</p>
	{/each}
</div>

<style>
	.demo { display: flex; flex-direction: column; gap: 10px; height: 430px; overflow: hidden; }
	p { flex: none; align-self: flex-start; max-width: 80%; margin: 0; padding: 12px 18px; border-radius: 20px 20px 20px 0; background: #fff; color: #0a0f0d; font-weight: 500; font-size: 1rem; line-height: 1.4; transform-origin: 0 100%; animation: pop 0.45s var(--ease-out); }
	.us { align-self: flex-end; border-radius: 20px 20px 0 20px; background: #4ec294; transform-origin: 100% 100%; }
	.act { display: flex; align-items: center; gap: 12px; align-self: flex-end; padding: 8px 4px; background: none; color: #fff; font-weight: 600; transform-origin: 100% 50%; }
	.act i { width: 9px; height: 20px; border-radius: 6px 0 0 0; background: #4ec294; transform: skewX(-14.3deg); animation: grow 0.6s var(--ease-out); transform-origin: 0 100%; }
	@keyframes pop { from { opacity: 0; scale: 0.75; } }
	@keyframes grow { from { transform: skewX(-14.3deg) scaleY(0); } }
	@media (max-width: 620px) { .demo { height: 420px; } p { max-width: 88%; } }
	@media (prefers-reduced-motion: reduce) { p, .act i { animation: none; } }
</style>
