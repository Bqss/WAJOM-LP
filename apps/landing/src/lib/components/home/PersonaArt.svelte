<script lang="ts">
	// One flat drawing per audience: network, property, insurance, gold.
	let { i }: { i: number } = $props();
	// A chat bubble drawn from its bottom-left corner.
	const bub = (x: number, y: number, w: number, h: number) => `M${x} ${y}v${-h + 11}a11 11 0 0 1 11-11h${w - 22}a11 11 0 0 1 11 11v${h - 22}a11 11 0 0 1-11 11z`;
	const house = (x: number, w: number, h: number) => `M${x} 300v${-h}l${w / 2} ${-w * 0.42}l${w / 2} ${w * 0.42}v${h}z`;
	const ingot = (x: number, y: number) => `M${x} ${y}l26-58h88l26 58z`;
</script>

<svg viewBox="0 0 320 300" aria-hidden="true">
	{#if i === 0}
		<path d="M160 70V120M160 120H60V170M160 120V170M160 120H260V170M60 215V250M160 215V250M260 215V250" fill="none" stroke="#4ec294" stroke-width="5" />
		<path fill="#fff" d={bub(125, 72, 70, 56)} />
		<path fill="#4ec294" d="{bub(30, 218, 60, 48)}{bub(130, 218, 60, 48)}{bub(230, 218, 60, 48)}" />
		<path fill="#189f77" d="{bub(8, 300, 46, 38)}{bub(66, 300, 46, 38)}{bub(137, 300, 46, 38)}{bub(208, 300, 46, 38)}{bub(266, 300, 46, 38)}" />
	{:else if i === 1}
		<path fill="#189f77" d="M196 300l44-172q12-46 54-46h56l-56 218z" />
		<path fill="#0c5f48" d={house(6, 128, 92)} /><path fill="#fff" d={house(112, 150, 128)} />
		<path fill="#4ec294" d="M52 300v-52h36v52zM34 218h26v24H34zM80 218h26v24H80z" /><path fill="#0c5f48" d="M168 300v-66h40v66zM134 184h30v28h-30zM210 184h30v28h-30z" />
	{:else if i === 2}
		<path fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" d="M160 130V262a24 24 0 0 1-48 0" />
		<path fill="#4ec294" d="M16 170A144 144 0 0 1 304 170q-36-34-72 0q-36-34-72 0q-36-34-72 0q-36-34-72 0z" />
		<path fill="#fff" d="M88 170Q96 60 160 26Q224 60 232 170q-36-34-72 0q-36-34-72 0z" />
		<path fill="#4ec294" d="{bub(190, 300, 52, 42)}{bub(250, 300, 52, 42)}" />
	{:else}
		<path fill="#0c5f48" d="{ingot(4, 300)}{ingot(160, 300)}" /><path fill="#189f77" d={ingot(82, 236)} />
		<path fill="#4ec294" d="M30 242h88l-8 18H38zM186 242h88l-8 18h-72z" /><path fill="#fff" d="M108 178h88l-8 18h-72z" />
		<path fill="#0c5f48" d="M150 20l10 32 32 10-32 10-10 32-10-32-32-10 32-10z" />
	{/if}
</svg>
