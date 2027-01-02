import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const REDUCED = '(prefers-reduced-motion: reduce)';
let started = false;

/** Lazily loaded after window load + idle so neither library sits in the critical path. */
export function initScroll() {
	if (started) return;
	if (window.matchMedia(REDUCED).matches) return;
	started = true;

	gsap.registerPlugin(ScrollTrigger);
	injectStyles();
	markPreventRegions();

	const lenis = createLenis();
	setupScrollLock(lenis);
	const suppressSmooth = setupAnchors(lenis);
	patchWindowScroll(lenis, suppressSmooth);
	setupMotion(gsap, ScrollTrigger);
	setupRefresh(lenis);
}

function injectStyles() {
	const style = document.createElement('style');
	style.dataset.wajomScroll = '';
	style.textContent = `
		html.lenis, html.lenis body { height: auto; }
		html.lenis { scroll-behavior: auto !important; }
		.lenis.lenis-smooth { scroll-behavior: auto !important; }
		.lenis [data-lenis-prevent],
		.lenis [data-lenis-prevent-wheel],
		.lenis [data-lenis-prevent-touch],
		.lenis [data-lenis-prevent-keyboard],
		.lenis [data-lenis-prevent-vertical],
		.lenis [data-lenis-prevent-horizontal] { overscroll-behavior: contain; }
	`;
	document.head.append(style);
}

const PREVENT_SELECTOR =
	'pre, textarea, select, iframe, .table-wrap, .prose-table-scroll, .mermaid-container, .panel-in, .panel ul, .sheet, dialog, [role="dialog"], [data-lenis-prevent]';

const PREVENT_CANDIDATES =
	'main aside, .toc ol, #contents ol, .panel ul, .panel-in, .course-offer-summary, main pre, .table-wrap, .prose-table-scroll, .mermaid-container, dialog';

function markPreventRegions() {
	document.querySelectorAll<HTMLElement>(PREVENT_SELECTOR).forEach((el) => {
		el.setAttribute('data-lenis-prevent', '');
	});
	document.querySelectorAll<HTMLElement>(PREVENT_CANDIDATES).forEach((el) => {
		if (el.hasAttribute('data-lenis-prevent')) return;
		const overflowY = getComputedStyle(el).overflowY;
		if (overflowY === 'auto' || overflowY === 'scroll') el.setAttribute('data-lenis-prevent', '');
	});
}

function isPreventedNode(node: HTMLElement) {
	if (node === document.documentElement || node === document.body) return false;
	if (node.hasAttribute('data-lenis-prevent')) return true;
	if (node.matches(PREVENT_SELECTOR)) return true;
	const overflowY = getComputedStyle(node).overflowY;
	if (overflowY === 'auto' || overflowY === 'scroll') {
		if (node.scrollHeight > node.clientHeight + 1) return true;
	}
	return false;
}

function createLenis() {
	const lenis = new Lenis({
		lerp: 0.1,
		smoothWheel: true,
		syncTouch: false,
		autoRaf: false,
		anchors: false,
		autoToggle: false,
		prevent: (node) => isPreventedNode(node)
	});

	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((time) => lenis.raf(time * 1000));
	gsap.ticker.lagSmoothing(0);
	return lenis;
}

/** Stop smoothing while a menu, dialog or lightbox locks the document. */
function setupScrollLock(lenis: Lenis) {
	let stopped = false;
	let queued = 0;

	const sync = () => {
		const root = document.documentElement;
		const body = document.body;
		const locked =
			root.style.overflow === 'hidden' ||
			root.style.overflow === 'clip' ||
			body.style.overflow === 'hidden' ||
			body.style.overflow === 'clip' ||
			document.querySelector('dialog[open], .zoom, .modal-overlay.open') !== null;
		if (locked && !stopped) {
			lenis.stop();
			stopped = true;
		} else if (!locked && stopped) {
			lenis.start();
			stopped = false;
		}
	};
	const queue = () => {
		if (queued) return;
		queued = requestAnimationFrame(() => {
			queued = 0;
			sync();
		});
	};

	new MutationObserver(queue).observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['style']
	});
	new MutationObserver(queue).observe(document.body, {
		attributes: true,
		attributeFilter: ['style']
	});
	new MutationObserver(queue).observe(document.body, {
		childList: true,
		subtree: true
	});
	document.querySelectorAll('dialog').forEach((dialog) => {
		new MutationObserver(queue).observe(dialog, { attributes: true, attributeFilter: ['open'] });
	});
	sync();
}

function navHeight() {
	const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-h');
	const value = parseFloat(raw);
	return Number.isFinite(value) && value > 0 ? value : 88;
}

function anchorOffset(el: HTMLElement) {
	const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
	const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
	return Math.max(navHeight() + 18, margin, padding);
}

function setupAnchors(lenis: Lenis) {
	let suppressSmoothUntil = 0;
	let lastHash = '';
	let lastHashAt = 0;

	const targetForHash = (hash: string) => {
		if (!hash || hash.length < 2) return null;
		let id = hash.slice(1);
		try {
			id = decodeURIComponent(id);
		} catch {
			/* keep raw id */
		}
		const byId = document.getElementById(id);
		if (byId) return byId;
		const named = document.getElementsByName(id)[0];
		return named instanceof HTMLElement ? named : null;
	};

	const scrollToEl = (el: HTMLElement, immediate = false) => {
		const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - anchorOffset(el));
		lenis.scrollTo(top, { immediate, lerp: 0.1 });
	};

	const onHashChange = (hash: string) => {
		const now = performance.now();
		if (hash === lastHash && now - lastHashAt < 250) return;
		lastHash = hash;
		lastHashAt = now;
		const target = targetForHash(hash);
		if (!target) return;
		requestAnimationFrame(() => scrollToEl(target, false));
	};

	document.addEventListener(
		'click',
		(event) => {
			if (
				event.defaultPrevented ||
				event.button !== 0 ||
				event.metaKey ||
				event.ctrlKey ||
				event.shiftKey ||
				event.altKey
			) {
				return;
			}
			let anchor: HTMLAnchorElement | undefined;
			for (const node of event.composedPath()) {
				if (node instanceof HTMLAnchorElement) {
					anchor = node;
					break;
				}
			}
			if (!anchor) return;
			if (anchor.target && anchor.target !== '_self') return;
			if (anchor.hasAttribute('download')) return;

			const rawHref = anchor.getAttribute('href') || '';
			if (!rawHref || rawHref === '#') {
				if (rawHref === '#') {
					event.preventDefault();
					suppressSmoothUntil = performance.now() + 100;
					lenis.scrollTo(0, { lerp: 0.1 });
				}
				return;
			}

			let url: URL;
			try {
				url = new URL(anchor.href, location.href);
			} catch {
				return;
			}
			if (
				url.origin !== location.origin ||
				url.pathname !== location.pathname ||
				url.search !== location.search ||
				!url.hash ||
				url.hash.length < 2
			) {
				return;
			}
			const target = targetForHash(url.hash);
			if (!target) return;

			event.preventDefault();
			suppressSmoothUntil = performance.now() + 100;
			if (location.hash !== url.hash && history.pushState) {
				history.pushState(null, '', url.hash);
			}
			scrollToEl(target, false);
		},
		true
	);

	window.addEventListener('popstate', () => {
		if (!location.hash) return;
		onHashChange(location.hash);
	});
	window.addEventListener('hashchange', () => {
		if (!location.hash) return;
		onHashChange(location.hash);
	});

	// Fix an initial deep link that landed under the floating header before Lenis loaded.
	if (location.hash) {
		const target = targetForHash(location.hash);
		if (target) {
			requestAnimationFrame(() => scrollToEl(target, true));
		}
	}

	return () => performance.now() < suppressSmoothUntil;
}

/**
 * Existing callers still use window.scrollTo({ behavior: 'smooth' }). Route those through
 * Lenis so they cannot fight it, while leaving native instant jumps and keyboard scrolling alone.
 */
function patchWindowScroll(lenis: Lenis, suppressSmooth: () => boolean) {
	const nativeScrollTo = window.scrollTo.bind(window);
	const patched = function (this: Window, ...args: unknown[]) {
		let top: number | undefined;
		let behavior: string | undefined;
		if (args.length === 1 && args[0] && typeof args[0] === 'object') {
			const opts = args[0] as ScrollToOptions;
			top = typeof opts.top === 'number' ? opts.top : undefined;
			behavior = opts.behavior;
		} else if (args.length >= 2) {
			top = typeof args[1] === 'number' ? args[1] : undefined;
		}
		if (behavior === 'smooth') {
			if (suppressSmooth()) return;
			if (top !== undefined && Number.isFinite(top)) {
				lenis.scrollTo(top, { lerp: 0.1 });
				return;
			}
		}
		return nativeScrollTo(...(args as Parameters<typeof window.scrollTo>));
	};
	window.scrollTo = patched as typeof window.scrollTo;
}

/* -------------------------------------------------------------------------- */
/* Motion                                                                     */
/* -------------------------------------------------------------------------- */

const MOTION_TRIGGER = 0.82; // element top crosses 82% of viewport (18% in from the bottom)
const MOTION_FALLBACK = 1500; // show everything if a reveal never finishes after 1.5 s in view
const TAN_LEAN = Math.tan((14.3 * Math.PI) / 180);

