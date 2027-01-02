<script lang="ts">
	import { copy, say, type Pair } from '$lib/components/course/copy';
	import { t } from '$lib/i18n.svelte';
	import { Loop } from './loop.svelte';
	import PersonaArt from './PersonaArt.svelte';

	let { personas }: { personas: { name: string; body: string; tags: string[] }[] } = $props();

	const loop = new Loop([4200, 4200, 4200, 4200], 0);
	const asks: Pair[] = [
		['Macam mana saya nak mula?', 'How do I get started?'],
		['Boleh tengok rumah Sabtu ni?', 'Can I view the house this Saturday?'],
		['Polisi saya tamat bila?', 'When does my policy end?'],
		['Saya baru nak belajar emas.', 'I am just learning about gold.']
	];
</script>

<section class="b-sec who" id="target-audience">
	<div class="wrap">
		<h2 class="b-h2">{t('home.audienceTitle')}</h2>
		<ul
			use:loop.watch
			onpointerleave={(e) => e.pointerType === 'mouse' && loop.release()}
			onfocusout={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && loop.release()}
		>
			{#each personas as p, i (p.name)}
				<li class:open={loop.step === i} onpointerenter={(e) => e.pointerType === 'mouse' && loop.hold(i)}>
					<div class="text">
						<h3><button type="button" aria-expanded={loop.step === i} onclick={() => loop.select(i)} onfocus={(e) => e.currentTarget.matches(':focus-visible') && loop.hold(i)}>{p.name}</button></h3>
						<div class="more" inert={loop.step !== i}>
							<p>{p.body}</p>
							<ul class="tags">{#each p.tags as tag (tag)}<li>{tag}</li>{/each}</ul>
						</div>
					</div>
					<p class="bubble" aria-hidden="true">{say(asks[i])}</p>
					<PersonaArt {i} />
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	h2 { margin-bottom: clamp(32px, 4vw, 48px); }
	.wrap > ul { display: flex; gap: 12px; margin: 0; padding: 0; list-style: none; }
	.wrap > ul > li { position: relative; flex: 1 1 0; height: 490px; overflow: hidden; border-radius: 48px 0 0 0; background: #0a0f0d; color: #fff; transition: flex-grow 0.8s var(--ease-out); }
	.wrap > ul > li:nth-child(2) { background: #4ec294; color: #0a0f0d; }
	.wrap > ul > li:nth-child(3) { background: #0c5f48; }
	.wrap > ul > li:nth-child(4) { background: #e6f4ef; color: #0a0f0d; }
	.wrap > ul > li.open { flex-grow: 3.1; }
	.text { position: relative; z-index: 1; padding: 34px 26px 0 32px; }
	h3 { margin: 0; max-width: 8em; color: inherit; font: 700 clamp(1.1875rem, 1.6vw, 1.4375rem)/1.16 var(--serif); letter-spacing: -0.025em; }
	h3 button { padding: 0; border: 0; background: none; color: inherit; font: inherit; letter-spacing: inherit; text-align: left; cursor: pointer; }
	h3 button::after { content: ""; position: absolute; inset: 0; height: 490px; }
	.more { width: 340px; margin-top: 12px; opacity: 0; transition: opacity 0.2s ease; }
	.open .more { opacity: 1; transition: opacity 0.4s ease 0.3s; }
	.more p { margin: 0; line-height: 1.5; }
	.tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 16px 0 0; padding: 0; list-style: none; }
	.tags li { padding: 5px 13px; border-radius: 99px; box-shadow: inset 0 0 0 1.5px currentColor; font-weight: 600; font-size: 0.9375rem; line-height: 1.4; }
	li :global(svg) { position: absolute; right: 24px; bottom: 0; width: 320px; height: auto; transition: translate 0.8s var(--ease-out); }
	.wrap > ul > li:not(.open) :global(svg) { translate: 78px 20px; }
	.bubble { position: absolute; z-index: 1; left: 32px; bottom: 44px; max-width: 11em; margin: 0; padding: 13px 18px; border-radius: 20px 20px 0 20px; background: #fff; color: #0a0f0d; font-weight: 600; font-size: 1rem; line-height: 1.35; opacity: 0; scale: 0.6; transform-origin: 100% 100%; transition: opacity 0.15s ease, scale 0.4s var(--ease-out); }
	.open .bubble { opacity: 1; scale: 1; transition-delay: 0.55s; }

	@media (max-width: 860px) {
		.wrap > ul { flex-direction: column; }
		.wrap > ul > li { flex: none; height: 92px; transition: height 0.7s var(--ease-out); }
		.wrap > ul > li.open { height: 430px; }
		h3 { max-width: none; }
		.more { width: auto; max-width: 420px; }
		li :global(svg) { right: 16px; width: 190px; }
		.wrap > ul > li:not(.open) :global(svg) { translate: 0 110px; }
		.bubble { left: 24px; bottom: 28px; max-width: 8.6em; }
	}
	@media (prefers-reduced-motion: reduce) { .who * { transition: none !important; } }
</style>
