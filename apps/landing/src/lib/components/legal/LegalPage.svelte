<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { copy, say, type Pair } from '../course/copy';
	import WShape from '../brand/WShape.svelte';
	import { initializeLocale, locale } from '$lib/i18n.svelte';
	import { COMPANY, whatsappLink } from '$lib/data/company';
	import Art from './Art.svelte';
	import Mark from './Mark.svelte';
	import { POLICIES, type PolicyKind, type Fact, type Section } from './policies';

	let {
		kind,
		lang,
		title,
		intro,
		facts,
		sections
	}: {
		kind: PolicyKind;
		/** Language of the policy text itself. It does not follow the site's switch. */
		lang: 'ms' | 'en';
		title: string;
		intro: Snippet;
		facts: Fact[];
		sections: Section[];
	} = $props();

	const others = $derived(POLICIES.filter((p) => p.kind !== kind));
	const titleOf = (id: string) => sections.find((s) => s.id === id)?.title ?? '';
	// The Refund Policy stays in English from top to bottom, as the payment gateway asks.
	const plain = (pair: Pair) => (lang === 'en' ? pair[1] : say(pair));
	const shortNote: Pair = $derived(
		lang === 'en'
			? ['', 'The main points in plain words. The full text is below.']
			: ['Perkara utama dalam ayat mudah. Teks penuh ada di bawah.', 'The main points in plain words. The full text below is in Malay.']
	);

	let article: HTMLElement;
	let list: HTMLElement;
	let current = $state(-1);

	onMount(() => {
		initializeLocale();
		const marks = sections.map((s) => document.getElementById(s.id)!);
		let queued = 0;
		function update() {
			queued = 0;
			const edge = innerHeight * 0.3;
			let index = -1;
			marks.forEach((el, i) => { if (el.getBoundingClientRect().top <= edge) index = i; });
			// A last, short section may never reach the edge.
			if (article.getBoundingClientRect().bottom <= innerHeight) index = marks.length - 1;
			if (index === current) return;
			current = index;
			const link = list.children[Math.max(0, index)] as HTMLElement;
			if (list.scrollHeight > list.clientHeight) list.scrollTop = link.offsetTop - list.clientHeight / 2;
		}
		const queue = () => (queued ||= requestAnimationFrame(update));
		update();
		addEventListener('scroll', queue, { passive: true });
		addEventListener('resize', queue);
		return () => {
			cancelAnimationFrame(queued);
			removeEventListener('scroll', queue);
			removeEventListener('resize', queue);
		};
	});
</script>