type AtomKind =
	| 'heading'
	| 'text'
	| 'button'
	| 'row'
	| 'card'
	| 'media'
	| 'scene'
	| 'stat'
	| 'divider'
	| 'icon';

interface StatRuntime {
	dd: HTMLElement;
	origNodes: ChildNode[];
	proxy: { v: number };
	restored: boolean;
}

interface Atom {
	el: HTMLElement;
	kind: AtomKind;
	variant?: 'wipe' | 'tilt';
	rotate?: number;
	inner?: HTMLElement | null;
	gentle?: boolean;
	noTransform?: boolean;
	hidden: boolean;
	done: boolean;
	willPrev?: string;
	willSet?: boolean;
	innerWillPrev?: string;
	innerWillSet?: boolean;
	restoreHeading?: () => void;
	statDd?: HTMLElement;
	statRuntime?: StatRuntime;
	prevOpacity?: string;
	prevTransform?: string;
	prevClipPath?: string;
	prevTransformOrigin?: string;
	innerPrevTransform?: string;
}

interface Act {
	root: HTMLElement;
	trigger: HTMLElement;
	atoms: Atom[];
	rootWipe: HTMLElement | null;
	rootHidden: boolean;
	state: 'pending' | 'shown' | 'animating' | 'done';
	gentle: boolean;
	timeline?: ReturnType<typeof gsap.timeline>;
	failsafe?: number;
	startedAt?: number;
	rootPrevClip?: string;
	inViewSince?: number;
}

interface LongAtom {
	atom: Atom;
	state: 'pending' | 'animating' | 'done';
	failsafe?: number;
	startedAt?: number;
	inViewSince?: number;
}

interface RootSpec {
	el: HTMLElement;
	rootWipe?: boolean;
	mode?: 'normal' | 'gentle';
	atomic?: 'card' | 'heading' | 'text';
	noSplit?: boolean;
}

interface WalkCtx {
	mode: 'normal' | 'gentle';
	cardStyle: 'wipe' | 'tilt';
	cardIndex: number;
	inFooter: boolean;
}

function motionIsMobile() {
	return window.matchMedia('(max-width: 640px)').matches;
}

function motionVh() {
	return window.innerHeight || document.documentElement.clientHeight;
}

function motionTriggerY() {
	return motionVh() * MOTION_TRIGGER;
}

function motionPath() {
	return location.pathname.replace(/\/+$/, '') || '/';
}

function motionColorHasAlpha(color: string) {
	if (!color) return false;
	if (color === 'transparent') return false;
	const m = color.match(/rgba?\(([^)]+)\)/);
	if (!m) return false;
	const parts = m[1].split(/[,\s/]+/).filter(Boolean);
	if (parts.length < 4) return true;
	const alpha = parseFloat(parts[3]);
	return Number.isFinite(alpha) ? alpha > 0.04 : true;
}

interface Tok {
	type: 'word' | 'space';
	text: string;
	parent: HTMLElement;
	top: number;
}

function buildHeadingLines(el: HTMLElement) {
	const original = Array.from(el.childNodes);
	const tokens: Tok[] = [];

	const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
	let textNode = walker.nextNode();
	while (textNode) {
		const node = textNode as Text;
		const parent = node.parentElement;
		const value = node.nodeValue || '';
		if (parent && value) {
			const re = /\s+|\S+/g;
			let match: RegExpExecArray | null;
			while ((match = re.exec(value))) {
				const part = match[0];
				if (/^\s+$/.test(part)) {
					tokens.push({ type: 'space', text: part.includes('\u00a0') ? '\u00a0' : ' ', parent, top: 0 });
				} else {
					const range = document.createRange();
					range.setStart(node, match.index);
					range.setEnd(node, match.index + part.length);
					const rect = range.getBoundingClientRect();
					if (rect.width === 0 && rect.height === 0) return null;
					tokens.push({ type: 'word', text: part, parent, top: rect.top });
				}
			}
		}
		textNode = walker.nextNode();
	}

	const firstWord = tokens.find((t) => t.type === 'word');
	if (!firstWord) return null;
	const style = getComputedStyle(el);
	const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
	const tolerance = Math.max(4, lineHeight * 0.35);

	const lines: Tok[][] = [];
	let currentLine: Tok[] = [];
	let currentTop = firstWord.top;
	let pendingSpace: Tok | null = null;

	for (const tok of tokens) {
		if (tok.type === 'space') {
			if (currentLine.length) pendingSpace = tok;
			continue;
		}
		if (!currentLine.length) {
			currentLine = [tok];
			currentTop = tok.top;
			pendingSpace = null;
		} else if (Math.abs(tok.top - currentTop) <= tolerance) {
			if (pendingSpace) currentLine.push(pendingSpace);
			currentLine.push(tok);
			pendingSpace = null;
		} else {
			lines.push(currentLine);
			currentLine = [tok];
			currentTop = tok.top;
			pendingSpace = null;
		}
	}
	if (currentLine.length) lines.push(currentLine);

	const fragment = document.createDocumentFragment();
	const inners: HTMLElement[] = [];

	for (const line of lines) {
		const wrapper = document.createElement('span');
		wrapper.style.display = 'block';
		wrapper.style.clipPath = 'inset(-0.15em -0.5em -0.3em -0.5em)';
		const inner = document.createElement('span');
		inner.style.display = 'block';
		inner.style.whiteSpace = 'nowrap';
		inner.style.willChange = 'transform';

		for (const tok of line) {
			if (tok.type === 'space') {
				inner.append(document.createTextNode(tok.text));
				continue;
			}
			const chain: HTMLElement[] = [];
			let p: HTMLElement | null = tok.parent;
			while (p && p !== el) {
				chain.unshift(p);
				p = p.parentElement;
			}
			let container: HTMLElement = inner;
			for (const ancestor of chain) {
				const clone = ancestor.cloneNode(false) as HTMLElement;
				clone.removeAttribute('id');
				clone.style.animation = 'none';
				clone.style.transition = 'none';
				container.append(clone);
				container = clone;
			}
			container.append(document.createTextNode(tok.text));
		}

		wrapper.append(inner);
		fragment.append(wrapper);
		if (line !== lines[lines.length - 1]) fragment.append(document.createTextNode(' '));
		inners.push(inner);
	}

	if (!inners.length) return null;
	return { fragment, inners, original };
}

/** Two decimals, no trailing zeros: GSAP treats "200.00px" and "200px" as different units and fails to tween. */
function clipNum(n: number) {
	return String(Math.round(n * 100) / 100);
}

function clipStart(_w: number, h: number) {
	const skew = h * TAN_LEAN;
	const hh = clipNum(h);
	return `polygon(0px 0px, 0px 0px, ${clipNum(-skew)}px ${hh}px, 0px ${hh}px)`;
}

function clipEnd(w: number, h: number) {
	const skew = h * TAN_LEAN;
	const hh = clipNum(h);
	const ww = clipNum(w);
	return `polygon(0px 0px, ${clipNum(w + skew)}px 0px, ${ww}px ${hh}px, 0px ${hh}px)`;
}

