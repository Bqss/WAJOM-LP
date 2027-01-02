<script lang="ts">
	import { onMount, tick } from 'svelte';
	import WShape from '$lib/components/brand/WShape.svelte';
	import { copy, say } from '$lib/components/course/copy';
	import { GUIDES } from '$lib/components/tutorials/guides';
	import Scene from '$lib/components/tutorials/Scene.svelte';
	import { initializeLocale, locale, t } from '$lib/i18n.svelte';
	import type { Tutorial, TutorialMeta } from '$lib/data/tutorials.ms';
	let {
		tutorial: initialTutorial,
		prevTutorial: initialPrevTutorial,
		nextTutorial: initialNextTutorial
	}: {
		tutorial: Tutorial;
		prevTutorial: TutorialMeta | null;
		nextTutorial: TutorialMeta | null;
	} = $props();

	// The server always renders Malay, and hydration keeps server {@html} as it is. So English only
	// starts after mount, otherwise the article would stay Malay under an English title.
	let mounted = $state(false);
	onMount(() => { mounted = true; });
	const english = $derived(mounted && locale.current === 'en');

	// Only fetch the one English article body the visitor asked for, not every English guide.
	let englishData = $state<{
		slug: string;
		tutorial: Tutorial;
		prevTutorial: TutorialMeta | null;
		nextTutorial: TutorialMeta | null;
	} | null>(null);
	let englishRequest = 0;

	$effect(() => {
		if (!english) return;
		const slug = initialTutorial.slug;
		if (englishData?.slug === slug) return;
		const request = ++englishRequest;
		let cancelled = false;
		fetch(`/api/tutorial-en/${encodeURIComponent(slug)}`)
			.then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
			.then((data) => {
				if (cancelled || request !== englishRequest || !data?.tutorial) return;
				englishData = {
					slug,
					tutorial: data.tutorial as Tutorial,
					prevTutorial: (data.prevTutorial ?? null) as TutorialMeta | null,
					nextTutorial: (data.nextTutorial ?? null) as TutorialMeta | null
				};
			})
			.catch(() => {});
		return () => { cancelled = true; };
	});

	let useEnglish = $derived(english && englishData?.slug === initialTutorial.slug);
	let tutorial = $derived(useEnglish && englishData ? englishData.tutorial : initialTutorial);
	let prevTutorial = $derived(
		useEnglish && englishData ? englishData.prevTutorial : initialPrevTutorial
	);
	let nextTutorial = $derived(
		useEnglish && englishData ? englishData.nextTutorial : initialNextTutorial
	);
	const MS_MONTHS: Record<string, string> = {
		januari: '01', februari: '02', mac: '03', april: '04', mei: '05', jun: '06',
		julai: '07', ogos: '08', september: '09', oktober: '10', november: '11', disember: '12',
		january: '01', february: '02', march: '03', may: '05', june: '06', july: '07',
		august: '08', october: '10', december: '12'
	};
	function formatIsoDate(input?: string): string | undefined {
		if (!input) return undefined;
		const match = input.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
		if (!match) return undefined;
		const month = MS_MONTHS[match[2].toLowerCase()];
		if (!month) return undefined;
		return `${match[3]}-${month}-${match[1].padStart(2, '0')}`;
	}

	const NAMED_ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
	function decodeHtml(value: string): string {
		return value
			.replace(/<br\s*\/?>/gi, ' ')
			.replace(/<\/(?:p|li|h[1-6]|div)>/gi, ' ')
			.replace(/<[^>]+>/g, '')
			.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
				if (code[0] === '#') {
					const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
					return Number.isFinite(point) ? String.fromCodePoint(point) : match;
				}
				return NAMED_ENTITIES[code.toLowerCase()] ?? match;
			})
			.replace(/\s+/g, ' ')
			.trim();
	}
	function escapeAttr(value: string): string {
		return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	}
	function hasMeaningfulAlt(alt?: string | null): boolean {
		if (!alt) return false;
		const value = decodeHtml(alt);
		if (value.length < 3) return false;
		if (/^[^\s]+\.(?:png|jpe?g|gif|webp|svg)$/i.test(value)) return false;
		if (/^(?:image|img|screenshot|gambar|photo)(?:\s*\d+)?$/i.test(value)) return false;
		return true;
	}
	function imgAlt(tag: string): string | undefined {
		const match = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
		return match ? (match[1] ?? match[2]) : undefined;
	}
	function withAlt(tag: string, alt: string): string {
		const clean = escapeAttr(alt.replace(/\s+/g, ' ').trim());
		if (/\balt\s*=\s*(?:"[^"]*"|'[^']*')/i.test(tag)) {
			return tag.replace(/\balt\s*=\s*(?:"[^"]*"|'[^']*')/i, `alt="${clean}"`);
		}
		return tag.replace(/\s*\/?>$/, (end) => ` alt="${clean}"${end.trimEnd() === '/' ? ' />' : '>'}`);
	}
	function findStepRanges(html: string): Array<{ start: number; end: number }> {
		const ranges: Array<{ start: number; end: number }> = [];
		const open = /<div\b[^>]*class="[^"]*\bstep-unit\b[^"]*"[^>]*>/gi;
		let match: RegExpExecArray | null;
		while ((match = open.exec(html))) {
			const start = match.index;
			let depth = 1;
			const div = /<\/?div\b[^>]*>/gi;
			div.lastIndex = open.lastIndex;
			let tag: RegExpExecArray | null;
			let end = -1;
			while ((tag = div.exec(html))) {
				depth += /^<\/div/i.test(tag[0]) ? -1 : 1;
				if (depth === 0) {
					end = div.lastIndex;
					break;
				}
			}
			if (end === -1) break;
			ranges.push({ start, end });
			open.lastIndex = end;
		}
		return ranges;
	}
	function enhanceTutorialHtml(html: string, guideTitle: string): string {
		let out = html;
		const ranges = findStepRanges(out);
		for (let i = ranges.length - 1; i >= 0; i--) {
			const { start, end } = ranges[i];
			const block = out.slice(start, end);
			const titleMatch = block.match(/<h3\b[^>]*class="[^"]*step-title-text[^"]*"[^>]*>([\s\S]*?)<\/h3>/i) ?? block.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i);
			const stepTitle = titleMatch ? decodeHtml(titleMatch[1]) : '';
			const fallback = stepTitle
				? stepTitle.length < 18 ? `Langkah: ${stepTitle}` : stepTitle
				: `Gambar panduan ${guideTitle}`;
			const fixed = block.replace(/<img\b[^>]*>/gi, (tag) => (hasMeaningfulAlt(imgAlt(tag)) ? tag : withAlt(tag, fallback)));
			out = out.slice(0, start) + fixed + out.slice(end);
		}
		// Standalone images outside step cards: use the closest heading or the guide title.
		return out.replace(/<img\b[^>]*>/gi, (tag, offset: number) => {
			if (hasMeaningfulAlt(imgAlt(tag))) return tag;
			const before = out.slice(0, offset);
			const headings = [...before.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)];
			const heading = headings.length ? decodeHtml(headings[headings.length - 1][1]) : '';
			const alt = heading ? `${heading}: ${guideTitle}` : `Gambar panduan ${guideTitle}`;
			return withAlt(tag, alt);
		});
	}
	let tutorialDateIso = $derived(formatIsoDate(tutorial.date));
	let formattedContent = $derived(enhanceTutorialHtml(tutorial.contentHtml, tutorial.title));
	let readingProgress = $state(0);
	let activeHeadingId = $state('');

	function extractHeadings(html: string) {
		const matches = [...html.matchAll(/<h2(?:\s+id="([^"]+)")?[^>]*>([\s\S]*?)<\/h2>/gi)];
		return matches.map((m, idx) => {
			const id = m[1] || `section-${idx + 1}`;
			let text = m[2].replace(/<[^>]+>/g, '').trim();
			text = text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '').trim();
			return { id, text };
		});
	}

	let tocHeadings = $derived(extractHeadings(formattedContent));
	let steps = $derived(formattedContent.split('class="step-unit"').length - 1);
	let zoomedImageSrc = $state<string | null>(null);
	let articleContainer: HTMLElement | null = $state(null);

	function handleScroll() {
		if (!articleContainer) return;

		const rect = articleContainer.getBoundingClientRect();
		const totalHeight = rect.height - window.innerHeight;
		if (totalHeight > 0) {
			const currentScroll = Math.max(0, -rect.top);
			const progress = Math.min(100, Math.round((currentScroll / totalHeight) * 100));
			readingProgress = progress;
		}

		// Update active TOC item based on scroll position of H2 sections
		const h2Elements = articleContainer.querySelectorAll('h2');
		let currentId = '';
		for (const el of h2Elements) {
			const elRect = el.getBoundingClientRect();
			if (elRect.top <= 140) {
				currentId = el.id;
			}
		}
		if (currentId) {
			activeHeadingId = currentId;
		}
	}

	let mermaidObserver: IntersectionObserver | null = null;
	let mermaidLoaded = false;
	let mermaidRendering: Promise<void> | null = null;
	let mermaidPending = false;

	function handleArticleClick(event: MouseEvent) {
		const target = event.target as HTMLElement | null;
		if (!articleContainer || !target || target.tagName !== 'IMG') return;
		if (!articleContainer.contains(target)) return;
		zoomedImageSrc = (target as HTMLImageElement).getAttribute('src');
	}

	onMount(() => {
		initializeLocale();
		articleContainer?.addEventListener('click', handleArticleClick);

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();

		const themeObserver = new MutationObserver(() => {
			if (!mermaidLoaded) return;
			if (articleContainer?.querySelector('.mermaid')) void renderMermaidDiagrams();
		});
		themeObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme']
		});

		return () => {
			articleContainer?.removeEventListener('click', handleArticleClick);
			window.removeEventListener('scroll', handleScroll);
			themeObserver.disconnect();
			mermaidObserver?.disconnect();
			mermaidObserver = null;
		};
	});

	function setupMermaidObserver() {
		mermaidObserver?.disconnect();
		mermaidObserver = null;
		if (!articleContainer) return;
		const elements = articleContainer.querySelectorAll<HTMLElement>('.mermaid');
		if (elements.length === 0) return;
		const containers = [...articleContainer.querySelectorAll<HTMLElement>('.mermaid-container')];
		if (!('IntersectionObserver' in window)) {
			void renderMermaidDiagrams();
			return;
		}
		mermaidObserver = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				mermaidObserver?.disconnect();
				mermaidObserver = null;
				void renderMermaidDiagrams();
			},
			{ rootMargin: '300px 0px' }
		);
		for (const container of containers) mermaidObserver.observe(container);
	}

	async function renderMermaidDiagrams() {
		if (!articleContainer) return;
		if (mermaidRendering) {
			mermaidPending = true;
			return mermaidRendering;
		}
		mermaidRendering = (async () => {
			do {
				mermaidPending = false;
				const elements = [...articleContainer!.querySelectorAll<HTMLElement>('.mermaid')];
				if (elements.length === 0) return;
				try {
					const { default: mermaid } = await import('mermaid');
					mermaidLoaded = true;
					const isLight = document.documentElement.getAttribute('data-theme') === 'light';

					mermaid.initialize({
						startOnLoad: false,
						theme: isLight ? 'default' : 'dark',
						securityLevel: 'loose',
						themeVariables: isLight
							? {
									darkMode: false, background: '#ffffff', mainBkg: '#e6f4ef', primaryColor: '#e6f4ef', primaryTextColor: '#0a0f0d', primaryBorderColor: '#189f77',
									lineColor: '#0c5f48', secondaryColor: '#ffffff', tertiaryColor: '#ffffff', nodeBorder: '#189f77', clusterBkg: '#ffffff', clusterBorder: '#189f77', titleColor: '#0a0f0d', edgeLabelBackground: '#ffffff'
								}
							: {
									darkMode: true, background: '#0a0f0d', mainBkg: '#0c5f48', primaryColor: '#0c5f48', primaryTextColor: '#ffffff', primaryBorderColor: '#4ec294',
									lineColor: '#4ec294', secondaryColor: '#0a0f0d', tertiaryColor: '#0a0f0d', nodeBorder: '#4ec294', clusterBkg: '#0a0f0d', clusterBorder: '#4ec294', titleColor: '#ffffff', edgeLabelBackground: '#0a0f0d'
								},
						fontFamily: '"Hanken Grotesk Variable", "Hanken Grotesk", sans-serif'
					});

					for (let i = 0; i < elements.length; i++) {
						const el = elements[i];
						let code = el.getAttribute('data-mermaid-src');
						if (!code) {
							code = (el.textContent || '').trim();
							el.setAttribute('data-mermaid-src', code);
						}
						const id = `mermaid-svg-${Date.now()}-${i}`;
						try {
							const { svg } = await mermaid.render(id, code);
							el.innerHTML = svg;
							el.setAttribute('data-processed', 'true');
						} catch (err) {
							console.error('Mermaid render error:', err);
						}
					}
				} catch (err) {
					console.error('Failed to import/run mermaid:', err);
				}
			} while (mermaidPending);
		})();
		try {
			await mermaidRendering;
		} finally {
			mermaidRendering = null;
		}
	}

	$effect(() => {
		if (!formattedContent || !articleContainer) return;
		let cancelled = false;
		tick().then(() => {
			if (!cancelled) setupMermaidObserver();
		});
		return () => {
			cancelled = true;
			mermaidObserver?.disconnect();
			mermaidObserver = null;
		};
	});

	function scrollToHeading(id: string, e: Event) {
		e.preventDefault();
		const target = document.getElementById(id);
		if (target) {
			const y = target.getBoundingClientRect().top + window.pageYOffset - 90;
			window.scrollTo({ top: y, behavior: 'smooth' });
		}
	}

	const supportUrl = $derived(`https://wa.me/60108102455?text=${encodeURIComponent(`Hi, saya perlukan bantuan dengan tutorial ${tutorial.title}`)}`);
