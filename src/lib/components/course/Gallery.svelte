<script lang="ts">
	import { t } from '$lib/i18n.svelte';
	import { copy, say } from './copy';

	const items = [
		{
			src: '/gallery/course1.jpeg',
			title: ['Sesi Zoom Bersama Peserta', 'Live Participant Zoom Session'],
			caption: ['Tangkapan skrin sesi bimbingan live interaktif bersama para usahawan & leader yang menyertai kelas Wajom.', 'A live interactive coaching session with entrepreneurs and leaders attending the Wajom class.'],
			alt: ['Paparan grid peserta semasa sesi Zoom Wajom Agent AI Mastery.', 'Participant grid during the Wajom Agent AI Mastery Zoom session.'],
			width: 1600,
			height: 1000
		},
		{
			src: '/gallery/course2.jpeg',
			title: ['Suasana Di Dalam Kelas Wajom', 'Inside the Wajom Class'],
			caption: ['Bimbingan praktikal langkah demi langkah dalam menyediakan AI closing gaya manusia dan automasi WhatsApp.', 'Step-by-step practical coaching for human-style AI closing and WhatsApp automation.'],
			alt: ['Peserta dalam paparan grid pada sesi Zoom Wajom Agent AI Mastery.', 'Participants in a grid view during the Wajom Agent AI Mastery Zoom session.'],
			width: 1600,
			height: 1000
		},
		{
			src: '/gallery/course3.jpeg',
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

<section class="cs-band" id="galeri-webinar" aria-labelledby="gallery-title">
	<div class="wrap">
		<header class="cs-head">
			<h2 id="gallery-title" class="cs-h2">{t('course.galleryTitle')}</h2>
			<p>{copy('Orang sebenar, sesi Zoom sebenar. Inilah rupa kelas Wajom Agent AI Mastery yang lalu.', 'Real people, real Zoom sessions. This is what past Wajom Agent AI Mastery classes looked like.')}</p>
		</header>
		<ul class="strip">
			{#each items as item, i}
				<li style="--ratio: {item.width / item.height}">
					<button type="button" onclick={() => show(i)} aria-label={`${copy('Lihat butiran foto:', 'View photo details:')} ${say(item.title)}`}>
						<img src={item.src} alt={say(item.alt)} width={item.width} height={item.height} loading="lazy" decoding="async" />
						<span>{say(item.title)}</span>
					</button>
				</li>
			{/each}
		</ul>
	</div>

	<dialog bind:this={dialog} aria-labelledby="gallery-dialog-title" aria-describedby="gallery-dialog-caption" onclose={() => (open = false)} onkeydown={keydown}>
		<div class="bar">
			<h2 id="gallery-dialog-title">{say(current.title)}</h2>
			<button type="button" class="icon" onclick={() => dialog.close()} aria-label={copy('Tutup butiran galeri', 'Close gallery details')}>✕</button>
		</div>
		<img src={current.src} alt={say(current.alt)} />
		<div class="foot">
			<button type="button" class="icon" onclick={() => step(-1)} aria-label={copy('Foto sebelumnya', 'Previous photo')}>←</button>
			<p id="gallery-dialog-caption">{say(current.caption)} <span>{selected + 1} / {items.length}</span></p>
			<button type="button" class="icon" onclick={() => step(1)} aria-label={copy('Foto seterusnya', 'Next photo')}>→</button>
		</div>
	</dialog>
</section>

<style>
	/* Justified row: each photo's width follows its ratio, so all share one height. */
	.strip { display: flex; align-items: flex-start; gap: 16px; margin: 0; padding: 0; list-style: none; }
	.strip li { flex: var(--ratio) 1 0; min-width: 0; }
	.strip li:last-child { min-width: 150px; }
	.strip button { display: block; width: 100%; padding: 0; border: 0; background: none; color: var(--ink-2); font: inherit; text-align: left; cursor: zoom-in; }
	.strip img { display: block; width: 100%; height: auto; border: 1px solid var(--rule-2); border-radius: 14px; transition: border-color 0.2s; }
	.strip button:hover img { border-color: var(--cs-accent); }
	.strip span { display: block; padding-top: 10px; font-size: 0.82rem; line-height: 1.4; }

	dialog { width: min(960px, calc(100% - 24px)); max-height: calc(100dvh - 24px); padding: 0; border: 1px solid var(--rule-2); border-radius: 18px; background: var(--bg-2); color: var(--ink); }
	dialog::backdrop { background: rgba(4, 12, 8, 0.9); }
	.bar, .foot { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 12px 14px; }
	.bar h2 { margin: 0; font-family: var(--serif); font-size: 1.1rem; line-height: 1.3; }
	.foot p { flex: 1; margin: 0; color: var(--ink-2); font-size: 0.82rem; line-height: 1.55; text-align: center; }
	.foot span { display: block; color: var(--ink-3); }
	.icon { display: grid; place-items: center; width: 44px; height: 44px; flex: none; border: 1px solid var(--rule-2); border-radius: 50%; background: var(--bg-3); color: var(--ink); font-size: 1.1rem; cursor: pointer; }
	dialog > img { display: block; max-width: 100%; max-height: 62dvh; width: auto; height: auto; margin-inline: auto; }

	@media (max-width: 600px) {
		.strip { flex-wrap: wrap; justify-content: center; gap: 14px 10px; }
		.strip li:not(:last-child) { flex-basis: 100%; }
		.strip li:last-child { flex: 0 1 240px; }
	}
	@media (prefers-reduced-motion: reduce) {
		.strip img { transition: none; }
	}
</style>
