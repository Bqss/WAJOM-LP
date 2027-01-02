<script lang="ts">
	import { onMount } from 'svelte';
	import Answers from '$lib/components/contact/Answers.svelte';
	import Composer from '$lib/components/contact/Composer.svelte';
	import NameCard from '$lib/components/contact/NameCard.svelte';
	import Week from '$lib/components/contact/Week.svelte';
	import { officeStatus, type Status } from '$lib/components/contact/hours';
	import { initializeLocale } from '$lib/i18n.svelte';

	// Filled in after mount: the server cannot know when the page is read.
	let status = $state<Status | null>(null);

	onMount(() => {
		initializeLocale();
		const look = () => (status = officeStatus(new Date()));
		look();
		const timer = setInterval(look, 15_000);
		return () => clearInterval(timer);
	});
</script>

<Composer {status} />
<Week {status} />
<Answers />
<NameCard />
