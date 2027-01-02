<script lang="ts">
	import { onMount } from 'svelte';
	import WShape from '$lib/components/brand/WShape.svelte';
	import { copy } from '$lib/components/course/copy';
	import AgentMap from '$lib/components/tutorials/AgentMap.svelte';
	import Finder from '$lib/components/tutorials/Finder.svelte';
	import FirstDay from '$lib/components/tutorials/FirstDay.svelte';
	import Goals from '$lib/components/tutorials/Goals.svelte';
	import VideoModal from '$lib/components/VideoModal.svelte';
	import type { TutorialMeta } from '$lib/data/tutorials.ms';
	import { initializeLocale, locale } from '$lib/i18n.svelte';

	let { listMs, listEn }: { listMs: TutorialMeta[]; listEn: TutorialMeta[] } = $props();

	onMount(() => {
		initializeLocale();
	});

	let isVideoModalOpen = $state(false);
	let list = $derived(locale.current === 'en' ? listEn : listMs);
</script>

<Finder {list} onvideo={() => (isVideoModalOpen = true)} />
<FirstDay {list} />
<Goals {list} />
<AgentMap {list} />

<section class="b-green b-close">
	<div class="wrap">
		<h2 class="b-h2">{copy('Masih tersekat? Tunjuk kepada kami.', 'Still stuck? Show us.')}</h2>
		<p class="b-lead">{copy('Hantar screenshot di WhatsApp. Team sokongan Wajom bantu anda setting.', 'Send a screenshot on WhatsApp. The Wajom support team will help you set it up.')}</p>
		<div class="b-actions"><a class="b-btn white" href="https://wa.me/60108102455?text=Hi%20saya%20perlukan%20bantuan%20tutorial%20Wajom" target="_blank" rel="noopener">{copy('Tanya di WhatsApp', 'Ask on WhatsApp')}</a></div>
	</div>
	<WShape />
</section>

<VideoModal bind:isOpen={isVideoModalOpen} />
