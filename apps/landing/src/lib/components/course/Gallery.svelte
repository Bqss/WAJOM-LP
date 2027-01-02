<script lang="ts">
	import { t } from '$lib/i18n.svelte';
	import { copy, say } from './copy';

	const items = [
		{
			src: '/gallery/course1.jpeg',
			avif: '/gallery/course1-500.avif 500w, /gallery/course1-800.avif 800w, /gallery/course1-1000.avif 1000w, /gallery/course1-1600.avif 1600w',
			webp: '/gallery/course1-500.webp 500w, /gallery/course1-800.webp 800w, /gallery/course1-1000.webp 1000w, /gallery/course1-1600.webp 1600w',
			sizes: '(max-width: 600px) 90vw, (max-width: 1300px) 36vw, 500px',
			title: ['Sesi Zoom Bersama Peserta', 'Live Participant Zoom Session'],
			caption: ['Tangkapan skrin sesi bimbingan live interaktif bersama para usahawan & leader yang menyertai kelas Wajom.', 'A live interactive coaching session with entrepreneurs and leaders attending the Wajom class.'],
			alt: ['Paparan grid peserta semasa sesi Zoom Wajom Agent AI Mastery.', 'Participant grid during the Wajom Agent AI Mastery Zoom session.'],
			width: 1600,
			height: 1000
		},
		{
			src: '/gallery/course2.jpeg',
			avif: '/gallery/course2-500.avif 500w, /gallery/course2-800.avif 800w, /gallery/course2-1000.avif 1000w, /gallery/course2-1600.avif 1600w',
			webp: '/gallery/course2-500.webp 500w, /gallery/course2-800.webp 800w, /gallery/course2-1000.webp 1000w, /gallery/course2-1600.webp 1600w',
			sizes: '(max-width: 600px) 90vw, (max-width: 1300px) 36vw, 500px',
			title: ['Suasana Di Dalam Kelas Wajom', 'Inside the Wajom Class'],
			caption: ['Bimbingan praktikal langkah demi langkah dalam menyediakan AI closing gaya manusia dan automasi WhatsApp.', 'Step-by-step practical coaching for human-style AI closing and WhatsApp automation.'],
			alt: ['Peserta dalam paparan grid pada sesi Zoom Wajom Agent AI Mastery.', 'Participants in a grid view during the Wajom Agent AI Mastery Zoom session.'],
			width: 1600,
			height: 1000
		},
		{
			src: '/gallery/course3.jpeg',
			avif: '/gallery/course3-300.avif 300w, /gallery/course3-480.avif 480w, /gallery/course3-591.avif 591w',
			webp: '/gallery/course3-300.webp 300w, /gallery/course3-480.webp 480w, /gallery/course3-591.webp 591w',
			sizes: '(max-width: 600px) 72vw, 160px',
			title: ['Akses Kelas Mudah Dari Telefon', 'Easy Phone-First Class Access'],
			caption: ['Peserta boleh mengikuti bimbingan dan penerangan slaid terus menerusi telefon pintar secara fleksibel.', 'Follow the coaching and slides directly from a smartphone, wherever you are.'],
			alt: ['Paparan kelas Wajom pada telefon dengan pembentang dan slaid.', 'Wajom class on a phone showing the presenter and slides.'],
			width: 591,
			height: 1280
		}
	] as const;

	let selected = $state(0);
	let open = $state(false);
	let dialog: HTMLDialogElement;
	const current = $derived(items[selected]);

	function show(index: number) {
		selected = index;
		dialog.showModal();
		open = true;
	}

	function step(by: number) {
		selected = (selected + by + items.length) % items.length;
	}

	function keydown(event: KeyboardEvent) {
		if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
			event.preventDefault();
			step(event.key === 'ArrowRight' ? 1 : -1);
		}
	}

	$effect(() => {
		if (!open) return;
		const original = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = original;
		};
	});
</script>

