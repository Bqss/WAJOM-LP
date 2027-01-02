<script lang="ts">
	import { bar } from '../brand/bar';
	import Clock from '../home/Clock.svelte';
	import type { MarkKind } from './marks';

	// Small pictures cut from the logo's shapes. Colours come from --main (the shape),
	// --hole (the ground showing through) and --pop (the accent).
	let { kind, n = 3, ...rest }: { kind: MarkKind; n?: number; [key: string]: unknown } = $props();

	const BUBBLE = 'M7 73A48 48 0 1 1 21 88L1 93Z';
	const NO = ['nosale', 'nocard', 'nospam', 'noloop', 'nophone', 'noparcel'];
</script>

{#if kind === 'clock'}
	<Clock hours={9} face="var(--main)" hand="var(--hole)" />
{:else if kind === 'tally'}
	<svg viewBox="0 0 {n > 7 ? 190 : 24 + n * 30} 96" aria-hidden="true" {...rest}>
		{#if n > 7}
			{#each { length: n } as _, i (i)}<path fill="var(--main)" transform="translate({(i % 7) * 27} {Math.floor(i / 7) * 33})" d="M0 27V9a9 9 0 0 1 9-9h4a9 9 0 0 1 9 9v9a9 9 0 0 1-9 9z" />{/each}
		{:else}
			{#each { length: n } as _, i (i)}<path fill="var({i === n - 1 ? '--pop' : '--main'})" d={bar(50 + i * 30, 30 - (i * 30) / (n - 1), 96, 25)} />{/each}
		{/if}
	</svg>
{:else}
	<svg viewBox="0 0 96 96" aria-hidden="true" {...rest}>
		{#if kind === 'nosale'}
			<path fill="var(--main)" d={BUBBLE} /><circle cx="42" cy="34" r="12" fill="var(--hole)" /><path fill="var(--hole)" d="M20 70a22 20 0 0 1 44 0z" />
		{:else if kind === 'nocard'}
			<path fill="var(--main)" d="M4 84V34a20 20 0 0 1 20-20h68v70z" /><path fill="var(--hole)" d="M4 34h88v11H4zM14 64h24v8H14z" />
		{:else if kind === 'request'}
			<path fill="var(--main)" d={BUBBLE} /><path stroke="var(--hole)" stroke-width="7" stroke-linecap="round" d="M28 36h42M28 51h42M28 66h22" />
		{:else if kind === 'nospam'}
			<path fill="var(--main)" d="M0 62V16A16 16 0 0 1 16 0h40a16 16 0 0 1 16 16v30a16 16 0 0 1-16 16z" /><path fill="var(--pop)" stroke="var(--hole)" stroke-width="5" d="M24 94V46a16 16 0 0 1 16-16h38a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16z" />
		{:else if kind === 'noloop'}
			<path fill="none" stroke="var(--main)" stroke-width="13" d="M79 62a34 34 0 1 1-2-30" /><path fill="var(--main)" d="M92 12v34H58z" />
		{:else if kind === 'lock'}
			<path fill="none" stroke="var(--main)" stroke-width="11" d="M27 46V29a21 21 0 0 1 42 0v17" /><path fill="var(--main)" d="M8 94V60a20 20 0 0 1 20-20h40a20 20 0 0 1 20 20v14a20 20 0 0 1-20 20z" /><path fill="var(--pop)" d={bar(57, 54, 82, 15)} />
		{:else if kind === 'nophone'}
			<path fill="var(--main)" d={bar(86, 0, 96, 54)} /><path fill="none" stroke="var(--hole)" stroke-width="7" stroke-linecap="round" d="M52 15h15M33 80h6" />
		{:else if kind === 'noparcel'}
			<path fill="none" stroke="var(--main)" stroke-width="7" stroke-dasharray="13 8" stroke-linejoin="round" d="M6 32 20 8h56l14 24v58H6zM6 32h84M48 8v40" />
		{:else if kind === 'twice'}
			<g stroke="var(--hole)" stroke-width="5"><path fill="var(--pop)" d="M28 62V22A20 20 0 0 1 48 2h46v60z" /><path fill="var(--main)" d="M2 94V52a20 20 0 0 1 20-20h48v62z" /></g><text x="37" y="72" text-anchor="middle" fill="var(--hole)">RM</text>
		{:else if kind === 'back'}
			<path fill="none" stroke="var(--main)" stroke-width="14" d="M34 30h26a27 27 0 0 1 0 54H12" /><path fill="var(--main)" d="M38 2v56L4 30z" />
		{:else if kind === 'ask'}
			<path fill="var(--main)" d={BUBBLE} /><text class="big" x="49" y="71" text-anchor="middle" fill="var(--hole)">?</text>
		{:else if kind === 'send'}
			{#each [0, 1, 2] as i (i)}<path fill="var({i === 2 ? '--pop' : '--main'})" d="M{i * 15} {27 + i * 33}V{10 + i * 33}a10 10 0 0 1 10-10h44a10 10 0 0 1 10 10v7a10 10 0 0 1-10 10z" />{/each}
		{:else if kind === 'chat'}
			<path fill="var(--main)" d="M0 58V20A18 18 0 0 1 18 2h44a18 18 0 0 1 18 18v20a18 18 0 0 1-18 18z" /><path fill="var(--pop)" stroke="var(--hole)" stroke-width="5" d="M95 95V62a16 16 0 0 0-16-16H46a16 16 0 0 0-16 16v17a16 16 0 0 0 16 16z" /><g fill="var(--hole)"><circle cx="22" cy="27" r="5" /><circle cx="40" cy="27" r="5" /><circle cx="58" cy="27" r="5" /></g>
		{:else if kind === 'copies'}
			{#each [0, 1, 2] as i (i)}<path fill="var({i === 2 ? '--pop' : '--main'})" stroke="var(--hole)" stroke-width="5" d={bar(56 + i * 20, 0 + i * 9, 72 + i * 11, 40)} />{/each}
		{:else if kind === 'rows'}
			{#each [0, 1, 2] as i (i)}<path fill="var(--main)" transform="translate(0 {i * 34})" d="M0 26V11A11 11 0 0 1 11 0h4a11 11 0 0 1 11 11v4a11 11 0 0 1-11 11z" /><path fill="var({i === 0 ? '--pop' : '--main'})" transform="translate(34 {i * 34})" d="M0 26V13A13 13 0 0 1 13 0h{[48, 34, 42][i]}v26z" />{/each}
		{/if}
		{#if NO.includes(kind)}<path fill="var(--pop)" stroke="var(--hole)" stroke-width="6" d="M54 98V77a21 21 0 1 1 21 21z" /><path stroke="var(--hole)" stroke-width="6" stroke-linecap="round" d="m68 70 14 14m0-14-14 14" />{/if}
	</svg>
{/if}

<style>
	svg { display: block; height: 100%; width: auto; overflow: visible; }
	text { font: 700 30px var(--serif); letter-spacing: -0.03em; }
	.big { font-size: 62px; }
</style>
