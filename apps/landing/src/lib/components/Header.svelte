<script lang="ts">
	import { onMount, tick } from 'svelte';
	import ResourceCards from '$lib/components/ResourceCards.svelte';
	import { copy } from '$lib/components/course/copy';
	import { TRIAL_URL } from '$lib/data/course';
	import { initializeLocale, locale, setLocale, t } from '$lib/i18n.svelte';

	let { path = '/' }: { path?: string } = $props();
	const uid = $props.id();

	const links = [
		['/', 'nav.main'],
		['/about', 'nav.about'],
		['/features', 'nav.features'],
		['/pricing', 'nav.pricing']
	] as const;
	const RESOURCES = links.length;

	let theme = $state('light');
	let open = $state(false);
	let menuButton: HTMLButtonElement;

	const isCurrent = (href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`));
	const inResources = $derived(isCurrent('/course') || isCurrent('/tutorials'));
	const current = $derived(inResources ? RESOURCES : links.findIndex(([href]) => isCurrent(href)));

	// "Resources" opens a panel on hover (mouse), click, Enter or Space.
	let moreButton: HTMLButtonElement;
	let panel: HTMLElement;
	let ready = $state(false);
	let panelOpen = $state(false);
	let near = $state(false); // fetch the course photo once someone reaches for the header
	let pinned = false; // opened or confirmed by a click, so the next click closes it
	let timer: ReturnType<typeof setTimeout> | undefined;

	function setPanel(next: boolean, pin = false) {
		clearTimeout(timer);
		panelOpen = next;
		pinned = next && pin;
	}
	function hoverPanel(e: PointerEvent, next: boolean) {
		if (e.pointerType !== 'mouse') return;
		clearTimeout(timer);
		if (next !== panelOpen) timer = setTimeout(() => setPanel(next), next ? 60 : 240);
	}
	function toggleResources() {
		gliding = true;
		setPanel(!(panelOpen && pinned), true);
	}
	const inMenu = (target: EventTarget | null) => target instanceof Node && (moreButton.contains(target) || panel.contains(target));
	function leaveFocus(e: FocusEvent) {
		if (e.relatedTarget && !inMenu(e.relatedTarget)) setPanel(false);
	}

	// One white bubble marks the current page, follows the pointer along the menu
	// and rests on Resources while its panel is open.
	let nav: HTMLElement;
	let hovered = $state(-1);
	const lit = $derived(panelOpen ? RESOURCES : hovered >= 0 ? hovered : current);
	let bubble = $state({ x: 0, w: 0 });
	let gliding = $state(false);

	function glide() {
		const link = nav?.querySelectorAll<HTMLElement>(':scope > :is(a, button)')[lit];
		if (link) bubble = { x: link.offsetLeft, w: link.offsetWidth };
	}

	// The phone menu has the same white bubble, resting on the current page and following the pointer.
	let sheetNav: HTMLElement;
	let sheetHover = $state(-1);
	let sheetGliding = $state(false);
	let sheetBubble = $state({ x: 0, y: 0, w: 0, h: 0, on: false });
	const sheetLit = $derived(sheetHover >= 0 ? sheetHover : current < RESOURCES ? current : -1);

	function sheetGlide() {
		const link = sheetNav?.querySelectorAll<HTMLElement>(':scope > a')[sheetLit];
		if (!link) {
			sheetBubble = { ...sheetBubble, on: false };
			return;
		}
		sheetBubble = { x: link.offsetLeft, y: link.offsetTop, w: link.offsetWidth, h: link.offsetHeight, on: true };
	}
	function leaveSheet(e: PointerEvent) {
		if (e.pointerType === 'mouse') sheetHover = -1;
	}
	function toggleSheet() {
		sheetHover = -1;
		sheetGliding = false;
		open = !open;
	}
	function point(e: PointerEvent, i: number) {
		if (e.pointerType !== 'mouse') return;
		gliding = true;
		hovered = i;
		hoverPanel(e, i === RESOURCES);
	}
	// The panel unrolls from under the bubble.
	const origin = $derived.by(() => {
		const left = (nav?.offsetLeft ?? 0) + bubble.x;
		return `--from:${left}px;--to:${left + bubble.w}px`;
	});

	$effect(() => {
		void [locale.current, lit];
		tick().then(glide);
	});

	$effect(() => {
		void [open, locale.current, sheetLit];
		if (open) tick().then(sheetGlide);
	});

	// While the phone menu is open the page behind it can neither scroll nor take focus.
	$effect(() => {
		document.documentElement.style.overflow = open ? 'hidden' : '';
		for (const el of document.querySelectorAll<HTMLElement>('main.flex-grow, footer')) el.inert = open;
	});

	onMount(() => {
		initializeLocale();
		const wide = matchMedia('(min-width: 1161px)');
		theme = document.documentElement.getAttribute('data-theme') || 'light';
		document.fonts?.ready.then(glide);
		ready = true;
		// Carry on if the visitor already opened the panel with the CSS-only version.
		if (nav.querySelector('.more:is(:hover, :focus)') || panel.matches(':hover, :focus-within')) setPanel(wide.matches);
		const close = () => {
			open = false;
			sheetHover = -1;
			sheetGliding = false;
			setPanel(false);
			tick().then(glide);
		};
		wide.addEventListener('change', close);
		return () => wide.removeEventListener('change', close);
	});

	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem('wajom-theme', theme);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key !== 'Escape') return;
		if (open) {
			open = false;
			sheetHover = -1;
			sheetGliding = false;
			menuButton.focus();
		} else if (panelOpen) {
			setPanel(false);
			moreButton.focus();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} onpointerdown={(e) => panelOpen && !inMenu(e.target) && setPanel(false)} />

{#snippet tools(scope: string)}
	<div class="lang" role="group" aria-label={t('language.label')}>
		<button type="button" aria-pressed={locale.current === 'ms'} aria-label="Bahasa Melayu" title="Bahasa Melayu" onclick={() => setLocale('ms')}>
			<svg viewBox="0 0 26 18" width="26" height="18" aria-hidden="true">
				<defs>
					<clipPath id={`my-${uid}-${scope}`}><rect width="26" height="18" rx="4" /></clipPath>
				</defs>
				<g clip-path={`url(#my-${uid}-${scope})`}>
					<rect width="26" height="18" fill="#fff" />
					<rect y="0" width="26" height="1.286" fill="#CC0001" />
					<rect y="2.571" width="26" height="1.286" fill="#CC0001" />
					<rect y="5.143" width="26" height="1.286" fill="#CC0001" />
					<rect y="7.714" width="26" height="1.286" fill="#CC0001" />
					<rect y="10.286" width="26" height="1.286" fill="#CC0001" />
					<rect y="12.857" width="26" height="1.286" fill="#CC0001" />
					<rect y="15.429" width="26" height="1.286" fill="#CC0001" />
					<rect width="13" height="10.286" fill="#010066" />
					<circle cx="4.75" cy="5.143" r="2.9" fill="#FFCC00" />
					<circle cx="5.9" cy="5.143" r="2.45" fill="#010066" />
					<polygon points="8.55,2.99 8.75,4.28 9.48,3.21 9.1,4.45 10.23,3.8 9.34,4.76 10.65,4.66 9.43,5.14 10.65,5.62 9.34,5.52 10.23,6.48 9.1,5.83 9.48,7.08 8.75,6 8.55,7.29 8.35,6 7.62,7.08 8,5.83 6.87,6.48 7.76,5.52 6.45,5.62 7.67,5.14 6.45,4.66 7.76,4.76 6.87,3.8 8,4.45 7.62,3.21 8.35,4.28" fill="#FFCC00" />
				</g>
				<rect class="flag-outline" x="0.5" y="0.5" width="25" height="17" rx="3.5" fill="none" stroke-width="1" />
			</svg>
		</button>
		<button type="button" aria-pressed={locale.current === 'en'} aria-label="English" title="English" onclick={() => setLocale('en')}>
			<svg viewBox="0 0 26 18" width="26" height="18" aria-hidden="true">
				<defs>
					<clipPath id={`uk-${uid}-${scope}`}><rect width="26" height="18" rx="4" /></clipPath>
				</defs>
				<g clip-path={`url(#uk-${uid}-${scope})`}>
					<rect width="26" height="18" fill="#012169" />
					<path d="M0 0 26 18M26 0 0 18" stroke="#fff" stroke-width="3.6" />
					<path d="M0 0 26 18M26 0 0 18" stroke="#C8102E" stroke-width="1.4" />
					<path d="M13 0v18M0 9h26" stroke="#fff" stroke-width="4.6" />
					<path d="M13 0v18M0 9h26" stroke="#C8102E" stroke-width="2.6" />
				</g>
				<rect class="flag-outline" x="0.5" y="0.5" width="25" height="17" rx="3.5" fill="none" stroke-width="1" />
			</svg>
		</button>
	</div>
	<button class="theme" type="button" onclick={toggleTheme} aria-label={theme === 'dark' ? (locale.current === 'en' ? 'Use light mode' : 'Guna mod cerah') : locale.current === 'en' ? 'Use dark mode' : 'Guna mod gelap'}>
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			{#if theme === 'dark'}
				<circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
			{:else}
				<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
			{/if}
		</svg>
	</button>
{/snippet}

<header class="topbar" class:open class:ready onpointerenter={() => (near = true)} onfocusin={() => (near = true)}>
	<div class="wrap">
		<div class="bar">
			<a class="mark" href="/" aria-label="Wajom">
				<svg viewBox="0 0 1080 1080" width="40" height="40" aria-hidden="true"><path fill="#fff" d="M77 818A540 540 0 1 1 239 989L11 1044Z" /><path fill="#0c5f48" d="M443 426H371A90 90 0 0 0 284 494L234 692A109 109 0 0 0 340 827H564A178 178 0 0 0 737 690L849 252H775A88 88 0 0 0 690 321L624 580A354 354 0 0 1 548 725L644 347H570A88 88 0 0 0 486 413L427 644A262 262 0 0 1 356 767Z" /></svg>
				<span>Wajom!</span>
			</a>

			<nav bind:this={nav} class="links" class:gliding aria-label={copy('Menu utama', 'Main menu')} onpointerleave={(e) => { hovered = -1; hoverPanel(e, false); }}>
				<i class:on={bubble.w > 0 && lit >= 0} style:width="{bubble.w}px" style:translate="{bubble.x}px 0" aria-hidden="true"></i>
				{#each links as [href, key], i (href)}
					<a {href} class:lit={lit === i} aria-current={isCurrent(href) ? 'page' : undefined} onpointerenter={(e) => point(e, i)}>{t(key)}</a>
				{/each}
				<button bind:this={moreButton} class="more" id="resources-{uid}" type="button" class:lit={lit === RESOURCES} aria-current={inResources ? 'true' : undefined} aria-expanded={panelOpen} aria-controls="panel-{uid}" onclick={toggleResources} onfocusout={leaveFocus} onpointerenter={(e) => point(e, RESOURCES)}>{t('nav.resources')}<svg viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 2.5 5 5 5-5" /></svg></button>
			</nav>

			<div bind:this={panel} class="panel" class:on={panelOpen} id="panel-{uid}" style={origin} inert={ready && !panelOpen} onfocusout={leaveFocus} onpointerenter={(e) => hoverPanel(e, true)} onpointerleave={(e) => hoverPanel(e, false)}>
				<div class="panel-in"><ResourceCards {near} {isCurrent} labelledby="resources-{uid}" onpick={() => setPanel(false)} /></div>
			</div>

			<div class="actions">
				<div class="desk">{@render tools('desk')}</div>
				<a class="login" href="https://portal.wajom.co/login" target="_blank" rel="noopener">{t('nav.login')}</a>
				<a class="try" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
				<button bind:this={menuButton} class="burger" type="button" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? t('nav.mobileClose') : t('nav.mobileOpen')} onclick={toggleSheet}><i></i><i></i><i></i></button>
			</div>
		</div>
	</div>

	<div class="sheet" id="menu-mobile" inert={!open}>
		<nav bind:this={sheetNav} aria-label={copy('Menu telefon', 'Mobile menu')} onpointerleave={leaveSheet}>
			<i class="sheet-bubble" class:on={sheetBubble.on} class:gliding={sheetGliding} style:translate="{sheetBubble.x}px {sheetBubble.y}px" style:width="{sheetBubble.w}px" style:height="{sheetBubble.h}px" aria-hidden="true"></i>
			{#each links as [href, key], i (href)}
				<a {href} style="--i:{i}" class:lit={sheetLit === i} aria-current={isCurrent(href) ? 'page' : undefined} onpointerenter={(e) => { if (e.pointerType === 'mouse') { sheetGliding = true; sheetHover = i; } }} onclick={() => { sheetHover = -1; sheetGliding = false; open = false; }}>{t(key)}</a>
			{/each}
			<div class="group" style="--i:{RESOURCES}">
				<p id="resources-menu-{uid}">{t('nav.resources')}</p>
				<ResourceCards compact {near} {isCurrent} labelledby="resources-menu-{uid}" onpick={() => (open = false)} />
			</div>
		</nav>
		<div class="sheet-foot">
			<a class="try sheet-cta" href={TRIAL_URL} target="_blank" rel="noopener">{copy('Cuba percuma', 'Try it free')}</a>
			<div class="sheet-tools">{@render tools('sheet')}<a class="login" href="https://portal.wajom.co/login" target="_blank" rel="noopener">{t('nav.login')}</a></div>
		</div>
	</div>
</header>

<style>
	/* A floating bar in the shape of the logo's chat bubble. The page colour runs on behind it. */
	.topbar { --bar-top: 12px; --bar-r: 32px; position: sticky; top: 0; z-index: 50; height: var(--nav-h); padding-top: var(--bar-top); color: #fff; pointer-events: none; }
	.topbar.open { z-index: 1000; }
	.wrap { position: relative; z-index: 1; }
	.bar { position: relative; display: flex; align-items: center; gap: 20px; height: 64px; padding: 0 10px 0 14px; border-radius: 32px 32px 32px 0; background: #0c5f48; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.16); pointer-events: auto; }
	.bar :focus-visible, .sheet :focus-visible { outline-color: #fff; }
	.mark { display: flex; align-items: center; gap: 10px; font: 700 1.375rem/1 var(--sans); letter-spacing: -0.01em; }
	.mark svg { transform-origin: 10% 95%; transition: rotate 0.5s cubic-bezier(0.3, 2.2, 0.5, 1); }
	.mark:hover svg { rotate: -12deg; }

	.links { position: relative; display: flex; margin-inline: auto; }
	.links > i { position: absolute; left: 0; top: 0; height: 100%; border-radius: 22px 22px 22px 0; background: #fff; opacity: 0; }
	.links > i.on { opacity: 1; }
	.gliding > i { transition: translate 0.45s cubic-bezier(0.3, 1.35, 0.5, 1), width 0.35s var(--ease-out), opacity 0.2s ease; }
	.links > :is(a, button) { position: relative; padding: 10px 15px; border-radius: 22px 22px 22px 0; font-weight: 600; font-size: 1rem; line-height: 1.5; white-space: nowrap; transition: color 0.2s ease; }
	.links > .lit { color: #0c5f48; }
	.links > [aria-current]:not(.lit) { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }

	/* Resources: the white bubble unrolls into a panel as wide as the bar. Both square corners meet on the left. */
	.more { display: flex; align-items: center; border: 0; background: none; color: inherit; font-family: inherit; cursor: pointer; }
	.more svg { width: 14px; margin-left: 7px; transition: rotate 0.28s var(--ease-out); }
	.more[aria-expanded='true'] svg { rotate: 180deg; }
	.panel { position: absolute; left: 0; right: 0; top: calc(100% + 8px); visibility: hidden; opacity: 0; transition: opacity 0.12s ease, visibility 0s 0.12s; }
	/* Invisible bridges, so the pointer never leaves the menu on its way down. */
	.panel::before { content: ""; position: absolute; inset: -8px 0 auto; height: 8px; }
	.more::after { content: ""; position: absolute; inset: 100% 0 -10px; }
	.panel-in { max-height: calc(100dvh - var(--nav-h) - 8px); padding: 12px; overflow-y: auto; border-radius: 0 32px 32px 32px; background: #0c5f48; box-shadow: inset 0 0 0 2px rgb(255 255 255 / 0.28); clip-path: inset(0 calc(100% - var(--to, 60%)) 100% var(--from, 50%) round 32px); transition: clip-path 0s 0.12s; }
	.panel.on, .topbar:not(.ready) .links:has(.more:is(:hover, :focus)) + .panel, .topbar:not(.ready) .panel:is(:hover, :focus-within) { visibility: visible; opacity: 1; transition: opacity 0.1s ease; }
	:is(.panel.on, .topbar:not(.ready) .links:has(.more:is(:hover, :focus)) + .panel, .topbar:not(.ready) .panel:is(:hover, :focus-within)) .panel-in { clip-path: inset(0 0 0 0 round 0 32px 32px 32px); transition: clip-path 0.28s cubic-bezier(0.22, 0.9, 0.3, 1); }

	.actions, .desk, .sheet-tools { display: flex; align-items: center; }
	.desk { gap: 2px; }
	.lang { display: flex; padding: 3px; border-radius: 99px; background: rgb(255 255 255 / 0.14); }
	.lang button { display: grid; place-items: center; width: 40px; height: 34px; padding: 0; border: 0; border-radius: 99px; background: none; cursor: pointer; }
	.lang button[aria-pressed='true'] { background: #fff; }
	.lang svg { display: block; transition: opacity 0.15s ease; }
	.lang button[aria-pressed='false'] svg { opacity: 0.6; }
	.lang button[aria-pressed='false']:is(:hover, :focus-visible) svg { opacity: 1; }
	.flag-outline { stroke: rgb(0 0 0 / 0.32); }
	.theme, .burger { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: none; color: #fff; cursor: pointer; }
	.theme:hover, .login:hover { background: rgb(255 255 255 / 0.14); }
	.theme svg { width: 21px; }
	.login { padding: 10px 14px; border-radius: 99px; font-weight: 600; font-size: 1rem; line-height: 1.5; }
	.try { margin-left: 6px; padding: 10px 20px; border-radius: 22px 22px 22px 0; background: #4ec294; color: #0a0f0d; font-weight: 600; font-size: 1rem; line-height: 1.5; white-space: nowrap; transition: background-color 0.2s ease; }
	.try:hover { background: #fff; }
	.sheet-cta { display: none; }

	/* The menu button is the logo's three bars; they turn into a cross. */
	.burger { display: none; position: relative; }
	.burger i { position: absolute; left: 11px; top: 21px; width: 22px; height: 3px; border-radius: 3px; background: currentColor; transition: translate 0.3s var(--ease-out), rotate 0.3s var(--ease-out), scale 0.3s var(--ease-out); }
	.burger i:nth-child(1) { translate: 0 -7px; }
	.burger i:nth-child(3) { translate: 0 7px; scale: 0.6 1; transform-origin: 0 50%; }
	.open .burger i:nth-child(1) { translate: 0 0; rotate: 45deg; }
	.open .burger i:nth-child(2) { scale: 0 1; }
	.open .burger i:nth-child(3) { translate: 0 0; rotate: -45deg; scale: 1; transform-origin: 50% 50%; }

	/* On phones the bar's green floods the screen from the menu button. */
	.sheet { display: none; }
	@media (max-width: 1160px) {
		.links, .panel, .desk, .bar .login, .bar .try { display: none; }
		.actions { gap: 6px; margin-left: auto; }
		.burger { display: grid; }
		.sheet { position: fixed; inset: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 32px; height: 100dvh; padding: calc(var(--nav-h) + 20px) calc(var(--gut) + 14px) calc(36px + env(safe-area-inset-bottom, 0px)); overflow-y: auto; background: #0c5f48; clip-path: circle(0 at calc(100% - var(--gut) - var(--bar-r)) calc(var(--bar-top) + var(--bar-r))); visibility: hidden; pointer-events: auto; transition: clip-path 0.4s cubic-bezier(0.6, 0, 0.3, 1), visibility 0s 0.4s; }
		.open .bar { box-shadow: none; }
		.open .sheet { clip-path: circle(150vmax at calc(100% - var(--gut) - var(--bar-r)) calc(var(--bar-top) + var(--bar-r))); visibility: visible; transition: clip-path 0.65s cubic-bezier(0.6, 0, 0.3, 1); }
		.sheet nav { position: relative; display: grid; justify-items: start; gap: 4px; }
		.sheet nav > a { position: relative; z-index: 1; padding: 11px 20px; margin-left: -20px; border-radius: 28px 28px 28px 0; font: 700 1.625rem/1.25 var(--serif); letter-spacing: -0.03em; transition: color 0.2s ease; }
		.sheet nav > a[aria-current] { margin-left: 0; }
		.sheet nav > a.lit { color: #0c5f48; }
		.sheet-bubble { position: absolute; left: 0; top: 0; z-index: 0; border-radius: 28px 28px 28px 0; background: #fff; opacity: 0; pointer-events: none; transition: opacity 0.2s ease; }
		.sheet-bubble.on { opacity: 1; }
		.sheet-bubble.gliding { transition: translate 0.45s cubic-bezier(0.3, 1.35, 0.5, 1), width 0.35s var(--ease-out), height 0.35s var(--ease-out), opacity 0.2s ease; }
		.sheet nav > :not(.sheet-bubble) { opacity: 0; translate: 0 18px; }
		.open .sheet nav > :not(.sheet-bubble) { opacity: 1; translate: none; transition: opacity 0.3s ease, translate 0.5s var(--ease-out), color 0.2s ease; transition-delay: calc(var(--i) * 45ms + 180ms), calc(var(--i) * 45ms + 180ms), 0s; }
		.sheet .group { width: 100%; margin-top: 18px; max-width: 560px; }
		.sheet .group p { margin: 0 0 10px; color: #e6f4ef; font: 600 1.125rem/1.3 var(--sans); }
		.sheet-foot { display: flex; flex-direction: column; gap: 12px; width: 100%; margin-top: auto; }
		.sheet-cta { display: flex; align-items: center; justify-content: center; width: 100%; max-width: 360px; min-height: 48px; margin-left: 0; padding: 12px 20px; border-radius: 22px 22px 22px 0; background: #4ec294; color: #0a0f0d; font-weight: 600; font-size: 1rem; line-height: 1.5; text-align: center; }
		.sheet-tools { gap: 8px; }
		.sheet-tools .login { margin-left: auto; padding: 11px 23px; min-height: 44px; background: transparent; border: 1px solid rgb(255 255 255 / 0.5); color: #fff; }
	}
	/* Phones: a slimmer bar with the burger concentric with the round right end. */
	@media (max-width: 600px) {
		.topbar { --bar-top: 10px; --bar-r: 29px; }
		.bar { justify-content: space-between; gap: 12px; height: 58px; padding: 0 7px 0 9px; border-radius: 29px 29px 29px 0; }
		.mark { gap: 8px; font-size: 1.25rem; }
		.mark svg { width: 34px; height: 34px; }
		.actions { display: contents; }
		.burger i { top: 20.5px; }
		.sheet { justify-content: flex-start; gap: 12px; padding: calc(var(--nav-h) + 12px) calc(var(--gut) + 7px) calc(24px + env(safe-area-inset-bottom, 0px)) calc(var(--gut) + 9px); }
		.sheet nav { gap: 0; margin-bottom: auto; }
		.sheet nav > a { padding-block: 9px; }
		.sheet .group { margin-top: 10px; }
		.sheet-cta { max-width: none; }
		.sheet-tools { justify-content: space-between; gap: 12px; }
		.sheet-tools .login { margin-left: 0; }
		.sheet-tools .lang button { height: 44px; }
	}
	@media (prefers-reduced-motion: reduce) { .topbar *, .topbar .sheet, .topbar .sheet nav > * { transition: none !important; } }
</style>