</script>

{#snippet toc()}
	<ol>
		{#each tocHeadings as item (item.id)}
			<li><a href="#{item.id}" aria-current={activeHeadingId === item.id ? 'true' : undefined} onclick={(e) => scrollToHeading(item.id, e)}>{item.text}</a></li>
		{/each}
	</ol>
{/snippet}

<header class="head under-nav">
	<div class="wrap">
		<div class="words">
			<nav aria-label={copy('Laluan', 'Breadcrumb')}><a href="/tutorials">{copy('Semua tutorial', 'All tutorials')}</a> <span aria-hidden="true">/</span> {tutorial.category}</nav>
			<h1 class="b-h2">{tutorial.title}</h1>
			<p class="b-lead">{tutorial.description}</p>
			<p class="meta"><span>{tutorial.duration}</span>{#if steps > 1}<span>{steps} {copy('langkah', 'steps')}</span>{/if}<span>{copy('Oleh', 'By')} {tutorial.author}</span>{#if tutorial.date}<span>{copy('Dikemas kini', 'Updated')} {#if tutorialDateIso}<time datetime={tutorialDateIso}>{tutorial.date}</time>{:else}{tutorial.date}{/if}</span>{/if}</p>
		</div>
		<div class="panel" class:agent={GUIDES[tutorial.id]?.topic === 'agent'}><Scene id={tutorial.id} /></div>
	</div>
</header>

<div class="progress" aria-hidden="true"><i style="scale: {readingProgress / 100} 1"></i></div>

<div class="body wrap">
	<aside>
		{#if tocHeadings.length > 1}
			<nav class="toc" aria-label={t('tutorial.detail.contents')}>
				<h2>{copy('Dalam tutorial ini', 'In this tutorial')}</h2>
				{@render toc()}
			</nav>
		{/if}
		<p class="help">{copy('Tersekat?', 'Stuck?')} <a class="b-link" href={supportUrl} target="_blank" rel="noopener">{copy('Tanya di WhatsApp', 'Ask on WhatsApp')}</a></p>
	</aside>

	<div class="column">
		{#if tocHeadings.length > 1}
			<details class="toc-small"><summary>{copy('Dalam tutorial ini', 'In this tutorial')}</summary>{@render toc()}</details>
		{/if}
		<article bind:this={articleContainer}>
			<div class="prose-content">
				{@html formattedContent}
			</div>
		</article>

		<nav class="pager" aria-label={copy('Tutorial lain', 'More tutorials')}>
			{#if nextTutorial}
				<a class="next" class:agent={GUIDES[nextTutorial.id]?.topic === 'agent'} href="/tutorials/{nextTutorial.slug}">
					<span class="what"><strong>{nextTutorial.title}</strong>{#if GUIDES[nextTutorial.id]}<span>{say(GUIDES[nextTutorial.id].note)}</span>{/if}<em>{copy('Panduan seterusnya', 'Next guide')}, {nextTutorial.duration}</em></span>
					<Scene id={nextTutorial.id} />
				</a>
			{/if}
			<p>
				{#if prevTutorial}<a href="/tutorials/{prevTutorial.slug}"><span>{copy('Sebelumnya', 'Previous')}:</span> {prevTutorial.title}</a>{/if}
				<a href="/tutorials">{copy('Semua tutorial', 'All tutorials')}</a>
			</p>
		</nav>
	</div>
</div>

<section class="b-green b-close">
	<div class="wrap">
		<h2 class="b-h2">{copy('Nak kami tunjukkan secara live?', 'Want us to show you live?')}</h2>
		<p class="b-lead">{copy('Team sokongan Wajom boleh bantu anda setting melalui WhatsApp.', 'The Wajom support team can help you set up over WhatsApp.')}</p>
		<div class="b-actions"><a class="b-btn white" href={supportUrl} target="_blank" rel="noopener">{copy('Tanya di WhatsApp', 'Ask on WhatsApp')}</a></div>
	</div>
	<WShape />
</section>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (zoomedImageSrc = null)} />
{#if zoomedImageSrc}
	<div class="zoom" role="dialog" aria-modal="true" aria-label={copy('Gambar skrin', 'Screenshot')}>
		<button class="veil" type="button" onclick={() => (zoomedImageSrc = null)} aria-label={copy('Tutup gambar', 'Close image')}><img src={zoomedImageSrc} alt={copy('Gambar skrin tutorial, dibesarkan', 'Tutorial screenshot, enlarged')} /></button>
		<span>{copy('Klik di mana-mana untuk tutup', 'Click anywhere to close')}</span>
	</div>
{/if}

<style>
	.head { overflow: hidden; background: #4ec294; color: #0a0f0d; }
	.head .wrap { --out: max(var(--gut), calc((100vw - var(--max)) / 2 + var(--gut))); display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(28px, 5vw, 80px); min-height: 440px; }
	.words { align-self: center; padding: 36px 0 clamp(44px, 5vw, 68px); }
	.head nav { margin-bottom: 22px; }
	.head nav a { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	.head h1 { max-width: 16em; color: inherit; }
	.head .b-lead { color: inherit; }
	.head :focus-visible { outline-color: #0a0f0d; }
	.meta { display: flex; flex-wrap: wrap; gap: 4px 26px; margin: 24px 0 0; font-weight: 600; }
	.panel { display: grid; align-items: end; justify-items: center; margin: clamp(20px, 3vw, 40px) calc(var(--out) * -1) 0 0; padding: 40px 0 0 clamp(28px, 4vw, 56px); padding-right: max(24px, calc(var(--out) - 40px)); border-radius: clamp(56px, 8vw, 120px) 0 0 0; background: #0c5f48; }
	.panel.agent { align-items: center; padding-block: 44px; background: #e6f4ef; }

	.progress { position: sticky; z-index: 60; top: 0; height: 4px; background: transparent; }
	.progress i { display: block; height: 100%; background: var(--green); transform-origin: 0 50%; }

	.body { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: clamp(40px, 6vw, 96px); align-items: start; padding-top: clamp(40px, 5vw, 72px); padding-bottom: clamp(72px, 9vw, 120px); }
	aside { position: sticky; top: calc(var(--nav-h) + 32px); max-height: calc(100svh - var(--nav-h) - 48px); overflow-y: auto; }
	.toc h2 { margin: 0 0 12px; font: 600 1.0625rem/1.4 var(--sans); }
	ol { margin: 0; padding: 0; list-style: none; }
	ol a { position: relative; display: block; padding: 8px 0 8px 26px; color: var(--ink-2); line-height: 1.4; }
	/* The logo's bar marks where you are. */
	ol a::before { content: ''; position: absolute; left: 4px; top: 11px; width: 8px; height: 17px; border-radius: 5px 0 0 0; background: var(--rule-2); transform: skewX(-14.3deg); transform-origin: 0 100%; transition: scale 0.3s var(--ease-out), background-color 0.2s ease; }
	ol a:hover { color: var(--ink); }
	ol a[aria-current] { color: var(--ink); font-weight: 600; }
	ol a[aria-current]::before { background: var(--green); scale: 1.4 1.2; }
	.help { margin: 28px 0 0; }
	.toc-small { display: none; }

	.pager { margin-top: 80px; }
	.next { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 28px; overflow: hidden; min-height: 320px; padding-right: 32px; border-radius: clamp(56px, 7vw, 96px) 0 0 0; background: #0c5f48; color: #fff; }
	.next > :global(.scene) { align-self: end; justify-self: center; padding-top: 32px; }
	/* The chat sits on its own light sheet, off the right and bottom edge. */
	.next.agent { padding-right: 0; }
	.next > :global(.scene.agent) { display: grid; align-self: stretch; align-items: center; width: auto; justify-self: stretch; margin-top: 32px; padding: 32px 24px; border-radius: clamp(40px, 5vw, 64px) 0 0 0; background: #e6f4ef; }
	.what { align-self: center; padding: 40px 0 40px clamp(28px, 4vw, 52px); }
	.what strong { display: block; font: 700 clamp(1.375rem, 2vw, 1.75rem)/1.15 var(--serif); letter-spacing: -0.03em; text-wrap: balance; }
	.what span { display: block; margin-top: 12px; }
	.what em { display: block; width: max-content; max-width: 100%; margin-top: 24px; padding: 12px 22px; border-radius: 99px; background: #fff; color: #0c5f48; font-weight: 600; }
	.next:hover strong { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	.pager p { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 32px; margin: 24px 0 0; }
	.pager p a { color: var(--brand-ink); font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }

	.zoom { position: fixed; z-index: 120; inset: 0; background: rgb(10 15 13 / 0.94); }
	.veil { display: grid; place-items: center; width: 100%; height: 100%; padding: 24px 24px 64px; border: 0; background: none; cursor: zoom-out; }
	.veil img { max-width: 100%; max-height: calc(100dvh - 88px); object-fit: contain; }
	.zoom span { position: absolute; inset: auto 0 20px; color: #fff; text-align: center; pointer-events: none; }

	/* Article body, rendered from Markdown by tutorialRenderer.ts */
	:global {
		.prose-content { max-width: 760px; font-size: 1.0625rem; line-height: 1.65; }
		.prose-content > :first-child { margin-top: 0; }
		.prose-content h2 { margin: 64px 0 18px; font: 700 clamp(1.375rem, 2vw, 1.75rem)/1.2 var(--serif); letter-spacing: -0.025em; scroll-margin-top: 100px; }
		.prose-content h3 { margin: 36px 0 12px; font: 600 1.1875rem/1.35 var(--sans); }
		.prose-content p { margin: 0 0 20px; }
		.prose-content a { color: var(--brand-ink); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; overflow-wrap: anywhere; }
		.prose-content .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
		.prose-content :is(ul, ol) { margin: 0 0 24px; padding-left: 24px; }
		.prose-content ul { list-style: disc; }
		.prose-content ol { list-style: decimal; }
		.prose-content li { margin-bottom: 8px; }
		.prose-content li::marker { color: var(--brand-ink); font-weight: 600; }
		.prose-content blockquote { margin: 32px 0; padding: 22px 26px; border-radius: var(--r-bubble); background: var(--mint); }
		.prose-content blockquote p:last-child { margin: 0; }
		.prose-content :not(pre) > code { padding: 2px 7px; border-radius: 6px; background: var(--mint); font-size: 0.92em; overflow-wrap: anywhere; }
		.prose-content pre { margin: 24px 0 32px; padding: 22px 26px; overflow: auto; background: #0a0f0d; color: #e6f4ef; font-size: 0.9375rem; line-height: 1.6; }
		[data-theme='dark'] .prose-content pre { background: #14211c; }
		.prose-content .mermaid-container { margin: 32px 0; padding: 24px; overflow-x: auto; box-shadow: inset 0 0 0 1px var(--rule-2); }
		.prose-content .mermaid-container pre { margin: 0; padding: 0; background: none; color: inherit; }
		.prose-content .mermaid { display: flex; justify-content: center; min-width: 100%; width: max-content; }
		.prose-content .mermaid svg { max-width: none !important; height: auto; }

		.prose-table-scroll { margin: 32px 0; overflow-x: auto; overscroll-behavior-inline: contain; }
		.prose-table-scroll table { width: 100%; min-width: 36rem; border-collapse: collapse; font-size: 1rem; line-height: 1.5; }
		.prose-table-scroll :is(th, td) { padding: 14px 20px 14px 0; border-bottom: 1px solid var(--rule-2); text-align: left; vertical-align: top; }
		.prose-table-scroll th { border-bottom: 2px solid var(--ink); font-weight: 600; }

		/* Numbered steps: figure in the margin, screenshot right under the instruction */
		.step-unit { margin: 40px 0; scroll-margin-top: 100px; }
		.step-unit-header { display: grid; grid-template-columns: 52px minmax(0, 1fr); align-items: baseline; overflow-wrap: anywhere; }
		.step-num-badge { color: var(--brand-ink); font: 700 1.5rem/1 var(--serif); letter-spacing: -0.03em; }
		.prose-content .step-title-text { margin: 0; font: 600 1.1875rem/1.4 var(--sans); }
		.step-unit-body { margin: 12px 0 0 52px; }
		.prose-content .step-subtext { margin: 0 0 12px; color: var(--ink-2); }
		.doc-img-wrapper { margin-top: 16px; }
		.prose-content img { display: block; width: auto; max-width: 100%; height: auto; margin: 0; border-radius: 12px; box-shadow: 0 0 0 1px var(--rule-2); cursor: zoom-in; }
		.standalone-img-block { margin: 32px 0; }

		.callout-box { margin: 32px 0; padding: 24px 28px; border-radius: var(--r-bubble); background: var(--mint); }
		.callout-icon { display: none; }
		.callout-tag { display: block; margin-bottom: 4px; color: var(--brand-ink); font-weight: 700; }
		.callout-alert { background: #0c5f48; color: #fff; }
		.callout-alert .callout-tag, .callout-alert a, .prose-content .callout-alert strong { color: #fff; }
		.prose-content .callout-alert { font-weight: 600; }
		.callout-body p { margin: 0; }
	}

	@media (max-width: 960px) {
		.body { grid-template-columns: minmax(0, 1fr); gap: 0; }
		aside { display: none; }
		.toc-small { display: block; margin-bottom: 40px; padding: 18px 22px; border-radius: 24px 24px 24px 0; background: var(--mint); }
		.head .wrap { grid-template-columns: minmax(0, 1fr); gap: 0; min-height: 0; }
		.words { padding-bottom: 32px; }
		.panel { margin: 0 calc(var(--gut) * -1) 0 0; padding: 32px 32px 0; }
		.panel :global(.scene) { width: min(100%, 320px); }
		.panel.agent { padding: 32px var(--gut) 36px 24px; }
		.panel :global(.scene.agent) { width: min(100%, 520px); }
		.toc-small summary { font-weight: 600; cursor: pointer; }
		.toc-small ol { margin-top: 12px; }
	}
	@media (max-width: 600px) {
		.next { grid-template-columns: minmax(0, 1fr); gap: 0; padding-right: 0; }
		.what { padding: 44px 24px 12px 30px; }
		.next > :global(.scene) { width: min(78%, 280px); padding-top: 16px; }
		.next > :global(.scene.agent) { width: auto; margin: 16px 0 0 24px; padding: 28px 20px; }
		:global(.step-unit-header) { grid-template-columns: 46px minmax(0, 1fr); }
		:global(.step-unit-body) { margin-left: 0; }
	}
</style>
