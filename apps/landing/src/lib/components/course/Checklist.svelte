<script lang="ts">
	import { copy, say, type Pair } from './copy';

	// The visitor ticks what sounds familiar, and the answer fills in.
	let { items }: { items: readonly Pair[] } = $props();
	let ticked = $state<boolean[]>([]);
	let count = $derived(ticked.filter(Boolean).length);
</script>

<div class="list">
	{#each items as item, i (item[0])}
		<label><input type="checkbox" bind:checked={ticked[i]} /><span aria-hidden="true"><i></i><i></i><i></i></span>{say(item)}</label>
	{/each}
	<p aria-live="polite">{count ? copy(`${count} daripada ${items.length} kena dengan anda. Kelas ini memang untuk anda.`, `${count} of ${items.length} sound like you. This class is for you.`) : copy('Tanda yang kena dengan anda.', 'Tick the ones that sound like you.')}</p>
</div>

<style>
	.list { display: grid; gap: 10px; }
	label { display: grid; grid-template-columns: auto 1fr; gap: 20px; align-items: center; padding: 20px 26px; border-radius: 26px 26px 26px 0; background: #fff; color: #0a0f0d; font-weight: 500; line-height: 1.45; cursor: pointer; transition: background-color 0.25s ease, translate 0.4s cubic-bezier(0.3, 1.6, 0.5, 1); }
	label:hover { translate: 6px 0; }
	label:has(:checked) { background: #0c5f48; color: #fff; }
	label:has(:focus-visible) { outline: 3px solid #0a0f0d; outline-offset: 3px; }
	input { position: absolute; opacity: 0; }
	/* The tick is the logo: three bars that rise. */
	span { display: flex; align-items: flex-end; gap: 4px; width: 40px; height: 30px; padding-left: 6px; transform: skewX(-14.3deg); }
	span i { flex: 1; height: 7px; border-radius: 4px 0 0 0; background: #b9d2c6; transition: height 0.4s cubic-bezier(0.3, 1.7, 0.5, 1), background-color 0.2s ease; }
	:checked + span i { height: 48%; background: #4ec294; }
	:checked + span i:nth-child(2) { height: 74%; transition-delay: 0.06s; }
	:checked + span i:nth-child(3) { height: 100%; transition-delay: 0.12s; }
	p { margin: 12px 0 0; font: 700 1.25rem/1.3 var(--serif); letter-spacing: -0.02em; }
	@media (max-width: 560px) { label { gap: 14px; padding: 16px 18px; } }
	@media (prefers-reduced-motion: reduce) { label, span i { transition: none; } }
</style>