<section class="hero under-nav g-{kind}">
	<div class="wrap">
		<div class="words" {lang}>
			<h1 class="b-h1">{title}</h1>
			<p>{@render intro()}</p>
		</div>
		<div class="picture"><Art {kind} /></div>
		<nav aria-label={copy('Polisi dan terma', 'Policies and terms')}>
			{#each POLICIES as p (p.kind)}
				<a href={p.href} class="g-{p.kind}" class:on={p.kind === kind} aria-current={p.kind === kind ? 'page' : undefined}><span>{say(p.name)}</span></a>
			{/each}
		</nav>
	</div>
</section>

<section class="short" id="{lang === 'en' ? 'in-short' : 'ringkasnya'}" lang={lang === 'en' ? 'en' : undefined}>
	<div class="wrap">
		<div class="head">
			<h2 class="b-h2">{plain(['Ringkasnya', 'In short'])}</h2>
			<p>{plain(shortNote)}</p>
		</div>
		<ul class="facts n{facts.length}">
			{#each facts as fact (fact.text[1])}
				<li>
					<a href="#{fact.to}">
						<span class="mark"><Mark kind={fact.mark} n={fact.n} /></span>
						<strong>{plain(fact.text)}</strong>
						<span class="from" {lang}>{titleOf(fact.to)}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<div class="wrap reading">
	<nav class="toc" id="contents" aria-label={copy('Kandungan', 'Contents')}>
		<h2>{copy('Kandungan', 'Contents')}</h2>
		<ol bind:this={list} {lang}>
			{#each sections as s, i (s.id)}
				<li class:sub={s.level === 3}><a href="#{s.id}" aria-current={i === current ? 'location' : undefined}>{s.title}</a></li>
			{/each}
		</ol>
	</nav>

	<article bind:this={article} {lang}>
		{#each sections as s (s.id)}
			<section id={s.id} class:bare={s.bare}>
				{#if !s.bare}<svelte:element this={s.level === 3 ? 'h3' : 'h2'} class="title">{s.title}</svelte:element>{/if}
				{@render s.body()}
			</section>
		{/each}
	</article>

	<a class="where" class:show={current >= 0} href="#contents" tabindex={current >= 0 ? undefined : -1}>
		<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="M7 2h11M5 8h11M3 14h11" /></svg>
		<span class="sr">{copy('Kembali ke kandungan. Anda di:', 'Back to contents. You are at:')}</span>
		<span class="now" {lang}>{sections[Math.max(0, current)].title}</span>
	</a>
</div>

<section class="others" aria-labelledby="other-policies">
	<div class="wrap">
		<h2 class="b-h2" id="other-policies">{copy('Polisi lain', 'Other policies')}</h2>
		<ul>
			{#each others as p (p.kind)}
				<li><a class="g-{p.kind}" href={p.href}><strong>{say(p.name)}</strong><Art kind={p.kind} /></a></li>
			{/each}
		</ul>
	</div>
</section>

<section class="b-green b-close" id="hubungi">
	<div class="wrap">
		<h2 class="b-h2">{copy('Ada yang belum jelas? Tanya kami.', 'Something still unclear? Ask us.')}</h2>
		<p class="b-lead">{locale.current === 'en' ? COMPANY.hoursEn : COMPANY.hoursMs}</p>
		<div class="b-actions">
			<a class="b-btn white" href={whatsappLink()} target="_blank" rel="noopener">WhatsApp {COMPANY.phoneDisplay}</a>
			<a class="b-btn ghost" href="mailto:{COMPANY.email}">{COMPANY.email}</a>
		</div>
	</div>
	<WShape />
</section>

<style>
	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

	/* Every policy owns one brand colour: on its tab, its opening and its tile. */
	.g-privacy { --ground: #0c5f48; --on: #fff; }
	.g-terms { --ground: #0a0f0d; --on: #fff; }
	.g-refund { --ground: #4ec294; --on: #0a0f0d; }
	.g-shipping { --ground: #189f77; --on: #fff; }
	.g-service { --ground: #e6f4ef; --on: #0a0f0d; }
	:global([data-theme='dark']) .g-terms { --ground: #16211d; }

	.hero { overflow: hidden; padding: 0; background: var(--ground); color: var(--on); }
	.hero .wrap { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 0 clamp(32px, 6vw, 96px); align-items: center; }
	.words { padding: 40px 0; }
	.hero h1 { color: inherit; max-width: 11em; }
	.words p { max-width: 27em; margin: 18px 0 0; font-size: 1.1875rem; font-weight: 600; line-height: 1.45; }
	.picture { padding: clamp(24px, 3vw, 44px) 0 clamp(32px, 4vw, 56px); }
	.hero nav { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; align-items: end; margin-bottom: -1px; padding-right: 23px; }
	.hero nav a { position: relative; display: flex; align-items: flex-end; height: 68px; padding: 0 12px 16px 20px; color: var(--on); font-weight: 600; font-size: 1.1875rem; line-height: 1.25; transition: height 0.3s var(--ease-out); }
	.hero nav a::before { content: ''; position: absolute; inset: 0; border-radius: 34px 0 0 0; background: var(--ground); transform: skewX(-14.3deg); transform-origin: 0 100%; }
	.hero nav span { position: relative; }
	.hero nav a.on { --ground: var(--bg); --on: var(--ink); height: 92px; font: 700 1.3125rem/1.2 var(--serif); letter-spacing: -0.02em; }
	.hero nav a.on::before { border-radius: 46px 0 0 0; }
	.hero nav a:focus-visible { outline: 0; }
	.hero nav a:focus-visible::before { outline: 3px solid var(--on); outline-offset: -7px; }
	@media (hover: hover) { .hero nav a:not(.on):hover { height: 78px; } .hero nav a:hover span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; } }

	.short { padding: clamp(56px, 6.5vw, 92px) 0 0; }
	.head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px 40px; margin-bottom: clamp(24px, 3vw, 40px); }
	.head p { margin: 0; color: var(--ink-2); }
	.facts { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 14px; margin: 0; padding: 0; list-style: none; }
	.facts li { --main: #0c5f48; --hole: #e6f4ef; --pop: #189f77; --text: #0a0f0d; grid-column: span 5; }
	.facts li:nth-child(4n + 1), .facts li:nth-child(4n) { grid-column: span 7; }
	.facts li:nth-child(1) { --main: #fff; --hole: #0c5f48; --pop: #4ec294; --text: #fff; }
	.facts li:nth-child(4) { --hole: #4ec294; --pop: #fff; }
	.facts.n3 li { grid-column: span 4; }
	.facts a { display: flex; flex-direction: column; height: 100%; min-height: 268px; padding: clamp(24px, 2.8vw, 40px); background: var(--hole); color: var(--text); }
	.facts li:nth-child(1) a { border-radius: clamp(56px, 8vw, 120px) 0 0 0; padding-left: clamp(36px, 4.4vw, 64px); }
	.facts .mark { display: flex; height: 92px; margin-bottom: 28px; }
	.facts .mark > :global(svg) { width: auto; height: 100%; }
	/* The wide panels have room for a large picture beside the words. */
	@media (min-width: 861px) {
		.facts:not(.n3) li:is(:nth-child(4n + 1), :nth-child(4n)) a { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: 1fr auto; gap: 0 clamp(20px, 3vw, 48px); min-height: 300px; }
		.facts:not(.n3) li:is(:nth-child(4n + 1), :nth-child(4n)) .mark { grid-column: 2; grid-row: 1 / 3; align-self: center; height: auto; width: clamp(120px, 15vw, 212px); margin: 0; }
		.facts:not(.n3) li:is(:nth-child(4n + 1), :nth-child(4n)) .mark > :global(svg) { width: 100%; height: auto; }
		.facts:not(.n3) li:is(:nth-child(4n + 1), :nth-child(4n)) strong { align-self: center; max-width: 13em; font-size: clamp(1.4375rem, 2.3vw, 1.875rem); }
	}
	.facts strong { max-width: 17em; margin-bottom: 18px; font: 700 clamp(1.3125rem, 2vw, 1.625rem)/1.2 var(--serif); letter-spacing: -0.025em; text-wrap: pretty; }
	.from { margin-top: auto; font-weight: 600; line-height: 1.4; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	@media (hover: hover) { .facts a:hover .from { text-decoration-thickness: 4px; } }

	.reading { position: relative; display: grid; grid-template-columns: 288px minmax(0, 1fr); gap: clamp(48px, 7vw, 104px); align-items: start; padding-block: clamp(72px, 8vw, 120px) clamp(72px, 9vw, 128px); }
	.toc { position: sticky; margin-left: -18px; top: calc(var(--nav-h) + 24px); display: flex; flex-direction: column; max-height: calc(100dvh - var(--nav-h) - 48px); scroll-margin-top: calc(var(--nav-h) + 16px); }
	.toc h2 { margin: 0 0 12px; padding-left: 18px; font: 700 1.3125rem/1.2 var(--serif); letter-spacing: -0.02em; }
	.toc ol { position: relative; min-height: 0; margin: 0; padding: 0; overflow-y: auto; list-style: none; scrollbar-width: thin; }
	.toc a { position: relative; display: block; padding: 8px 14px 8px 18px; border-radius: 18px 18px 18px 0; color: var(--ink-2); font-weight: 500; font-size: 1rem; line-height: 1.35; }
	.toc .sub a { padding-left: 34px; }
	.toc a:hover { text-decoration: underline; text-underline-offset: 4px; }
	.toc a:focus-visible { outline-offset: -3px; }
	.toc a[aria-current] { background: #0c5f48; color: #fff; font-weight: 600; }

	article { min-width: 0; font: 400 1.0625rem/1.7 var(--sans); color: var(--ink-2); overflow-wrap: break-word; }
	article > section { padding: 0; scroll-margin-top: calc(var(--nav-h) + 24px); }
	article > section + section { margin-top: clamp(52px, 5vw, 72px); }
	article .title { max-width: 24em; margin: 0 0 14px; color: var(--ink); font: 700 clamp(1.5rem, 2.3vw, 1.875rem)/1.15 var(--serif); letter-spacing: -0.03em; text-wrap: balance; }
	article h3.title { font-size: clamp(1.3125rem, 1.9vw, 1.5rem); }
	/* 35rem holds about 70 characters. Figures may run wider. */
	article :global(:is(p, ul)) { max-width: 35rem; margin: 0; }
	article :global(:is(p, ul) + :is(p, ul)) { margin-top: 16px; }
	article :global(ul) { padding: 0; list-style: none; }
	article :global(li) { position: relative; padding-left: 26px; }
	article :global(li + li) { margin-top: 10px; }
	article :global(ul > li::before) { content: ''; position: absolute; left: 4px; top: 0.5em; width: 7px; height: 14px; border-radius: 4px 0 0 0; background: #189f77; transform: skewX(-14.3deg); }
	article :global(strong) { color: var(--ink); font-weight: 700; }
	article :global(:is(p, li, dd) a) { color: var(--brand-ink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
	article :global(:is(p, li, dd) a:hover) { text-decoration-thickness: 2px; }
	article :global(section > .b-btn) { margin-top: 24px; }

	article :global(.company-details) { border: 0; padding: clamp(32px, 4.5vw, 60px) clamp(24px, 4vw, 56px); border-radius: clamp(56px, 8vw, 104px) 0 0 0; background: var(--mint); }
	article :global(.company-details h2) { margin: 0 0 24px; color: var(--ink); font: 700 clamp(1.5rem, 2.3vw, 1.875rem)/1.15 var(--serif); letter-spacing: -0.03em; }
	article :global(.company-details dl > div) { border-color: var(--rule-2); }
	article :global(.company-details dt) { padding: 0; color: var(--ink-2); font: 500 1rem/1.6 var(--sans); letter-spacing: 0; }
	article :global(.company-details dd) { font-size: 1.0625rem; font-weight: 600; }

	.where { display: none; }

	.others { padding: 0 0 clamp(72px, 9vw, 128px); }
	.others ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin: clamp(24px, 3vw, 40px) 0 0; padding: 0; list-style: none; }
	.others a { display: flex; flex-direction: column; justify-content: space-between; gap: 24px; height: 100%; overflow: hidden; padding: 26px 24px 0 28px; background: var(--ground); color: var(--on); }
	.others li:first-child a { border-radius: clamp(40px, 5vw, 72px) 0 0 0; padding-left: 40px; }
	.others strong { font: 700 clamp(1.25rem, 1.8vw, 1.5rem)/1.2 var(--serif); letter-spacing: -0.025em; }
	.others a :global(.art) { width: 88%; margin: 0 0 20px auto; transition: translate 0.3s var(--ease-out); }
	@media (hover: hover) { .others a:hover strong { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; } .others a:hover :global(.art) { translate: 0 -6px; } }

	.b-close { padding: clamp(64px, 8vw, 112px) 0; }
	.b-close .b-h2 { max-width: 15em; }

	@media (max-width: 1000px) {
		.reading { display: block; }
		.toc { position: static; margin-left: 0; max-height: none; margin-bottom: 64px; padding: 32px 20px 26px; border-radius: clamp(48px, 8vw, 72px) 0 0 0; background: var(--mint); }
		.toc h2 { padding-left: 12px; }
		.toc ol { overflow: visible; }
		.toc a, .toc a[aria-current] { padding: 10px 12px; background: none; color: var(--ink); font-weight: 500; }
		.toc .sub a { padding-left: 28px; }
		/* Names the section being read, and leads back to the list. */
		.where { position: sticky; z-index: 5; bottom: 30px; display: flex; align-items: center; gap: 12px; width: fit-content; max-width: calc(100% - 76px); min-height: 48px; margin-top: 40px; padding: 10px 20px; border-radius: 24px 24px 24px 0; background: #0c5f48; box-shadow: 0 0 0 3px var(--bg); color: #fff; font-weight: 600; font-size: 1rem; line-height: 1.3; visibility: hidden; }
		.where.show { visibility: visible; }
		.where svg { flex: none; }
		.now { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
	}
	@media (max-width: 860px) {
		.facts li:nth-child(n) { grid-column: 1 / -1; }
		.facts a { display: grid; grid-template-columns: 88px minmax(0, 1fr); gap: 0 24px; align-items: start; min-height: 0; }
		.facts .mark { grid-row: span 2; height: 64px; margin: 0; }
		.facts .mark > :global(svg) { max-width: 100%; }
		.facts strong { margin-bottom: 12px; }
		.others ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.others strong { font-size: 1.1875rem; }
		.hero nav a { font-size: 1.0625rem; padding-inline: 12px 4px; }
		.hero nav a.on { font-size: 1.125rem; }
		/* White on this green needs 19px; these labels are smaller. */
		.hero nav a.g-shipping:not(.on) { --on: #0a0f0d; }
	}
	@media (max-width: 700px) {
		.hero .wrap { grid-template-columns: minmax(0, 1fr); }
		.words { order: 1; padding: 28px 0 8px; }
		.words p { margin-top: 14px; }
		.picture { order: 2; width: min(100%, 330px); margin-left: auto; padding: 20px 0 32px; }
		/* Five leaning tabs do not fit a phone: here they are bubbles on two rows. */
		.hero nav { order: 3; display: flex; flex-wrap: wrap; gap: 8px; padding: 0 0 32px; }
		.hero nav a, .hero nav a.on { height: auto; min-height: 44px; align-items: center; padding: 9px 15px; font: 600 1.0625rem/1.25 var(--sans); letter-spacing: 0; }
		.hero nav a::before, .hero nav a.on::before { border-radius: 20px 20px 20px 0; transform: none; }
	}
	@media (max-width: 480px) {
		.facts a { grid-template-columns: 60px minmax(0, 1fr); gap: 0 18px; padding: 24px 20px; }
		.facts li:nth-child(1) a { padding: 34px 20px 26px 26px; }
		.facts .mark { height: 54px; }
		.others a { padding: 20px 16px 0; }
		.others li:first-child a { padding-left: 24px; }
	}
	@media (prefers-reduced-motion: reduce) { .hero nav a, .others a :global(.art) { transition: none; } }

	@media print {
		:global(:root), :global([data-theme='dark']) { --bg: #fff; --ink: #000; --ink-2: #000; --mint: #fff; --brand-ink: #000; --rule-2: #999; }
		:global(:is(header, footer, .wa-float-btn, astro-dev-toolbar)) { display: none !important; }
		:global(body) { background: #fff; color: #000; }
		.picture, .hero nav, .toc, .where, .others, .b-close > :global(svg), .facts .mark, .from, article :global(.screen-only) { display: none !important; }
		.hero, .b-close { margin: 0 !important; border: 0 !important; padding: 0; background: none; color: #000; }
		.hero .wrap, .reading, .facts { display: block; }
		.wrap { max-width: none; padding-inline: 0; }
		.words { padding: 0 0 12pt; }
		.hero h1 { font-size: 24pt; }
		.words p { margin-top: 4pt; font-size: 10.5pt; }
		.short .b-h2 { font-size: 14pt; }
		.head { margin-bottom: 5pt; font-size: 10.5pt; }
		.short, .reading { padding: 12pt 0; }
		.facts li:nth-child(n) a { display: block !important; min-height: 0 !important; padding: 0; border-radius: 0; background: none; color: #000; }
		.facts li { padding: 3pt 0; }
		.facts li:nth-child(n) strong { max-width: none !important; margin: 0; font: 500 10.5pt/1.4 var(--sans) !important; letter-spacing: 0; }
		article { font-size: 10.5pt; line-height: 1.5; }
		article > section + section { margin-top: 16pt; }
		article .title { font-size: 14pt; break-after: avoid; margin-bottom: 5pt; }
		article :global(:is(p, ul)) { max-width: none; }
		article :global(:is(li, .company-details)) { break-inside: avoid; }
		article :global(.company-details) { padding: 0; border-radius: 0; }
		.b-close :global(.b-btn) { min-height: 0; padding: 0; background: none; box-shadow: none; color: #000; }
		.b-close .b-h2 { font-size: 14pt; }
		.b-close .b-lead { color: #000; font-size: 10.5pt; margin-top: 4pt; }
		.b-close .b-actions { margin-top: 6pt; }
	}
</style>
