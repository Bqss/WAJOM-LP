<script lang="ts">
	import { copy, say } from '$lib/components/course/copy';
	import { icons } from '$lib/components/features/icons';
	import type { TutorialMeta } from '$lib/data/tutorials.ms';
	import { locale } from '$lib/i18n.svelte';
	import Art from './Art.svelte';
	import GuideLink from './GuideLink.svelte';
	import { GUIDES } from './guides';

	// What people come here to do once they are connected. One panel per goal.
	let { list }: { list: TutorialMeta[] } = $props();
	const pick = (...ids: number[]) => ids.map((id) => list.find((item) => item.id === id)).filter((item) => item !== undefined);
	const art: Record<number, [string, string?]> = { 8: icons.integration, 9: icons['grab-group'], 10: icons.list, 12: icons['bot-form'], 11: icons.campaign, 5: icons['evergreen-campaign'], 13: icons['loop-message'] };
	let smart = $derived(pick(29)[0]);
	let plan = $derived(pick(4)[0]);
	// Svelte keeps the server's src while hydrating, so the language is applied right after.
	let shot = $state('');
	$effect(() => {
		shot = locale.current === 'en' ? '-en' : '';
	});
</script>

<section class="goals b-sec">
	<div class="wrap">
		<h2 class="b-h2">{copy('Dah bersambung? Pilih yang anda nak buat.', 'Connected? Pick what you want to do.')}</h2>

		<div class="panel gather">
			<div class="text">
				<h3>{copy('Kumpul nombor prospek', 'Collect prospect numbers')}</h3>
				<ul>{#each pick(9, 8, 10, 12) as item (item.id)}<li><GuideLink {item} icon={art[item.id]} note /></li>{/each}</ul>
			</div>
			<div class="pic"><Art topic="gather" /></div>
		</div>

		<div class="panel send">
			<div class="shot"><img src="/images/smart-campaign/sc-05-gambaran{shot}.png" alt={copy('Gambar skrin Smart Campaign dengan empat langkah mesej', 'Screenshot of Smart Campaign with four message steps')} width="1000" height="863" loading="lazy" decoding="async" /></div>
			<div class="text">
				<h3>{copy('Hantar mesej dan susulan', 'Send messages and follow-ups')}</h3>
				<a class="main" href="/tutorials/{smart.slug}" title={smart.title}><strong>{say(GUIDES[29].label)}</strong><span>{say(GUIDES[29].note)}</span><small>{smart.duration}</small></a>
				<ul>{#each pick(11, 5, 13) as item (item.id)}<li><GuideLink {item} icon={art[item.id]} note /></li>{/each}</ul>
			</div>
		</div>

		<div class="duo">
			<div class="panel chat">
				<div class="pic"><Art topic="chat" /></div>
				<div class="text">
					<h3>{copy('Biar Chat AI yang jawab', 'Let Chat AI do the answering')}</h3>
					<ul>{#each pick(7, 6) as item (item.id)}<li><GuideLink {item} note /></li>{/each}</ul>
				</div>
			</div>
			<a class="panel plan" href="/tutorials/{plan.slug}" title={plan.title}>
				<h3>{copy('Trial dah nak habis?', 'Trial running out?')}</h3>
				<p><strong>{say(GUIDES[4].label)}</strong><small>{plan.duration}</small></p>
				<div class="pic"><Art topic="plan" /></div>
			</a>
		</div>
	</div>
</section>

<style>
	h2 { margin-bottom: clamp(32px, 4vw, 52px); }
	h3 { margin: 0; color: inherit; font: 700 clamp(1.5rem, 2.3vw, 2rem)/1.12 var(--serif); letter-spacing: -0.03em; }
	ul { margin: 0; padding: 0; list-style: none; }
	.panel { position: relative; overflow: hidden; margin-top: 16px; border-radius: clamp(56px, 8vw, 120px) 0 0 0; }

	.gather { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); background: #0c5f48; color: #fff; }
	.gather .text { align-self: center; padding: clamp(40px, 5vw, 72px) 0 clamp(36px, 4.4vw, 60px) clamp(28px, 4.6vw, 64px); }
	.gather h3, .send h3 { margin-bottom: 20px; }
	.gather .pic { align-self: end; padding-top: 48px; }

	.send { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); background: #4ec294; color: #0a0f0d; --tile: #0a0f0d; --tile-ink: #fff; }
	.shot { position: relative; align-self: stretch; min-height: 520px; margin: clamp(40px, 5vw, 72px) 0 0 clamp(28px, 4.6vw, 64px); overflow: hidden; border-radius: clamp(40px, 5vw, 72px) 0 0 0; background: #fff; }
	/* Crop to the steps themselves: the toolbar and the empty margins stay outside. */
	.shot img { position: absolute; left: -33%; top: 0; translate: 0 -7.9%; width: 166%; max-width: none; height: auto; }
	.send .text { align-self: center; padding: clamp(40px, 5vw, 72px) clamp(28px, 4.6vw, 64px) clamp(36px, 4.4vw, 60px) 0; }
	.main { display: block; margin-bottom: 14px; padding: 22px 26px 24px; border-radius: 26px 26px 26px 0; background: #fff; color: #0a0f0d; }
	.main strong { display: block; font: 700 1.5rem/1.15 var(--serif); letter-spacing: -0.025em; }
	.main span { display: block; margin: 6px 0 8px; line-height: 1.45; }
	.main small { font-size: 1rem; font-weight: 600; }
	.main:hover strong, .plan:hover strong { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }

	.duo { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 16px; }
	.chat { display: grid; align-content: space-between; gap: 40px; padding: clamp(40px, 5vw, 64px) clamp(28px, 4.6vw, 64px) clamp(36px, 4vw, 52px); background: #0a0f0d; color: #fff; }
	.chat .pic { max-width: 480px; }
	.chat h3 { margin-bottom: 12px; }
	:global([data-theme='dark']) .chat { background: #16211d; }
	.plan { display: flex; flex-direction: column; min-height: 480px; padding: clamp(40px, 5vw, 64px) 0 0 clamp(28px, 4vw, 52px); background: #189f77; color: #0a0f0d; }
	.plan h3 { max-width: 8em; }
	.plan p { margin: 14px 24px 24px 0; font-size: 1.1875rem; font-weight: 600; }
	.plan strong { display: block; font-weight: 600; }
	.plan small { display: block; margin-top: 4px; font-size: 1.1875rem; }
	.plan .pic { margin-top: auto; }

	@media (max-width: 900px) {
		.gather, .send, .duo { grid-template-columns: minmax(0, 1fr); gap: 0; }
		.gather .text { padding: 48px 24px 8px 28px; }
		.gather .pic { width: calc(100% - 28px); max-width: 560px; margin-left: auto; padding-top: 24px; }
		.send .text { order: -1; padding: 48px 24px 0 28px; }
		.shot { min-height: 0; aspect-ratio: 1 / 0.86; margin: 28px 0 0 28px; }
		.chat { padding: 48px 24px 36px 28px; }
		.plan { min-height: 0; padding: 48px 0 0 28px; }
		.plan .pic { max-width: 420px; width: 100%; align-self: end; }
	}
</style>
