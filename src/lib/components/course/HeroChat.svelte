<script lang="ts">
	import { copy } from './copy';
</script>

{#snippet ticks()}
	<svg class="ticks" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1 8 5 5L17 2m-6 10 2 2L24 3" /></svg>
{/snippet}

<figure class="phone" aria-label={copy('Ilustrasi group WhatsApp pelanggan yang menerima mesej automatik setiap hari', 'Illustration of a customer WhatsApp group receiving automatic daily messages')}>
	<div class="head">
		<span class="avatar" aria-hidden="true">{copy('KB', 'BC')}</span>
		<div class="peer">
			<strong>{copy('Kelas Baking Mac 2027', 'Baking Class March 2027')}</strong>
			<span>{copy('42 ahli', '42 members')}</span>
		</div>
		<span class="tag">{copy('Ilustrasi', 'Illustration')}</span>
	</div>
	<div class="thread">
		<span class="day">{copy('Hari ini', 'Today')}</span>
		<div class="msg out" style="--d: .3s">
			<span class="meta">{copy('Mesej automatik · setiap hari', 'Automatic message · daily')}</span>
			<p>{copy('Selamat pagi semua. Hari ini 9:00 pagi, kelas praktikal di studio kami. Mohon hadir 15 minit awal.', 'Good morning, everyone. Today at 9:00 am, the hands-on class at our studio. Please arrive 15 minutes early.')}</p>
			<span class="time">07:30 {@render ticks()}</span>
		</div>
		<div class="msg out" style="--d: 1.2s">
			<span class="meta">{copy('Mesej automatik · setiap hari', 'Automatic message · daily')}</span>
			<p>{copy('Senarai semak: apron, bekas kedap udara dan buku nota.', 'Checklist: an apron, an airtight container and a notebook.')}</p>
			<span class="time">07:31 {@render ticks()}</span>
		</div>
		<div class="slot">
			<div class="msg in" style="--d: 3.4s">
				<span class="meta">Puan Salmah</span>
				<p>{copy('Terima kasih, cikgu. Barang saya dah lengkap.', 'Thank you, cikgu. I have everything ready.')}</p>
				<span class="time">07:52</span>
			</div>
			<div class="msg in typing" aria-hidden="true"><i></i><i></i><i></i></div>
		</div>
	</div>
	<figcaption>{copy('Dihantar ikut jadual. Anda tak perlu sentuh telefon.', 'Sent on schedule. You do not have to touch your phone.')}</figcaption>
</figure>

<style>
	.phone {
		margin: 0;
		overflow: hidden;
		border: 1px solid var(--rule-2);
		border-radius: 26px;
		background: var(--bg-2);
		font-size: 0.86rem;
		line-height: 1.45;
		box-shadow: 0 40px 80px -48px rgba(0, 0, 0, 0.65);
	}
	.head { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid var(--rule-2); }
	.avatar { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border-radius: 50%; background: var(--cs-chat-out); color: var(--cs-accent); font-weight: 700; }
	.peer { display: grid; min-width: 0; }
	.peer strong { font-size: 0.88rem; }
	.peer span { color: var(--ink-3); font-size: 0.74rem; }
	.tag { margin-left: auto; color: var(--cs-gold-text); font-family: var(--mono); font-size: 0.68rem; }
	.thread { display: grid; gap: 9px; padding: 14px 14px 16px; }
	.day { justify-self: center; color: var(--ink-3); font-size: 0.7rem; }
	.msg { width: fit-content; max-width: 90%; padding: 9px 12px 6px; border-radius: 12px; }
	.msg p { margin: 0; }
	.out { justify-self: end; border-top-right-radius: 3px; background: var(--cs-chat-out); color: var(--cs-chat-ink); }
	.in { justify-self: start; border-top-left-radius: 3px; background: var(--bg-3); }
	.meta { display: block; margin-bottom: 2px; color: var(--cs-accent); font-size: 0.68rem; font-weight: 700; }
	.time { display: flex; justify-content: flex-end; align-items: center; gap: 4px; margin-top: 3px; color: var(--ink-3); font-size: 0.66rem; font-variant-numeric: tabular-nums; }
	.out .time { color: var(--cs-chat-muted); }
	.ticks { width: 17px; height: 12px; color: var(--cs-chat-read); }
	.slot { display: grid; }
	.slot > div { grid-area: 1 / 1; }
	.typing { display: flex; gap: 4px; align-self: start; padding: 12px 14px; opacity: 0; }
	.typing i { width: 6px; height: 6px; border-radius: 50%; background: var(--ink-3); }
	figcaption { padding: 12px 16px; border-top: 1px solid var(--rule-2); color: var(--cs-accent); font-size: 0.76rem; font-weight: 700; text-align: center; }

	/* One-shot arrival: the finished conversation is the resting state. */
	@media (prefers-reduced-motion: no-preference) {
		.msg:not(.typing) { animation: arrive 0.55s var(--ease-out) var(--d) backwards; }
		.typing { animation: typing 1.3s linear 2.1s; }
		.typing i { animation: dot 0.9s ease-in-out infinite; }
		.typing i:nth-child(2) { animation-delay: 0.15s; }
		.typing i:nth-child(3) { animation-delay: 0.3s; }
	}
	@keyframes arrive { from { opacity: 0; translate: 0 14px; scale: 0.94; } }
	@keyframes typing { 0%, 100% { opacity: 0; } 12%, 90% { opacity: 1; } }
	@keyframes dot { 30% { translate: 0 -3px; } }
</style>
