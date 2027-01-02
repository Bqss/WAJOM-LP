<script lang="ts">
	import { copy } from '$lib/components/course/copy';

	// One piece of the cake shop's WhatsApp chat, or the tool behind it, per Agent AI guide.
	// The green part is what the guide sets up. Everything scales with the width it is given.
	// `thread`: shown inside the whole chat, so the messages around it can stay out.
	let { n, lit = true, thread = false }: { n: number; lit?: boolean; thread?: boolean } = $props();
	const price = $derived(copy('Kek coklat 1 kg', 'Chocolate, 1 kg'));
	const ask = $derived(copy('Berapa kek coklat 1 kg?', 'How much is 1 kg of cake?'));
	const human = $derived(copy('Boleh cakap dengan orang?', 'Can I talk to a person?'));
	const booking = $derived(copy('Sabtu ni, nama Farah.', 'This Saturday, for Farah.'));
</script>

{#snippet them(text: string)}<p class="b">{text}</p>{/snippet}
{#snippet us(text: string, key = false)}<p class="b us" class:key>{text}</p>{/snippet}
{#snippet wait(text: string)}<p class="wait">{text}</p>{/snippet}
{#snippet bar()}
	<div class="bar">
		<span class="shop"><b>{copy('Kedai Kek Anda', 'Your Cake Shop')}</b>{copy('Agent AI aktif', 'Agent AI is on')}</span>
		<span class="track"><i></i></span>
	</div>
{/snippet}

<div class="piece" class:lit aria-hidden="true">
	<div class="in">
		{#if n === 16}
			{@render bar()}
			{#if !thread}{@render them(copy('Kedai buka lagi?', 'Are you still open?'))}{@render us(copy('Ya, buka sampai 7 malam.', 'Yes, until 7 pm.'))}{/if}
		{:else if n === 14}
			{@render bar()}
			{@render them(copy('Kek coklat ada lagi?', 'Any chocolate cake left?'))}
			{@render us(copy('Ada! Nak saya simpankan satu?', 'Yes! Shall I keep one for you?'), true)}
		{:else if n === 15}
			<div class="bar"><span class="shop"><b>{copy('Baki token', 'Token balance')}</b>{copy('Dah nak habis', 'Running low')}</span></div>
			<p class="b us key pay">{copy('Token ditambah', 'Tokens added')}</p>
			{@render us(copy('Terima kasih, saya sambung balas.', 'Thanks, back to replying.'))}
		{:else if n === 17}
			<div class="card">
				<p class="cap"><b>Playground</b><span>{copy('Hanya anda yang nampak', 'Only you can see this')}</span></p>
				<div class="room">{@render them(ask)}{@render us(copy('RM85. Nak untuk bila?', 'RM85. When do you need it?'), true)}</div>
				<p class="field">{copy('Tulis sebagai pelanggan', 'Write as a customer')}</p>
			</div>
		{:else if n === 20}
			{@render them(ask)}
			<div class="b us quote"><p class="key"><b>{copy('Senarai harga anda', 'Your price list')}</b><span>{price}</span><span>RM85</span></p><span>{copy('RM85 kak. Nak untuk bila?', 'It’s RM85. For which day?')}</span></div>
		{:else if n === 21}
			<div class="card">
				<p class="row"><span>{copy('Nama', 'Name')}</span><b>Suri</b></p>
				<p class="row"><span>{copy('Bahasa', 'Language')}</span><b>{copy('Melayu', 'English')}</b></p>
				<p class="row key"><span>{copy('Nada', 'Tone')}</span><b>{copy('Mesra', 'Friendly')}</b></p>
			</div>
			{@render us(copy('Hai kak! Nak kek apa?', 'Hi there! Which cake?'))}
		{:else if n === 28}
			{@render them(booking)}
			<div class="card table">
				<p class="cap"><b>{copy('Tempahan', 'Orders')}</b><span>Google Sheets</span></p>
				<p class="row"><span>Kumar</span><span>{copy('Vanila', 'Vanilla')}</span><span>{copy('Jumaat', 'Friday')}</span></p>
				<p class="row key"><span>Farah</span><span>{copy('Coklat', 'Chocolate')}</span><span>{copy('Sabtu', 'Saturday')}</span></p>
			</div>
			{@render us(copy('Siap, dah saya catat.', 'Done, I’ve noted it down.'))}
		{:else if n === 27}
			{@render them(ask)}
			<div class="card">
				<p class="cap"><b>{copy('Laman web anda', 'Your website')}</b><span>{copy('Halaman harga', 'Price page')}</span></p>
				<p class="row"><span>{copy('Kek vanila 1 kg', 'Vanilla, 1 kg')}</span><b>RM70</b></p>
				<p class="row key"><span>{price}</span><b>RM85</b></p>
			</div>
			{@render us(copy('RM85 kak. Nak untuk bila?', 'It’s RM85. For which day?'))}
		{:else if n === 26}
			{@render them(copy('Order 1042 dah sampai mana?', 'Where is order 1042?'))}
			<div class="card">
				<p class="cap"><b>{copy('Sistem anda', 'Your system')}</b><span>Order 1042</span></p>
				<p class="row key"><span>Status</span><b>{copy('Dalam perjalanan', 'On the way')}</b></p>
			</div>
			{@render us(copy('Dalam perjalanan. Sampai esok.', 'It’s on the way. Arriving tomorrow.'))}
		{:else if n === 25}
			{#if !thread}{@render us(copy('Nak saya tempahkan?', 'Shall I book it for you?'))}{/if}
			{@render wait(copy('2 jam tiada balasan', 'No reply for 2 hours'))}
			{@render us(copy('Masih nak kek Sabtu ni?', 'Still want the cake?'), true)}
		{:else if n === 24}
			{@render us(copy('Nak saya tempahkan?', 'Shall I book it for you?'))}
			{@render wait(copy('24 jam tiada balasan', 'No reply for 24 hours'))}
			<div class="card">
				<p class="cap"><b>{copy('List susulan', 'Follow-up list')}</b></p>
				<p class="row"><span>Kumar</span></p>
				<p class="row key"><span>Farah</span><b>{copy('Baru masuk', 'Just added')}</b></p>
			</div>
		{:else if n === 22}
			{@render them(human)}
			<p class="join key">{copy('Aina dari kedai masuk ke chat', 'Aina from the shop joins the chat')}</p>
			{#if !thread}{@render us(copy('Hai Farah, saya Aina.', 'Hi Farah, Aina here.'))}{/if}
		{:else if n === 23}
			{@render them(copy('Dah bayar ya!', 'I’ve paid!'))}
			<div class="card">
				<p class="cap"><b>{copy('List pelanggan', 'Customer list')}</b></p>
				<p class="row"><span>Mei Ling</span></p>
				<p class="row"><span>Kumar</span></p>
				<p class="row key"><span>Farah</span><b>{copy('Baru masuk', 'Just added')}</b></p>
			</div>
		{:else if n === 18}
			<div class="card log">
				<p class="cap"><b>Trace</b><span>{copy('Rekod semua balasan', 'A record of every reply')}</span></p>
				<p class="row"><span>{ask}</span><b>{copy('Dibalas', 'Answered')}</b></p>
				<p class="row"><span>{booking}</span><b>{copy('Dibalas', 'Answered')}</b></p>
				<p class="row key"><span>{human}</span><b>{copy('Diserah', 'Handed over')}</b></p>
			</div>
		{:else if n === 19}
			{@render them(copy('Macam biasa ya.', 'The usual, please.'))}
			<div class="card">
				<p class="cap"><b>{copy('Memori tentang Farah', 'What it knows about Farah')}</b></p>
				<p class="row"><span>{copy('Suka kek coklat', 'Likes chocolate cake')}</span></p>
				<p class="row key"><span class="gone">{copy('Ambil hari Jumaat', 'Collects on Fridays')}</span><b>{copy('Dipadam', 'Deleted')}</b></p>
				<p class="row"><span>{copy('Ambil hari Sabtu', 'Collects on Saturdays')}</span></p>
			</div>
		{/if}
	</div>
</div>

<style>
	.piece { container-type: inline-size; width: 100%; color: #0a0f0d; }
	.in { display: flex; flex-direction: column; gap: 0.7em; font: 500 clamp(1rem, 4.6cqi, 1.4375rem)/1.35 var(--sans); }
	p { margin: 0; font-size: inherit; line-height: inherit; text-wrap: pretty; }
	b { font-weight: 700; }
	.key { background: #4ec294; color: #0a0f0d; }

	.b { align-self: flex-start; max-width: 84%; padding: 0.68em 1.05em 0.74em; border-radius: 1.35em 1.35em 1.35em 0; background: #fff; }
	.us { align-self: flex-end; border-radius: 1.35em 1.35em 0 1.35em; background: #0c5f48; color: #fff; }
	.us.key { background: #4ec294; color: #0a0f0d; }
	.us.pay { background: #d4af37; font-weight: 700; }
	.quote { padding: 0.45em 0.45em 0.74em; }
	.quote > span { display: block; padding: 0 0.6em; }
	.quote .key { display: grid; grid-template-columns: 1fr auto; gap: 0.1em 1.4em; margin-bottom: 0.6em; padding: 0.7em 1em 0.75em; border-radius: 1em 1em 1em 0; }
	.quote .key b { grid-column: 1 / -1; }

	/* Time passing: the logo's leaning bars either side of the words. */
	.wait { display: flex; align-items: center; justify-content: center; gap: 0.8em; padding: 0.25em 0; font-weight: 600; }
	.wait::before, .wait::after { content: ''; width: 0.45em; height: 1.05em; border-radius: 0.3em 0 0 0; background: #0c5f48; transform: skewX(-14.3deg); }
	.join { align-self: stretch; padding: 0.68em 1em 0.74em; border-radius: 1.35em 1.35em 1.35em 0; font-weight: 700; text-align: center; }

	.card { overflow: hidden; border-radius: 1.35em 1.35em 1.35em 0; background: #fff; }
	.cap { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 1.2em; padding: 0.75em 1.1em 0.65em; background: #0c5f48; color: #fff; }
	.row { display: flex; align-items: baseline; justify-content: space-between; gap: 1.2em; padding: 0.62em 1.1em 0.66em; }
	.row + .row { border-top: 1px solid #c9e0d7; }
	.row b { flex: none; }
	.table .row { display: grid; grid-template-columns: 1fr 1.2fr 1fr; gap: 0.6em; }
	.table .key { font-weight: 700; }
	.gone { text-decoration: line-through; text-decoration-thickness: 2px; }
	.room { display: flex; flex-direction: column; gap: 0.6em; padding: 1em; background: #e6f4ef; }
	.field { margin: 0.7em; padding: 0.55em 1.1em 0.6em; border-radius: 2em; box-shadow: inset 0 0 0 2px #0c5f48; }

	.bar { display: flex; align-items: center; justify-content: space-between; gap: 1em; padding: 1em 1.2em; border-radius: 1.35em 1.35em 1.35em 0; background: #0c5f48; color: #fff; }
	.shop b { display: block; font: 700 1.3em/1.15 var(--serif); letter-spacing: -0.025em; }
	.track { flex: none; width: 5em; height: 2.7em; padding: 0.3em; border-radius: 2em; background: #4ec294; }
	.track i { display: block; width: 2.1em; height: 2.1em; margin-left: auto; border-radius: 50% 50% 50% 0; background: #fff; }

	.lit :is(.us.key, .join, .quote .key) { transform-origin: 100% 100%; animation: pop 0.5s cubic-bezier(0.3, 1.5, 0.5, 1) backwards; }
	.lit .row.key { animation: land 0.5s var(--ease-out) backwards; }
	.lit .track { animation: on 0.5s ease backwards; }
	.lit .track i { animation: slide 0.5s var(--ease-out) backwards; }
	@keyframes pop { from { scale: 0.86; } }
	@keyframes land { from { translate: 0 -0.9em; } }
	@keyframes on { from { background-color: #0a0f0d; } }
	@keyframes slide { from { translate: -2.3em 0; } }
	@media (prefers-reduced-motion: reduce) { .piece * { animation: none !important; } }
</style>
