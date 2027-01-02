<script lang="ts">
	import { bar } from '../brand/bar';
	import Mark from './Mark.svelte';
	import type { PolicyKind } from './policies';

	// One picture per policy, all from the logo: leaning bars and the chat bubble.
	let { kind }: { kind: PolicyKind } = $props();

	const BUBBLE = 'M77 818A540 540 0 1 1 239 989L11 1044Z';
	const hours = Array.from({ length: 24 }, (_, i) => i * 15);
	const modules = [
		{ mark: 'send', fill: '#4ec294', main: '#0c5f48', pop: '#fff' },
		{ mark: 'chat', fill: '#189f77', main: '#fff', pop: '#0a0f0d' },
		{ mark: 'copies', fill: '#0c5f48', main: '#fff', pop: '#4ec294' },
		{ mark: 'rows', fill: '#0a0f0d', main: '#fff', pop: '#4ec294' }
	] as const;
</script>

<svg class="art" viewBox="0 0 560 380" aria-hidden="true" focusable="false">
	{#if kind === 'privacy'}
		{#each [150, 75, 0] as y, i (y)}<path fill="#189f77" d={bar(290 + i * 128, y, 380, 112)} />{/each}
		<path fill="none" stroke="#fff" stroke-width="34" d="M178 200v-62a74 74 0 0 1 148 0v62" />
		<path fill="#4ec294" d="M112 380V236a56 56 0 0 1 56-56h168a56 56 0 0 1 56 56v88a56 56 0 0 1-56 56z" />
		<path fill="#0a0f0d" d={bar(282, 226, 334, 48)} />
	{:else if kind === 'terms'}
		<path fill="#0c5f48" d={bar(520, 0, 340, 250)} />
		<path fill="#fff" d={bar(430, 40, 380, 250)} />
		<g transform="translate(93 380) skewX(-14.33)" fill="#0c5f48">
			<rect x="98" y="-296" width="110" height="20" rx="10" />
			{#each [-244, -212, -180, -128, -96] as y, i (y)}<rect x="44" {y} width={[166, 166, 120, 166, 92][i]} height="12" rx="6" fill="#4ec294" />{/each}
		</g>
		<path fill="#189f77" stroke="var(--ground)" stroke-width="60" transform="translate(338 196) scale(.166)" d={BUBBLE} />
		<path fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" d="m394 288 25 25 46-54" />
	{:else if kind === 'refund'}
		<g transform="translate(250 190)">
			{#each hours as a (a)}<path fill="#0c5f48" transform="rotate({a})" d="M-10-150v-28a12 12 0 0 1 12-12H10v40z" />{/each}
		</g>
		<path fill="#fff" transform="translate(122 62) scale(.237)" d={BUBBLE} />
		<path fill="#0c5f48" d="M238 204v-88a24 24 0 0 1 24-24h2v112z" />
		<path fill="#189f77" d="M241 176h79a20 20 0 0 1 20 20v5H241z" />
		<circle cx="250" cy="190" r="26" fill="#0a0f0d" />
		<path fill="#0a0f0d" stroke="#4ec294" stroke-width="12" d="M368 356V246a44 44 0 0 1 44-44h84a44 44 0 0 1 44 44v66a44 44 0 0 1-44 44z" />
		<text x="454" y="302" text-anchor="middle" fill="#fff">RM</text>
	{:else if kind === 'shipping'}
		<path fill="#0c5f48" d={bar(548, 0, 380, 236)} />
		<path fill="#0a0f0d" d={bar(520, 34, 330, 176)} />
		<g fill="#4ec294"><rect x="52" y="126" width="120" height="22" rx="11" /><rect x="0" y="178" width="150" height="22" rx="11" /><rect x="74" y="230" width="80" height="22" rx="11" /></g>
		<path fill="#fff" transform="translate(176 78) scale(.214)" d={BUBBLE} />
		<path fill="#0c5f48" transform="translate(177 79) scale(.214)" d="M443 426H371A90 90 0 0 0 284 494L234 692A109 109 0 0 0 340 827H564A178 178 0 0 0 737 690L849 252H775A88 88 0 0 0 690 321L624 580A354 354 0 0 1 548 725L644 347H570A88 88 0 0 0 486 413L427 644A262 262 0 0 1 356 767Z" />
	{:else}
		{#each modules as m, i (m.mark)}
			{@const top = 150 - i * 50}
			<path fill={m.fill} d={bar(210 + i * 116, top, 380, 108)} />
			<g style="--main:{m.main};--hole:{m.fill};--pop:{m.pop}"><Mark kind={m.mark} x={120 + i * 116} y={top + 46} width="54" height="54" /></g>
		{/each}
	{/if}
</svg>

<style>
	.art { display: block; width: 100%; height: auto; overflow: visible; }
	.art :global(svg) { width: 54px; height: 54px; }
	text { font: 700 58px var(--serif); letter-spacing: -0.03em; }
</style>