<section class="b-sec" id="galeri-webinar" aria-labelledby="gallery-title">
	<div class="wrap">
		<header class="b-head">
			<h2 id="gallery-title" class="b-h2">{t('course.galleryTitle')}</h2>
			<p class="b-lead">{copy('Orang sebenar, sesi Zoom sebenar. Inilah rupa kelas Wajom Agent AI Mastery yang lalu.', 'Real people, real Zoom sessions. This is what past Wajom Agent AI Mastery classes looked like.')}</p>
		</header>
		<ul class="strip">
			{#each items as item, i}
				<li style="--ratio: {item.width / item.height}">
					<button type="button" onclick={() => show(i)} aria-label={`${copy('Lihat butiran foto:', 'View photo details:')} ${say(item.title)}`}>
						<picture style="display: contents">
							<source type="image/avif" srcset={item.avif} sizes={item.sizes} />
							<source type="image/webp" srcset={item.webp} sizes={item.sizes} />
							<img src={item.src} alt={say(item.alt)} width={item.width} height={item.height} loading="lazy" decoding="async" />
						</picture>
						<span>{say(item.title)}</span>
					</button>
				</li>
			{/each}
		</ul>
	</div>

	<dialog bind:this={dialog} aria-labelledby="gallery-dialog-title" aria-describedby="gallery-dialog-caption" onclose={() => (open = false)} onkeydown={keydown}>
		<div class="bar">
			<h2 id="gallery-dialog-title">{say(current.title)}</h2>
			<button type="button" class="icon" onclick={() => dialog.close()} aria-label={copy('Tutup butiran galeri', 'Close gallery details')}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
		</div>
		<picture style="display: contents">
			<source type="image/avif" srcset={current.avif} sizes="(max-width: 1080px) 100vw, 1040px" />
			<source type="image/webp" srcset={current.webp} sizes="(max-width: 1080px) 100vw, 1040px" />
			<img src={current.src} alt={say(current.alt)} width={current.width} height={current.height} loading="lazy" decoding="async" />
		</picture>
		<div class="foot">
			<button type="button" class="icon" onclick={() => step(-1)} aria-label={copy('Foto sebelumnya', 'Previous photo')}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>
			<p id="gallery-dialog-caption">{say(current.caption)} <span>{selected + 1} / {items.length}</span></p>
			<button type="button" class="icon" onclick={() => step(1)} aria-label={copy('Foto seterusnya', 'Next photo')}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
		</div>
	</dialog>
</section>

<style>
	/* Justified row: each photo's width follows its ratio, so all share one height. */
	.strip { display: flex; align-items: flex-start; gap: 20px; margin: 0; padding: 0; list-style: none; }
	.strip li { flex: var(--ratio) 1 0; min-width: 0; }
	.strip li:last-child { min-width: 150px; }
	.strip button { display: block; width: 100%; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-align: left; cursor: zoom-in; }
	.strip img { display: block; width: 100%; height: auto; border-radius: 16px; }
	.strip button:hover span { text-decoration: underline; text-underline-offset: 4px; }
	.strip span { display: block; padding-top: 12px; font-weight: 500; line-height: 1.4; }

	dialog { width: min(1040px, calc(100% - 24px)); max-height: calc(100dvh - 24px); padding: 0; border: 0; border-radius: 24px; background: var(--bg); color: var(--ink); }
	dialog::backdrop { background: rgb(10 15 13 / 0.9); }
	.bar, .foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 20px; }
	.bar h2 { margin: 0; font: 700 1.5rem/1.2 var(--serif); letter-spacing: -0.02em; }
	.foot p { flex: 1; margin: 0; font-size: 1rem; line-height: 1.5; text-align: center; }
	.foot span { display: block; color: var(--ink-2); font-variant-numeric: tabular-nums; }
	.icon { display: grid; place-items: center; width: 48px; height: 48px; flex: none; border: 0; border-radius: 50%; background: var(--mint); color: var(--brand-ink); cursor: pointer; }
	.icon:hover { background: var(--deep); color: #fff; }
	dialog img { display: block; max-width: 100%; max-height: 62dvh; width: auto; height: auto; margin-inline: auto; }

	@media (max-width: 600px) {
		.strip { flex-wrap: wrap; gap: 24px 10px; }
		.strip li:not(:last-child) { flex-basis: 100%; }
		.strip li:last-child { flex: 0 1 240px; }
	}
</style>