function setupMotion(gsapInstance: typeof gsap, _st: typeof ScrollTrigger) {
	const path = motionPath();
	const isLegal =
		path === '/privacy-policy' ||
		path === '/term-of-service' ||
		path === '/refund-policy' ||
		path === '/shipping-policy' ||
		path === '/detail-of-service';
	const isTutorialDetail = path.startsWith('/tutorials/');
	const isCheckout = path.startsWith('/checkout');

	const acts: Act[] = [];
	const longAtoms: LongAtom[] = [];
	const actTriggers = new WeakMap<Element, Act[]>();
	const longMap = new WeakMap<Element, LongAtom>();
	let observer: IntersectionObserver | null = null;
	let aborted = false;
	let safetyTimer = 0;
	let scrollTicking = false;
	let revealAllDone = false;

	/* ---- helpers ---------------------------------------------------------- */

	function setAtomWill(a: Atom, value: string) {
		if (!a.willSet) {
			a.willPrev = a.el.style.willChange;
			a.willSet = true;
		}
		a.el.style.willChange = value;
	}

	function clearAtomWill(a: Atom) {
		if (!a.willSet) return;
		a.willSet = false;
		if (a.willPrev) a.el.style.willChange = a.willPrev;
		else a.el.style.removeProperty('will-change');
	}

	function setInnerWill(a: Atom, value: string) {
		if (!a.inner || a.inner === a.el) return;
		if (!a.innerWillSet) {
			a.innerWillPrev = a.inner.style.willChange;
			a.innerWillSet = true;
		}
		a.inner.style.willChange = value;
	}

	function clearInnerWill(a: Atom) {
		if (!a.inner || a.inner === a.el || !a.innerWillSet) return;
		a.innerWillSet = false;
		if (a.innerWillPrev) a.inner.style.willChange = a.innerWillPrev;
		else a.inner.style.removeProperty('will-change');
	}

	function shouldHide(el: HTMLElement) {
		if (!el.isConnected) return false;
		const r = el.getBoundingClientRect();
		if (r.width < 2 || r.height < 1) return false;
		if (r.top < motionVh() - 1) return false;
		const cs = getComputedStyle(el);
		if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
		if (el.closest('[hidden]')) return false;
		return true;
	}

	function hasCssTransform(el: HTMLElement) {
		return getComputedStyle(el).transform !== 'none';
	}

	function makeAtom(el: HTMLElement, kind: AtomKind, ctx: WalkCtx, extra: Partial<Atom> = {}): Atom {
		return {
			el,
			kind,
			gentle: ctx.mode === 'gentle',
			hidden: false,
			done: false,
			...extra
		};
	}

	function makeCard(el: HTMLElement, ctx: WalkCtx, opts: { variant?: 'wipe' | 'tilt'; inner?: HTMLElement | null; rotateSign?: number } = {}): Atom {
		let variant = opts.variant ?? ctx.cardStyle;
		const cs = getComputedStyle(el);
		if (variant === 'wipe' && cs.clipPath && cs.clipPath !== 'none') variant = 'tilt';
		const sign = opts.rotateSign ?? (ctx.cardIndex % 2 === 0 ? 1 : -1);
		const amp = ctx.mode === 'gentle' ? (motionIsMobile() ? 0.5 : 0.8) : motionIsMobile() ? 0.9 : 1.4;
		ctx.cardIndex += 1;
		return makeAtom(el, 'card', ctx, {
			variant,
			rotate: sign * amp,
			inner: opts.inner ?? null
		});
	}

	function makeMedia(el: HTMLElement, inner: HTMLElement | null, ctx: WalkCtx): Atom {
		const cs = getComputedStyle(el);
		if (cs.clipPath && cs.clipPath !== 'none') {
			return makeCard(el, ctx, { variant: 'tilt' });
		}
		return makeAtom(el, 'media', ctx, { inner });
	}

	function makeScene(el: HTMLElement, ctx: WalkCtx): Atom {
		return makeAtom(el, 'scene', ctx, { noTransform: hasCssTransform(el) });
	}

	/* ---- hiding / clearing ------------------------------------------------ */

	function saveInline(a: Atom) {
		if (a.prevOpacity !== undefined) return;
		const st = a.el.style;
		a.prevOpacity = st.opacity;
		a.prevTransform = st.transform;
		a.prevClipPath = st.clipPath;
		a.prevTransformOrigin = st.transformOrigin;
	}

	function restoreInline(a: Atom) {
		if (a.prevOpacity === undefined) return;
		const st = a.el.style;
		const setOrRemove = (prop: 'opacity' | 'transform' | 'clip-path' | 'transform-origin', val: string | undefined) => {
			if (val) st.setProperty(prop, val);
			else st.removeProperty(prop);
		};
		setOrRemove('opacity', a.prevOpacity);
		setOrRemove('transform', a.prevTransform);
		setOrRemove('clip-path', a.prevClipPath);
		setOrRemove('transform-origin', a.prevTransformOrigin);
		a.prevOpacity = undefined;
		a.prevTransform = undefined;
		a.prevClipPath = undefined;
		a.prevTransformOrigin = undefined;
	}

	function saveInnerTransform(a: Atom) {
		if (!a.inner || a.inner === a.el || a.innerPrevTransform !== undefined) return;
		a.innerPrevTransform = a.inner.style.transform;
	}

	function restoreInnerTransform(a: Atom) {
		if (!a.inner || a.inner === a.el || a.innerPrevTransform === undefined) return;
		if (a.innerPrevTransform) a.inner.style.transform = a.innerPrevTransform;
		else a.inner.style.removeProperty('transform');
		a.innerPrevTransform = undefined;
	}

	function hideAtom(a: Atom): boolean {
		const el = a.el;
		if (!shouldHide(el)) return false;
		const mob = motionIsMobile();
		const scale = mob ? 0.62 : 1;
		const cs = getComputedStyle(el);
		const noT = cs.transform !== 'none';
		a.noTransform = noT;
		saveInline(a);
		if (a.kind === 'heading') {
			gsapInstance.set(el, { opacity: 0 });
		} else if (a.kind === 'text') {
			const y = (a.gentle ? 20 : 24) * scale;
			if (noT) gsapInstance.set(el, { opacity: 0 });
			else gsapInstance.set(el, { opacity: 0, y });
		} else if (a.kind === 'button') {
			if (noT) gsapInstance.set(el, { opacity: 0 });
			else gsapInstance.set(el, { opacity: 0, y: 24 * scale, scale: 0.94 });
		} else if (a.kind === 'row') {
			if (noT) gsapInstance.set(el, { opacity: 0 });
			else gsapInstance.set(el, { opacity: 0, x: -(mob ? 16 : 24) });
		} else if (a.kind === 'card') {
			if (a.variant === 'tilt') {
				if (noT) gsapInstance.set(el, { opacity: 0 });
				else gsapInstance.set(el, { opacity: 0, y: (a.gentle ? 22 : 32) * scale, rotate: a.rotate ?? 1.2 });
			} else {
				const r = el.getBoundingClientRect();
				gsapInstance.set(el, { clipPath: clipStart(r.width, r.height) });
				if (a.inner && a.inner !== el) {
					const ics = getComputedStyle(a.inner);
					if (ics.transform === 'none') {
						saveInnerTransform(a);
						gsapInstance.set(a.inner, { scale: 1.06 });
					}
				}
			}
		} else if (a.kind === 'media') {
			const r = el.getBoundingClientRect();
			gsapInstance.set(el, { clipPath: clipStart(r.width, r.height) });
			if (a.inner && a.inner !== el) {
				if (getComputedStyle(a.inner).transform === 'none') {
					saveInnerTransform(a);
					gsapInstance.set(a.inner, { scale: mob ? 1.04 : 1.08 });
				}
			} else if (a.inner === el && getComputedStyle(el).transform === 'none') {
				gsapInstance.set(el, { scale: mob ? 1.04 : 1.08 });
			}
		} else if (a.kind === 'scene') {
			if (noT) gsapInstance.set(el, { opacity: 0 });
			else gsapInstance.set(el, { opacity: 0, y: (a.gentle ? 18 : 26) * scale });
		} else if (a.kind === 'stat') {
			if (noT) gsapInstance.set(el, { opacity: 0 });
			else gsapInstance.set(el, { opacity: 0, y: 24 * scale });
		} else if (a.kind === 'divider') {
			gsapInstance.set(el, { scaleX: 0, transformOrigin: '0% 50%' });
		} else if (a.kind === 'icon') {
			gsapInstance.set(el, { opacity: 0, scale: 0.5 });
		}
		el.setAttribute('data-rv-hidden', '');
		a.hidden = true;
		return true;
	}

	function hideRootWipe(act: Act) {
		const el = act.rootWipe;
		if (!el || !shouldHide(el)) return false;
		act.rootPrevClip = el.style.clipPath;
		const r = el.getBoundingClientRect();
		gsapInstance.set(el, { clipPath: clipStart(r.width, r.height) });
		el.setAttribute('data-rv-hidden', '');
		return true;
	}

	function clearAtom(a: Atom, force: boolean) {
		const el = a.el;
		if (force) {
			gsapInstance.killTweensOf(el);
			if (a.inner) gsapInstance.killTweensOf(a.inner);
		}
		if (a.restoreHeading) a.restoreHeading();
		const rt = a.statRuntime;
		if (rt) {
			if (force) gsapInstance.killTweensOf(rt.proxy);
			if (!rt.restored && rt.dd.isConnected) {
				rt.restored = true;
				rt.dd.replaceChildren(...rt.origNodes);
			}
			a.statRuntime = undefined;
		}
		clearAtomWill(a);
		clearInnerWill(a);
		if (a.inner && a.inner !== el) {
			gsapInstance.killTweensOf(a.inner);
			gsapInstance.set(a.inner, { clearProps: 'transform' });
			restoreInnerTransform(a);
		}
		if (a.kind === 'text' || a.kind === 'button' || a.kind === 'row' || a.kind === 'scene' || a.kind === 'icon' || a.kind === 'stat' || a.kind === 'heading') {
			gsapInstance.set(el, { clearProps: 'opacity,transform' });
		} else if (a.kind === 'card') {
			gsapInstance.set(el, { clearProps: 'opacity,transform,clipPath' });
		} else if (a.kind === 'media') {
			gsapInstance.set(el, { clearProps: 'opacity,transform,clipPath' });
		} else if (a.kind === 'divider') {
			gsapInstance.set(el, { clearProps: 'opacity,transform,transformOrigin' });
		}
		restoreInline(a);
		el.removeAttribute('data-rv-hidden');
		a.hidden = false;
		a.done = true;
	}

	function clearRootWipe(act: Act) {
		if (!act.rootWipe) return;
		gsapInstance.killTweensOf(act.rootWipe);
		gsapInstance.set(act.rootWipe, { clearProps: 'clipPath' });
		clearRootWill(act.rootWipe);
		if (act.rootPrevClip) act.rootWipe.style.clipPath = act.rootPrevClip;
		else act.rootWipe.style.removeProperty('clip-path');
		act.rootPrevClip = undefined;
		act.rootWipe.removeAttribute('data-rv-hidden');
		act.rootHidden = false;
	}

	/* ---- timeline building ------------------------------------------------ */

	function stepFor(a: Atom) {
		if (a.kind === 'heading') return 0.075;
		if (a.kind === 'row' || a.kind === 'card') return 0.065;
		if (a.kind === 'icon') return 0.02;
		if (a.kind === 'divider') return 0.06;
		return 0.07;
	}

	function tweenHeading(tl: ReturnType<typeof gsap.timeline>, a: Atom, start: number) {
		const el = a.el;
		const built = buildHeadingLines(el);
		if (!built) {
			gsapInstance.set(el, { opacity: 0 });
			tl.to(el, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'opacity,transform' }, start);
			return;
		}
		const { fragment, inners, original } = built;
		const previousHeight = el.style.height;
		const originalHeight = el.getBoundingClientRect().height;
		let restored = false;
		const restore = () => {
			if (restored) return;
			restored = true;
			gsapInstance.killTweensOf(inners);
			if (el.isConnected) {
				el.replaceChildren(...original);
				el.style.height = previousHeight;
				gsapInstance.set(el, { clearProps: 'opacity,transform' });
				restoreInline(a);
			}
			el.removeAttribute('data-rv-hidden');
			a.restoreHeading = undefined;
		};
		a.restoreHeading = restore;
		el.replaceChildren(fragment);
		el.style.height = `${originalHeight}px`;
		gsapInstance.set(inners, { yPercent: 135 });
		gsapInstance.set(el, { opacity: 1 });
		tl.to(
			inners,
			{
				yPercent: 0,
				duration: 0.72,
				ease: 'power3.out',
				stagger: 0.075,
				onComplete: restore
			},
			start
		);
	}

	function tweenStat(tl: ReturnType<typeof gsap.timeline>, a: Atom, start: number) {
		const el = a.el;
		tl.to(el, { opacity: 1, ...(a.noTransform ? {} : { y: 0 }), duration: 0.58, ease: 'power3.out', clearProps: a.noTransform ? 'opacity' : 'opacity,transform' }, start);
		const dd = a.statDd;
		if (!dd) return;
		const raw = (dd.textContent || '').trim();
		const m = raw.match(/^(\D*?)(\d[\d,]*)(\D*)$/);
		if (!m) return;
		const value = parseInt(m[2].replace(/,/g, ''), 10);
		if (!Number.isFinite(value) || value < 2) return;
		const prefix = m[1] || '';
		const suffix = m[3] || '';
		const comma = m[2].includes(',');
		const origNodes = Array.from(dd.childNodes);
		const proxy = { v: 0 };
		const rt: StatRuntime = { dd, origNodes, proxy, restored: false };
		a.statRuntime = rt;
		tl.to(
			proxy,
			{
				v: value,
				duration: 0.84,
				ease: 'power2.out',
				onUpdate: () => {
					if (!dd.isConnected) return;
					const n = Math.round(proxy.v);
					dd.textContent = prefix + (comma ? n.toLocaleString('en-US') : String(n)) + suffix;
				},
				onComplete: () => {
					if (rt.restored) return;
					rt.restored = true;
					if (dd.isConnected) dd.replaceChildren(...origNodes);
				}
			},
			start + 0.06
		);
	}

	function addTween(tl: ReturnType<typeof gsap.timeline>, a: Atom, start: number) {
		const el = a.el;
		const durScale = a.gentle ? 0.8 : 1;
		const noT = !!a.noTransform;
		if (a.kind === 'heading') {
			tweenHeading(tl, a, start);
		} else if (a.kind === 'text') {
			setAtomWill(a, noT ? 'opacity' : 'transform, opacity');
			tl.to(
				el,
				{
					opacity: 1,
					...(noT ? {} : { y: 0 }),
					duration: 0.62 * durScale,
					ease: 'power3.out',
					clearProps: noT ? 'opacity' : 'opacity,transform'
				},
				start
			);
		} else if (a.kind === 'button') {
			setAtomWill(a, noT ? 'opacity' : 'transform, opacity');
			tl.to(
				el,
				{
					opacity: 1,
					...(noT ? {} : { y: 0, scale: 1 }),
					duration: 0.6 * durScale,
					ease: 'power3.out',
					clearProps: noT ? 'opacity' : 'opacity,transform'
				},
				start
			);
		} else if (a.kind === 'row') {
			setAtomWill(a, noT ? 'opacity' : 'transform, opacity');
			tl.to(
				el,
				{
					opacity: 1,
					...(noT ? {} : { x: 0 }),
					duration: 0.58 * durScale,
					ease: 'power3.out',
					clearProps: noT ? 'opacity' : 'opacity,transform'
				},
				start
			);
		} else if (a.kind === 'card') {
			if (a.variant === 'tilt') {
				setAtomWill(a, noT ? 'opacity' : 'transform, opacity');
				tl.to(
					el,
					{
						opacity: 1,
						...(noT ? {} : { y: 0, rotate: 0 }),
						duration: 0.72 * durScale,
						ease: 'power3.out',
						clearProps: noT ? 'opacity' : 'opacity,transform'
					},
					start
				);
			} else {
				setAtomWill(a, 'clip-path');
				const r = el.getBoundingClientRect();
				const w = Math.max(r.width, 2);
				const h = Math.max(r.height, 2);
				tl.set(el, { clipPath: clipStart(w, h) }, start);
				tl.to(el, { clipPath: clipEnd(w, h), duration: 0.78 * durScale, ease: 'power3.out' }, start);
				if (a.inner && a.inner !== el) {
					const ics = getComputedStyle(a.inner);
					if (ics.transform === 'none') {
						saveInnerTransform(a);
						setInnerWill(a, 'transform');
						tl.fromTo(
							a.inner,
							{ scale: 1.06 },
							{ scale: 1, duration: 0.86, ease: 'power3.out', clearProps: 'transform' },
							start
						);
					}
				}
			}
		} else if (a.kind === 'media') {
			const innerTransformNone = a.inner ? getComputedStyle(a.inner).transform === 'none' : false;
			setAtomWill(a, 'clip-path' + (innerTransformNone ? ', transform' : ''));
			const r = el.getBoundingClientRect();
			const w = Math.max(r.width, 2);
			const h = Math.max(r.height, 2);
			tl.set(el, { clipPath: clipStart(w, h) }, start);
			tl.to(el, { clipPath: clipEnd(w, h), duration: 0.82 * durScale, ease: 'power3.out' }, start);
			if (a.inner && a.inner !== el) {
				if (innerTransformNone) {
					saveInnerTransform(a);
					setInnerWill(a, 'transform');
					tl.to(a.inner, { scale: 1, duration: 0.9 * durScale, ease: 'power3.out', clearProps: 'transform' }, start);
				}
			} else if (a.inner === el && innerTransformNone) {
				tl.to(el, { scale: 1, duration: 0.9 * durScale, ease: 'power3.out' }, start);
			}
			tl.set(el, { clearProps: 'clipPath,transform' }, start + 0.9 * durScale);
		} else if (a.kind === 'scene') {
			setAtomWill(a, noT ? 'opacity' : 'transform, opacity');
			tl.to(
				el,
				{
					opacity: 1,
					...(noT ? {} : { y: 0 }),
					duration: 0.72 * durScale,
					ease: 'power3.out',
					clearProps: noT ? 'opacity' : 'opacity,transform'
				},
				start
			);
		} else if (a.kind === 'stat') {
			setAtomWill(a, noT ? 'opacity' : 'transform, opacity');
			tweenStat(tl, a, start);
		} else if (a.kind === 'divider') {
			setAtomWill(a, 'transform');
			tl.to(el, { scaleX: 1, duration: 0.68, ease: 'power3.out', clearProps: 'transform,transformOrigin' }, start);
		} else if (a.kind === 'icon') {
			setAtomWill(a, 'transform, opacity');
			tl.to(el, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)', clearProps: 'opacity,transform' }, start);
		}
	}

	function finalizeAct(act: Act, force: boolean) {
		if (act.state === 'done') return;
		act.state = 'done';
		const tl = act.timeline;
		act.timeline = undefined;
		if (force && tl) tl.kill();
		if (act.failsafe) window.clearTimeout(act.failsafe);
		act.failsafe = undefined;
		for (const a of act.atoms) {
			if (a.hidden) {
				clearAtom(a, force);
			} else {
				if (a.restoreHeading) a.restoreHeading();
				const rt = a.statRuntime;
				if (rt) {
					if (force) gsapInstance.killTweensOf(rt.proxy);
					if (!rt.restored && rt.dd.isConnected) {
						rt.restored = true;
						rt.dd.replaceChildren(...rt.origNodes);
					}
					a.statRuntime = undefined;
				}
				clearAtomWill(a);
				clearInnerWill(a);
				a.done = true;
			}
		}
		if (act.rootHidden) clearRootWipe(act);
		act.state = 'done';
		if (observer) {
			const list = actTriggers.get(act.trigger);
			if (!list || !list.some((x) => x.state === 'pending')) observer.unobserve(act.trigger);
		}
	}

	function runAct(act: Act, immediate: boolean) {
		if (aborted || act.state !== 'pending') return;
		const anyHidden = act.atoms.some((a) => a.hidden) || act.rootHidden;
		if (!anyHidden) {
			act.state = 'done';
			return;
		}
		if (immediate) {
			act.state = 'animating';
			finalizeAct(act, true);
			return;
		}
		act.state = 'animating';
		act.startedAt = performance.now();
		try {
			const tl = gsapInstance.timeline({
				defaults: { ease: 'power3.out' },
				onComplete: () => finalizeAct(act, false),
				onInterrupt: () => finalizeAct(act, true)
			});
			act.timeline = tl;
			const gentle = act.gentle;
			if (act.rootHidden && act.rootWipe) {
				setRootWill(act.rootWipe);
				const r = act.rootWipe.getBoundingClientRect();
				const w = Math.max(r.width, 2);
				const h = Math.max(r.height, 2);
				tl.set(act.rootWipe, { clipPath: clipStart(w, h) }, 0);
				tl.to(act.rootWipe, { clipPath: clipEnd(w, h), duration: gentle ? 0.62 : 0.82, ease: 'power3.out' }, 0);
				tl.set(act.rootWipe, { clearProps: 'clipPath' }, gentle ? 0.63 : 0.83);
			}
			const hiddenAtoms = act.atoms.filter((a) => a.hidden);
			const maxStart = act.rootHidden ? 0.32 : 0.38;
			let raw = 0;
			const rawStarts: number[] = [];
			for (const a of hiddenAtoms) {
				rawStarts.push(raw);
				raw += stepFor(a);
			}
			const lastRaw = rawStarts.length ? rawStarts[rawStarts.length - 1] : 0;
			const factor = lastRaw > maxStart ? maxStart / lastRaw : 1;
			const base = act.rootHidden ? 0.06 : 0;
			hiddenAtoms.forEach((a, i) => {
				addTween(tl, a, base + rawStarts[i] * factor);
			});
			act.failsafe = window.setTimeout(() => {
				if (act.state === 'animating') finalizeAct(act, true);
			}, MOTION_FALLBACK);
		} catch {
			finalizeAct(act, true);
		}
	}

	function setRootWill(el: HTMLElement) {
		if (!el.dataset.rvWill) {
			el.dataset.rvWillPrev = el.style.willChange;
			el.dataset.rvWill = '1';
		}
		el.style.willChange = 'clip-path';
	}

	function clearRootWill(el: HTMLElement) {
		if (!el.dataset.rvWill) return;
		delete el.dataset.rvWill;
		if (el.dataset.rvWillPrev) el.style.willChange = el.dataset.rvWillPrev;
		else el.style.removeProperty('will-change');
		delete el.dataset.rvWillPrev;
	}

	/* ---- long-form blocks (blog posts, tutorials, legal text) ------------ */

	function runLong(la: LongAtom, immediate: boolean, delay: number) {
		if (aborted || la.state !== 'pending') return;
		const a = la.atom;
		const el = a.el;
		if (!el.isConnected) {
			la.state = 'done';
			return;
		}
		if (immediate) {
			la.state = 'animating';
			finalizeLong(la, true);
			return;
		}
		la.state = 'animating';
		la.startedAt = performance.now();
		try {
			const durScale = a.gentle ? 0.78 : 1;
			const tl = gsapInstance.timeline({
				onComplete: () => finalizeLong(la, false),
				onInterrupt: () => finalizeLong(la, true)
			});
			if (a.kind === 'media') {
				setAtomWill(a, 'clip-path' + (a.inner && getComputedStyle(a.inner).transform === 'none' ? ', transform' : ''));
				const r = el.getBoundingClientRect();
				const w = Math.max(r.width, 2);
				const h = Math.max(r.height, 2);
				tl.set(el, { clipPath: clipStart(w, h) }, delay);
				tl.to(el, { clipPath: clipEnd(w, h), duration: 0.66 * durScale, ease: 'power3.out' }, delay);
				if (a.inner && a.inner !== el) {
					if (getComputedStyle(a.inner).transform === 'none') {
						saveInnerTransform(a);
						setInnerWill(a, 'transform');
						tl.to(a.inner, { scale: 1, duration: 0.72 * durScale, ease: 'power3.out', clearProps: 'transform' }, delay);
					}
				} else if (a.inner === el && getComputedStyle(el).transform === 'none') {
					tl.to(el, { scale: 1, duration: 0.72 * durScale, ease: 'power3.out' }, delay);
				}
				tl.set(el, { clearProps: 'clipPath,transform' }, delay + 0.74 * durScale);
			} else if (a.kind === 'divider') {
				setAtomWill(a, 'transform');
				tl.to(el, { scaleX: 1, duration: 0.58, ease: 'power3.out', clearProps: 'transform,transformOrigin' }, delay);
			} else {
				setAtomWill(a, 'transform, opacity');
				tl.to(
					el,
					{
						opacity: 1,
						y: 0,
						duration: 0.5 * durScale,
						ease: 'power3.out',
						clearProps: 'opacity,transform'
					},
					delay
				);
			}
			la.failsafe = window.setTimeout(() => {
				if (la.state === 'animating') finalizeLong(la, true);
			}, MOTION_FALLBACK + delay * 1000);
		} catch {
			finalizeLong(la, true);
		}
	}

	function finalizeLong(la: LongAtom, force: boolean) {
		if (force) gsapInstance.killTweensOf(la.atom.el);
		if (la.failsafe) window.clearTimeout(la.failsafe);
		la.failsafe = undefined;
		if (la.atom.hidden) clearAtom(la.atom, force);
		else clearAtomWill(la.atom);
		la.atom.done = true;
		la.state = 'done';
		if (observer) observer.unobserve(la.atom.el);
	}

	function hideLongAtom(a: Atom, el: HTMLElement): boolean {
		if (!shouldHide(el)) return false;
		const mob = motionIsMobile();
		saveInline(a);
		if (a.kind === 'media') {
			const r = el.getBoundingClientRect();
			gsapInstance.set(el, { clipPath: clipStart(r.width, r.height) });
			if (a.inner && a.inner !== el) {
				if (getComputedStyle(a.inner).transform === 'none') {
					saveInnerTransform(a);
					gsapInstance.set(a.inner, { scale: mob ? 1.04 : 1.06 });
				}
			} else if (a.inner === el && getComputedStyle(el).transform === 'none') {
				gsapInstance.set(el, { scale: mob ? 1.04 : 1.06 });
			}
		} else if (a.kind === 'divider') {
			gsapInstance.set(el, { scaleX: 0, transformOrigin: '0% 50%' });
		} else {
			gsapInstance.set(el, { opacity: 0, y: (a.gentle ? 20 : 22) * (mob ? 0.62 : 1) });
		}
		el.setAttribute('data-rv-hidden', '');
		a.hidden = true;
		return true;
	}

	type LongSpec = { el: HTMLElement; kind: 'text' | 'media' | 'divider'; inner?: HTMLElement | null };

	function addLongSpecs(specs: LongSpec[]) {
		for (const spec of specs) {
			if (!spec.el.isConnected) continue;
			const a: Atom = {
				el: spec.el,
				kind: spec.kind,
				inner: spec.inner ?? null,
				gentle: true,
				hidden: false,
				done: false
			};
			if (hideLongAtom(a, spec.el)) {
				const la: LongAtom = { atom: a, state: 'pending' };
				longAtoms.push(la);
			}
		}
	}

	function isOnlyImageParagraph(el: HTMLElement) {
		if (!el.querySelector('img')) return null;
		const clone = el.cloneNode(true) as HTMLElement;
		clone.querySelectorAll('img').forEach((img) => img.remove());
		if ((clone.textContent || '').trim().length > 0) return null;
		const imgs = el.querySelectorAll('img');
		return imgs.length === 1 ? imgs[0] : null;
	}

	function collectLongTutorial(container: HTMLElement) {
		const specs: LongSpec[] = [];
		const addText = (el: HTMLElement) => specs.push({ el, kind: 'text' });
		const addMedia = (el: HTMLElement, inner: HTMLElement | null) => specs.push({ el, kind: 'media', inner });
		const addMediaOrText = (el: HTMLElement) => {
			const img = el.tagName === 'IMG' ? el : el.querySelector('img');
			if (img) addMedia(el, img);
			else addText(el);
		};
		const block = (el: HTMLElement) => {
			if (!(el instanceof HTMLElement)) return;
			if (el.matches('script, style, .sr-only, [hidden], .heading-anchor')) return;
			const tag = el.tagName;
			if (tag === 'IMG') {
				addMedia(el, el);
				return;
			}
			if (tag === 'P') {
				const img = isOnlyImageParagraph(el);
				if (img) addMedia(el, img);
				else addText(el);
				return;
			}
			if (el.matches('.doc-img-wrapper, .standalone-img-block')) {
				addMediaOrText(el);
				return;
			}
			if (tag === 'FIGURE') {
				addMediaOrText(el);
				return;
			}
			if (tag === 'HR') {
				specs.push({ el, kind: 'divider' });
				return;
			}
			if (/^H[2-6]$/.test(tag) || el.matches('ul, ol, blockquote, pre, table, .prose-table-scroll, .mermaid-container, .callout-box')) {
				addText(el);
				return;
			}
			if (el.children.length === 0) {
				if ((el.textContent || '').trim()) addText(el);
				return;
			}
			for (const c of Array.from(el.children)) {
				if (c instanceof HTMLElement) block(c);
			}
		};
		for (const child of Array.from(container.children)) {
			if (!(child instanceof HTMLElement)) continue;
			if (child.matches('.step-unit')) {
				for (const sub of Array.from(child.children)) {
					if (!(sub instanceof HTMLElement)) continue;
					if (sub.matches('.step-unit-header')) addText(sub);
					else if (sub.matches('.step-unit-body')) {
						for (const c of Array.from(sub.children)) {
							if (c instanceof HTMLElement) block(c);
						}
					} else block(sub);
				}
			} else {
				block(child);
			}
		}
		addLongSpecs(specs);
	}

	/* ---- generic walker --------------------------------------------------- */

	const SKIP_SELECTOR = [
		'.toc',
		'.toc-small',
		'.toc-large',
		'.progress',
		'.mobile-bar',
		'.where',
		'.skip-link',
		'.sr',
		'.sr-only',
		'.heading-anchor',
		'form',
		'.search',
		'dialog',
		'.sheet',
		'.zoom',
		'.modal-overlay',
		'[role="dialog"]',
		'[aria-hidden="true"]',
		'[hidden]'
	].join(', ');

	const SKIP_TAGS = new Set([
		'SCRIPT',
		'STYLE',
		'NOSCRIPT',
		'TEMPLATE',
		'LINK',
		'META',
		'BR',
		'SOURCE',
		'TRACK',
		'INPUT',
		'SELECT',
		'TEXTAREA',
		'OPTION',
		'DATALIST',
		'PROGRESS',
		'METER',
		'SVG',
		'CANVAS',
		'IFRAME',
		'VIDEO',
		'AUDIO',
		'PICTURE',
		'FORM'
	]);

	function isScene(el: HTMLElement) {
		if (
			el.matches(
				'.switch, .demo, .climb, .collect, .copies, .rules, .sort, .month, .burden, .compare, .steps, .flow, .chat, .dawn-city, .trial dl, section.b-deep .wrap > ul, .week, .map .wrap > .chat, .map .wrap > .group, .first ol, .why ol, .logo, #testimoni .wrap > ul, #target-audience .wrap > ul'
			)
		) {
			return true;
		}
		return false;
	}

	function forceSpecial(el: HTMLElement, ctx: WalkCtx): Atom | null {
		if (el.matches('.portrait, .teacher, .dial, .b-shot, .strip > li')) {
			const img = el.tagName === 'IMG' ? el : el.querySelector('img');
			return { el, kind: 'media', inner: img, hidden: false, done: false, gentle: ctx.mode === 'gentle' };
		}
		if (el.matches('#testimoni .side dl > div')) {
			const dd = el.querySelector('dd');
			return { el, kind: 'stat', statDd: dd ?? undefined, hidden: false, done: false, gentle: false };
		}
		if (el.matches('.pager .next')) {
			return computedCardFor(el);
		}
		return null;
	}

	function computedCardFor(el: HTMLElement): Atom {
		const cs = getComputedStyle(el);
		let variant: 'wipe' | 'tilt' = 'wipe';
		if (cs.clipPath && cs.clipPath !== 'none') variant = 'tilt';
		return { el, kind: 'card', variant, rotate: motionIsMobile() ? 0.9 : 1.4, inner: null, hidden: false, done: false, gentle: false };
	}

	function isFeatureLi(li: HTMLElement) {
		const span = li.querySelector(':scope > span');
		const div = li.querySelector(':scope > div');
		return !!(span && span.querySelector('svg') && div && li.children.length <= 2);
	}

	function isPanelLike(el: HTMLElement) {
		if (!el.matches('div, section, aside, a, header')) return false;
		if (el.matches('.cycle, .b-actions, .actions, .share, .pager, .pill, .grid, .duo, .beliefs, .wrap, .top, .section-head, .b-head')) return false;
		const cs = getComputedStyle(el);
		if (!motionColorHasAlpha(cs.backgroundColor)) return false;
		const radius = parseFloat(cs.borderTopLeftRadius) || 0;
		const shadow = cs.boxShadow && cs.boxShadow !== 'none';
		return radius > 0 || shadow;
	}

	function visibleChildren(el: HTMLElement) {
		return Array.from(el.children).filter((c): c is HTMLElement => {
			if (!(c instanceof HTMLElement)) return false;
			if (SKIP_TAGS.has(c.tagName)) return false;
			if (c.matches('[aria-hidden="true"], [hidden], script, style')) return false;
			const cs = getComputedStyle(c);
			if (cs.display === 'none' || cs.visibility === 'hidden') return false;
			return true;
		});
	}

	function isCardChild(el: HTMLElement) {
		if (el.matches('article, .panel')) return true;
		if (el.matches('.card')) return true;
		if (isPanelLike(el)) return true;
		const cs = getComputedStyle(el);
		return motionColorHasAlpha(cs.backgroundColor) && (parseFloat(cs.borderTopLeftRadius) || 0) > 0;
	}

	function isCardGrid(el: HTMLElement) {
		if (!el.matches('div, section, aside')) return false;
		if (el.matches('.cycle, .b-actions, .actions, .share, .pager, .wrap, .top, .section-head, .b-head, .list, .b-faq, .duo-wrap')) return false;
		if (el.classList.contains('post-grid')) return false;
		const kids = visibleChildren(el).filter((c) => !c.matches('.sr-only'));
		if (kids.length < 2) return false;
		if (kids.every((c) => c.tagName === 'LABEL')) return false;
		return kids.every((c) => isCardChild(c));
	}

	function collectAtoms(root: HTMLElement, ctx: WalkCtx): Atom[] {
		const atoms: Atom[] = [];
		const visited = new Set<HTMLElement>();

		function push(a: Atom | null) {
			if (!a) return;
			if (visited.has(a.el)) return;
			visited.add(a.el);
			atoms.push(a);
		}

		function handleConnects(section: HTMLElement) {
			const h2 = section.querySelector<HTMLElement>('.head h2');
			const all = section.querySelector<HTMLElement>('.head a.all');
			if (h2) push(classify(h2, ctx));
			if (all) push(makeAtom(all, 'text', ctx));
			const cards: HTMLElement[] = [];
			const wide = section.querySelector<HTMLElement>('ul.grid > li.wide');
			const tiles: HTMLElement[] = [];
			if (wide) {
				push(makeCard(wide, ctx, { variant: 'wipe' }));
				wide.querySelectorAll<HTMLElement>(':scope > dl > div').forEach((t) => tiles.push(t));
			}
			section.querySelectorAll<HTMLElement>('ul.grid > li.card').forEach((li) => {
				if (li === wide) return;
				cards.push(li);
			});
			for (const li of cards) push(makeCard(li, ctx));
			for (const tile of tiles) {
				push(makeCard(tile, ctx, { variant: 'tilt' }));
			}
		}

		function walk(el: HTMLElement) {
			if (!(el instanceof HTMLElement)) return;
			if (visited.has(el)) return;
			if (el.matches(SKIP_SELECTOR)) return;
			if (SKIP_TAGS.has(el.tagName)) return;
			if (el.matches('[hidden], script, style, .sr-only, .sr')) return;
			const cs = getComputedStyle(el);
			if (cs.display === 'none' || cs.visibility === 'hidden') return;
			if (cs.opacity === '0' && !isScene(el)) return;
			if (isScene(el)) {
				push(makeScene(el, ctx));
				return;
			}
			const special = forceSpecial(el, ctx);
			if (special) {
				push({ ...special, gentle: ctx.mode === 'gentle' });
				return;
			}
			// headings & text leaves
			const tag = el.tagName;
			if (tag === 'HR') {
				push(makeAtom(el, 'divider', ctx));
				return;
			}
			if (/^H[1-6]$/.test(tag)) {
				const isFooter = ctx.inFooter;
				const splittable = splittableHeading(el);
				if (!ctx.mode || ctx.mode === 'normal') {
					if (!isFooter && (tag === 'H2' || tag === 'H3') && splittable) push(makeAtom(el, 'heading', ctx));
					else push(makeAtom(el, 'text', ctx));
				} else {
					push(makeAtom(el, 'text', ctx));
				}
				return;
			}
			if (el.matches('p, small, dt, dd, figcaption, blockquote, address')) {
				push(makeAtom(el, 'text', ctx));
				return;
			}
			if (tag === 'LABEL') {
				if (el.querySelector('input[type="checkbox"], input[type="radio"]')) {
					if (el.querySelector('input[type="checkbox"]')) push(makeAtom(el, 'row', ctx));
					else push(makeAtom(el, 'text', ctx));
				} else {
					push(makeAtom(el, 'text', ctx));
				}
				return;
			}
			if (tag === 'DETAILS') {
				push(makeAtom(el, 'row', ctx));
				return;
			}
			if (tag === 'IMG') {
				push(makeMedia(el, el, ctx));
				return;
			}
			if (el.matches('a.btn, a.b-btn, a.button, a.cta-primary, a.cta-secondary, a.closed-cta, button.b-btn, button.btn, .b-actions button, .actions button, .cycle button, .share button, .share a.btn, .pill, a.pill')) {
				push(makeAtom(el, 'button', ctx));
				return;
			}
			if (tag === 'BUTTON') {
				push(makeAtom(el, 'button', ctx));
				return;
			}
			if (tag === 'A') {
				if (isPanelLike(el)) {
					push(makeCard(el, ctx, { inner: el.querySelector('img') }));
					return;
				}
				push(makeAtom(el, 'text', ctx));
				return;
			}
			if (tag === 'ARTICLE') {
				push(makeCard(el, ctx, { inner: el.querySelector('img') }));
				return;
			}
			if (tag === 'UL' || tag === 'OL') {
				handleList(el);
				return;
			}
			if (el.classList.contains('post-grid')) {
				for (const child of visibleChildren(el)) {
					const card = child.matches('[data-post-item]') ? child.querySelector<HTMLElement>('article.card') ?? child : child;
					push(makeCard(card, ctx, { inner: card.querySelector('img') }));
				}
				return;
			}
			if (isCardGrid(el)) {
				for (const child of visibleChildren(el)) {
					const innerImg = child.tagName === 'ARTICLE' ? null : child.querySelector('img');
					push(makeCard(child, ctx, { inner: innerImg }));
				}
				return;
			}
			if (isPanelLike(el)) {
				push(makeCard(el, ctx, { inner: null }));
				return;
			}
			if (el.children.length === 0) {
				if ((el.textContent || '').trim()) push(makeAtom(el, 'text', ctx));
				return;
			}
			for (const child of Array.from(el.children)) {
				if (child instanceof HTMLElement) walk(child);
			}
		}

		function handleList(list: HTMLElement) {
			const items = Array.from(list.children).filter((c): c is HTMLElement => {
				if (!(c instanceof HTMLElement)) return false;
				if (c.tagName !== 'LI') return false;
				if (c.matches('[aria-hidden="true"], [hidden]')) return false;
				const cs = getComputedStyle(c);
				return cs.display !== 'none' && cs.visibility !== 'hidden';
			});
			if (!items.length) {
				for (const child of Array.from(list.children)) {
					if (child instanceof HTMLElement) walk(child);
				}
				return;
			}
			if (ctx.mode === 'gentle') {
				push(makeAtom(list, 'text', ctx));
				return;
			}
			if (ctx.inFooter) {
				push(makeAtom(list, 'text', ctx));
				return;
			}
			const feature = items.every((li) => isFeatureLi(li));
			if (feature) {
				for (const li of items) {
					const span = li.querySelector<HTMLElement>(':scope > span');
					const div = li.querySelector<HTMLElement>(':scope > div');
					if (div) push(makeAtom(div, 'text', ctx));
					if (span) push(makeAtom(span, 'icon', ctx));
				}
				return;
			}
			for (const li of items) {
				if (li.matches('.strip > li')) {
					const img = li.querySelector('img');
					push(makeMedia(li, img, ctx));
					continue;
				}
				const first = li.firstElementChild;
				if (first && first.tagName === 'A' && li.children.length === 1) {
					const a = first as HTMLElement;
					const acs = getComputedStyle(a);
					if (motionColorHasAlpha(acs.backgroundColor) || (parseFloat(acs.borderTopLeftRadius) || 0) > 0) {
						push(makeCard(a, ctx, { inner: a.querySelector('img') }));
						continue;
					}
				}
				if (li.querySelector('img') && (li.textContent || '').trim().length < 40) {
					push(makeMedia(li, li.querySelector('img'), ctx));
					continue;
				}
				const lcs = getComputedStyle(li);
				const pic = li.querySelector(':scope > .pic, :scope > .shot, :scope > .teacher, :scope > .portrait');
				if (pic || (motionColorHasAlpha(lcs.backgroundColor) && (parseFloat(lcs.borderTopLeftRadius) || 0) > 0)) {
					push(makeCard(li, ctx, { inner: li.querySelector('img') }));
					continue;
				}
				push(makeAtom(li, 'row', ctx));
			}
		}

		function classify(el: HTMLElement, c: WalkCtx): Atom {
			const tag = el.tagName;
			if (/^H[1-6]$/.test(tag)) {
				if (c.mode === 'normal' && (tag === 'H2' || tag === 'H3') && !c.inFooter && splittableHeading(el)) return makeAtom(el, 'heading', c);
				return makeAtom(el, 'text', c);
			}
			if (tag === 'A' || tag === 'BUTTON') return makeAtom(el, 'text', c);
			return makeAtom(el, 'text', c);
		}

		if (root.matches('.connects')) {
			handleConnects(root);
			return atoms;
		}
		for (const child of Array.from(root.children)) {
			if (child instanceof HTMLElement) walk(child);
		}
		return atoms;
	}

	function splittableHeading(el: HTMLElement) {
		if (!el.textContent || !el.textContent.trim()) return false;
		if (el.querySelector('a, button, input, select, textarea, summary, br, svg, img, video, canvas, time')) return false;
		const style = getComputedStyle(el);
		if (style.animationName && style.animationName !== 'none') return false;
		const walker = document.createTreeWalker(el, NodeFilter.SHOW_COMMENT);
		if (walker.nextNode() !== null) return false;
		return true;
	}

	/* ---- root discovery --------------------------------------------------- */

	function landingRoots(): RootSpec[] {
		const roots: RootSpec[] = [];
		const footer = document.querySelector<HTMLElement>('body footer');
		if (isCheckout) {
			if (footer) roots.push({ el: footer });
			return roots;
		}
		if (isLegal) {
			document.querySelectorAll<HTMLElement>('main > section').forEach((el) => {
				if (el.matches('.hero')) return;
				roots.push({ el });
			});
			document.querySelectorAll<HTMLElement>('main .reading > article > section').forEach((el) => {
				roots.push({ el, mode: 'gentle' });
			});
		} else if (isTutorialDetail) {
			document.querySelectorAll<HTMLElement>('main section').forEach((el) => {
				if (el.matches('.hero')) return;
				roots.push({ el });
			});
			const pager = document.querySelector<HTMLElement>('main .pager');
			if (pager) roots.push({ el: pager });
			const prose = document.querySelector<HTMLElement>('main .prose-content');
			if (prose) collectLongTutorial(prose);
		} else {
			document.querySelectorAll<HTMLElement>('main section').forEach((el) => {
				if (el.matches('.night, .hello, .hero, .opening, .top, .finder')) return;
				if (el.closest('.night, .hero, .opening, .top, .finder')) return;
				if (path === '/' && el.matches('#cara-kerja')) {
					const head = el.querySelector<HTMLElement>(':scope > .wrap > h2');
					if (head) roots.push({ el: head, atomic: 'heading' });
					el.querySelectorAll<HTMLElement>(':scope > .wrap > article').forEach((article) => {
						roots.push({ el: article, rootWipe: true });
					});
					return;
				}
				if (el.matches('.connects')) {
					roots.push({ el, noSplit: true });
					return;
				}
				roots.push({ el });
			});
		}
		if (footer) roots.push({ el: footer });
		return roots;
	}

	/* ---- setup ------------------------------------------------------------ */

	function buildAct(spec: RootSpec, cardStyle: 'wipe' | 'tilt') {
		const el = spec.el;
		if (!el.isConnected) return;
		const r0 = el.getBoundingClientRect();
		if (r0.width < 2 || r0.height < 1) return;
		const ctx: WalkCtx = {
			mode: spec.mode ?? 'normal',
			cardStyle,
			cardIndex: 0,
			inFooter: el.tagName === 'FOOTER'
		};
		let atoms: Atom[];
		if (spec.atomic === 'card') {
			atoms = [makeCard(el, ctx, { inner: el.querySelector('img') })];
		} else if (spec.atomic === 'heading') {
			atoms = [makeAtom(el, !ctx.inFooter && (el.tagName === 'H2' || el.tagName === 'H3') && splittableHeading(el) ? 'heading' : 'text', ctx)];
		} else if (spec.atomic === 'text') {
			atoms = [makeAtom(el, 'text', ctx)];
		} else if (isScene(el)) {
			atoms = [makeScene(el, ctx)];
		} else if (el.matches('.demo, .portrait, .teacher, .dawn-city, .week, .trial dl, section.b-deep .wrap > ul')) {
			atoms = [makeScene(el, ctx)];
		} else {
			atoms = collectAtoms(el, ctx);
		}
		atoms = atoms.filter((a) => a && a.el.isConnected);
		if (!atoms.length && !spec.rootWipe) return;

		const vh = motionVh();
		const rootHeight = r0.height;
		const tall = !spec.noSplit && rootHeight > vh * 1.35;
		const groups: { atoms: Atom[]; trigger: HTMLElement }[] = [];
		if (!tall) {
			groups.push({ atoms, trigger: el });
		} else {
			const tol = Math.max(150, vh * 0.16);
			const scrollY = window.scrollY || 0;
			let current: { atoms: Atom[]; trigger: HTMLElement; firstTop: number } | null = null;
			for (const a of atoms) {
				const top = a.el.getBoundingClientRect().top + scrollY;
				if (!current) {
					current = { atoms: [a], trigger: a.el, firstTop: top };
					continue;
				}
				// Tiles / children physically inside an earlier group keep their visual order.
				if (top - current.firstTop <= tol) {
					current.atoms.push(a);
				} else {
					groups.push({ atoms: current.atoms, trigger: current.trigger });
					current = { atoms: [a], trigger: a.el, firstTop: top };
				}
			}
			if (current) groups.push({ atoms: current.atoms, trigger: current.trigger });
			if (groups.length > 1 && groups[0]) groups[0].trigger = el;
		}
		groups.forEach((g, gi) => {
			const act: Act = {
				root: el,
				trigger: g.trigger,
				atoms: g.atoms,
				rootWipe: gi === 0 && spec.rootWipe ? el : null,
				rootHidden: false,
				state: 'pending',
				gentle: spec.mode === 'gentle'
			};
			acts.push(act);
		});
	}

	let rootIndex = 0;
	try {
		const roots = landingRoots();
		for (const spec of roots) {
			if (!spec.el) continue;
			buildAct(spec, rootIndex % 2 === 0 ? 'wipe' : 'tilt');
			rootIndex += 1;
		}
	} catch {
		revealAll();
		return;
	}

	/* ---- initial states (only below the fold, only until the trigger) ----- */

	const line = motionTriggerY();
	for (const act of acts) {
		if (!act.trigger.isConnected) {
			act.state = 'done';
			continue;
		}
		const tr = act.trigger.getBoundingClientRect();
		if (tr.top <= line) {
			act.state = 'shown';
			for (const a of act.atoms) a.done = true;
			continue;
		}
		let any = false;
		try {
			if (act.rootWipe) {
				act.rootHidden = hideRootWipe(act);
				if (act.rootHidden) any = true;
			}
			for (const a of act.atoms) {
				if (hideAtom(a)) any = true;
				else a.done = true;
			}
		} catch {
			finalizeAct(act, true);
			continue;
		}
		if (!any) act.state = 'shown';
	}

	/* ---- observer + scroll fallback --------------------------------------- */

	function hasWork() {
		for (const act of acts) {
			if (act.state === 'pending' || act.state === 'animating') return true;
		}
		for (const la of longAtoms) {
			if (la.state === 'pending' || la.state === 'animating') return true;
		}
		return false;
	}

	function checkTriggers() {
		if (aborted) return;
		const now = performance.now();
		const vh = motionVh();
		const tl = motionTriggerY();
		const maxY = document.documentElement.scrollHeight - vh;
		const atBottom = maxY > 0 && (window.scrollY || 0) >= maxY - 3;
		const inView = (el: HTMLElement) => {
			if (!el.isConnected) return false;
			const r = el.getBoundingClientRect();
			return r.width > 1 && r.height > 1 && r.top < vh && r.bottom > 0;
		};
		for (const act of acts) {
			if (act.state === 'pending') {
				const r = act.trigger.getBoundingClientRect();
				if (r.top <= tl) {
					if (r.top < 0 || r.bottom < 0) runAct(act, true);
					else runAct(act, false);
					continue;
				}
				let visible = false;
				if (atBottom || act.atoms.some((a) => a.hidden && inView(a.el))) {
					visible = act.atoms.some((a) => a.hidden && inView(a.el)) || (act.rootHidden && act.rootWipe ? inView(act.rootWipe) : false);
				}
				if (visible) {
					if (atBottom) {
						runAct(act, false);
						continue;
					}
					if (!act.inViewSince) act.inViewSince = now;
					else if (now - act.inViewSince >= MOTION_FALLBACK) runAct(act, true);
				} else {
					act.inViewSince = undefined;
				}
			} else if (act.state === 'animating' && act.startedAt && now - act.startedAt > MOTION_FALLBACK + 80) {
				finalizeAct(act, true);
			}
		}
		for (const la of longAtoms) {
			if (la.state === 'pending') {
				const el = la.atom.el;
				if (!el.isConnected) {
					la.state = 'done';
					continue;
				}
				const r = el.getBoundingClientRect();
				if (r.top <= tl) {
					if (r.top < 0 || r.bottom <= 0) runLong(la, true, 0);
					else runLong(la, false, 0);
					continue;
				}
				if (r.top < vh) {
					if (atBottom) {
						runLong(la, false, 0);
					} else if (!la.inViewSince) {
						la.inViewSince = now;
					} else if (now - la.inViewSince >= MOTION_FALLBACK) {
						runLong(la, true, 0);
					}
					continue;
				}
				la.inViewSince = undefined;
				// Single-column long-form blocks are sorted top to bottom.
				if (!atBottom) break;
			} else if (la.state === 'animating' && la.startedAt && now - la.startedAt > MOTION_FALLBACK + 120) {
				finalizeLong(la, true);
			}
		}
	}

	function onScroll() {
		if (scrollTicking || aborted) return;
		scrollTicking = true;
		requestAnimationFrame(() => {
			scrollTicking = false;
			if (!hasWork()) return;
			checkTriggers();
		});
	}

	function setupObserver() {
		if (typeof IntersectionObserver === 'undefined') return;
		observer = new IntersectionObserver(
			(entries) => {
				if (aborted) return;
				let longDelay = 0;
				const seen = new Set<Element>();
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const target = entry.target;
					const list = actTriggers.get(target);
					if (list) {
						for (const act of list) {
							if (act.state === 'pending') {
								const r = act.trigger.getBoundingClientRect();
								if (r.top < 0 || r.bottom < 0) runAct(act, true);
								else runAct(act, false);
							}
						}
					}
					const la = longMap.get(target);
					if (la && la.state === 'pending' && !seen.has(target)) {
						seen.add(target);
						if (la.atom.el.isConnected) {
							runLong(la, false, longDelay);
							longDelay += 0.045;
						}
					}
				}
			},
			{ rootMargin: '0px 0px -18% 0px', threshold: 0.01 }
		);
		for (const act of acts) {
			if (act.state !== 'pending') continue;
			const list = actTriggers.get(act.trigger) ?? [];
			list.push(act);
			actTriggers.set(act.trigger, list);
			observer.observe(act.trigger);
		}
		for (const la of longAtoms) {
			if (la.state !== 'pending') continue;
			longMap.set(la.atom.el, la);
			observer.observe(la.atom.el);
		}
	}

	function setupSafety() {
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		if (safetyTimer) window.clearInterval(safetyTimer);
		safetyTimer = window.setInterval(() => {
			if (aborted) return;
			checkTriggers();
			if (!hasWork()) {
				window.clearInterval(safetyTimer);
				safetyTimer = 0;
			}
		}, 300);
	}

	function revealAll() {
		if (revealAllDone) return;
		revealAllDone = true;
		aborted = true;
		if (safetyTimer) {
			window.clearInterval(safetyTimer);
			safetyTimer = 0;
		}
		window.removeEventListener('scroll', onScroll);
		window.removeEventListener('resize', onScroll);
		if (observer) {
			observer.disconnect();
			observer = null;
		}
		for (const act of acts) {
			if (act.state === 'pending' || act.state === 'animating') {
				act.state = 'animating';
				finalizeAct(act, true);
			} else if (act.state === 'done') {
				for (const a of act.atoms) {
					if (a.restoreHeading) a.restoreHeading();
					const rt = a.statRuntime;
					if (rt) {
						gsapInstance.killTweensOf(rt.proxy);
						if (!rt.restored && rt.dd.isConnected) {
							rt.restored = true;
							rt.dd.replaceChildren(...rt.origNodes);
						}
						a.statRuntime = undefined;
					}
					clearAtomWill(a);
					clearInnerWill(a);
				}
				if (act.rootWipe) clearRootWipe(act);
			}
		}
		for (const la of longAtoms) {
			if (la.state === 'pending' || la.state === 'animating') {
				la.state = 'animating';
				finalizeLong(la, true);
			}
		}
	}

	// Activate
	try {
		setupObserver();
		setupSafety();
		checkTriggers();
	} catch {
		revealAll();
		return;
	}

	window.addEventListener('pageshow', (event) => {
		if (event.persisted) revealAll();
	});
	window.addEventListener('beforeprint', revealAll);
	const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
	const onReduce = () => {
		if (reduceQuery.matches) revealAll();
	};
	if (typeof reduceQuery.addEventListener === 'function') reduceQuery.addEventListener('change', onReduce);
	else if (typeof (reduceQuery as unknown as { addListener?: (cb: () => void) => void }).addListener === 'function') {
		(reduceQuery as unknown as { addListener: (cb: () => void) => void }).addListener(onReduce);
	}
}

function setupRefresh(lenis: Lenis) {
	let timer = 0;
	const refresh = () => {
		window.clearTimeout(timer);
		timer = window.setTimeout(() => {
			lenis.resize();
			ScrollTrigger.refresh();
		}, 120);
	};

	window.addEventListener('resize', refresh, { passive: true });
	window.addEventListener('load', refresh, { once: true });
	if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
	if ('ResizeObserver' in window) {
		const target = document.querySelector('main') ?? document.body;
		const observer = new ResizeObserver(refresh);
		observer.observe(target);
	}
}
