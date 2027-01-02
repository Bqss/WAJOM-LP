<script lang="ts">
	// The logo's chat bubble as a clock face. The hands are two bars of the logo.
	let { hours, face = '#fff', hand = '#0c5f48' }: { hours: number; face?: string; hand?: string } = $props();
	const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
</script>

<svg viewBox="0 0 1080 1080" aria-hidden="true">
	<path fill={face} d="M77 818A540 540 0 1 1 239 989L11 1044Z" />
	<g transform="translate(540 540)" fill={hand}>
		{#each ticks as a (a)}<rect x="-13" y="-478" width="26" height={a % 90 ? 46 : 92} rx="13" opacity={a % 90 ? 0.35 : 1} transform="rotate({a})" />{/each}
		<path transform="rotate({(hours % 12) * 30})" d="M-42 70V-205A72 72 0 0 1 30 -277H42V70Z" />
		<path transform="rotate({(hours % 1) * 360})" fill="#189f77" d="M-24 90V-355A44 44 0 0 1 20 -399H24V90Z" />
		<circle r="30" fill="#0a0f0d" />
	</g>
</svg>

<style>
	svg { display: block; width: 100%; height: auto; overflow: visible; }
</style>
