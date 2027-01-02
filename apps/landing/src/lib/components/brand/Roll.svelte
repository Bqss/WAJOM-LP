<script lang="ts">
	// A number whose digits roll to the next value.
	let { value }: { value: string } = $props();
	let chars = $derived([...value].map((c, i) => ({ c, key: value.length - i })));
</script>

<span class="roll"><span class="sr">{value}</span><span aria-hidden="true">{#each chars as { c, key } (key)}{#if /\d/.test(c)}<b style:--d={c}><u>{#each '0123456789' as n (n)}<s>{n}</s>{/each}</u></b>{:else}<i>{c}</i>{/if}{/each}</span></span>

<style>
	.roll > span:last-child { display: inline-flex; vertical-align: bottom; }
	b { display: inline-block; width: 0.63em; height: 1em; overflow: hidden; text-align: center; }
	u { display: block; text-decoration: none; translate: 0 calc(var(--d) * -1em); transition: translate 0.6s var(--ease-out); }
	s { display: block; height: 1em; line-height: 1; text-decoration: none; }
	i { font-style: normal; line-height: 1; }
	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
	@media (prefers-reduced-motion: reduce) { u { transition: none; } }
</style>
