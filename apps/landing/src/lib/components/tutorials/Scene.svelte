<script lang="ts">
	import Art from './Art.svelte';
	import { GUIDES } from './guides';
	import Piece from './Piece.svelte';

	// The drawing that belongs to one guide, standing on the bottom edge of its panel.
	// Agent AI guides get their own piece of the chat.
	let { id }: { id: number } = $props();
	let guide = $derived(GUIDES[id]);
</script>

{#if guide}
	<div class="scene {guide.topic}" aria-hidden="true">
		{#key id}{#if guide.topic === 'agent'}<Piece n={id} />{:else}<Art topic={guide.topic} n={id} />{/if}{/key}
	</div>
{/if}

<style>
	.scene { --bar: #189f77; width: min(100%, 440px); }
	.agent { width: min(100%, 520px); }
	.send { width: min(100%, 400px); }
	.chat { padding-bottom: 36px; }
</style>
