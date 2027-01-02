<script lang="ts">
	import { copy, say, type Pair } from '../course/copy';
	import { ACTIVE_COURSE } from '$lib/data/course';
	import { COMPANY, whatsappLink } from '$lib/data/company';
	import { statusText, type Status } from './hours';

	let { status }: { status: Status | null } = $props();

	// The picked topic is a bar of the logo standing on the message panel. Nothing typed
	// here leaves the browser: the text only becomes part of the wa.me and mailto links.
	type Topic = { id: string; name: Pair; subject: Pair; text: Pair; tip: Pair };
	const topics: Topic[] = [
		{
			id: 'setup', name: ['Setting', 'Setup'], subject: ['Bantuan setting Wajom', 'Help setting up Wajom'],
			text: ['Hi Wajom, saya perlukan bantuan setting. Saya tersangkut masa nak sambungkan nombor WhatsApp.', 'Hi Wajom, I need help with my setup. I got stuck while connecting my WhatsApp number.'],
			tip: ['Tukar bahagian yang tersangkut, kemudian sebut langkah terakhir yang berjaya.', 'Change the part you are stuck on, then mention the last step that worked.']
		},
		{
			id: 'price', name: ['Harga', 'Pricing'], subject: ['Soalan tentang pelan Wajom', 'Question about Wajom plans'],
			text: ['Hi Wajom, saya nak tahu pelan mana yang sesuai. Saya guna 3 nombor WhatsApp.', 'Hi Wajom, I would like to know which plan suits me. I use 3 WhatsApp numbers.'],
			tip: ['Tukar ikut jumlah nombor WhatsApp yang anda guna.', 'Change it to the number of WhatsApp numbers you use.']
		},
		{
			id: 'payment', name: ['Bayaran', 'Payment'], subject: ['Bayaran atau refund Wajom', 'Wajom payment or refund'],
			text: ['Hi Wajom, saya ada soalan tentang bayaran atau refund untuk langganan saya. Boleh tolong semak?', 'Hi Wajom, I have a question about a payment or refund for my subscription. Could you check it for me?'],
			tip: ['Sertakan e-mel akaun dan tarikh bayaran. Jangan hantar nombor kad.', 'Add your account email and payment date. Never send your card number.']
		},
		{
			id: 'account', name: ['Akaun', 'Account'], subject: ['Bantuan akaun Wajom', 'Help with my Wajom account'],
			text: ['Hi Wajom, saya tak dapat log masuk ke akaun saya. Boleh bantu?', 'Hi Wajom, I cannot log in to my account. Can you help?'],
			tip: ['Sertakan e-mel akaun sahaja. Kata laluan jangan dikongsi.', 'Add your account email only. Never share your password.']
		},
		{
			id: 'class', name: ['Kelas', 'Class'], subject: [`Kelas Wajom RM${ACTIVE_COURSE.price}`, `Wajom class RM${ACTIVE_COURSE.price}`],
			text: [`Hi Wajom, saya berminat dengan kelas Wajom RM${ACTIVE_COURSE.price}. Bila tarikh kelas seterusnya dan macam mana nak daftar?`, `Hi Wajom, I am interested in the RM${ACTIVE_COURSE.price} Wajom class. When is the next class and how do I register?`],
			tip: ['Beritahu kami kalau anda belum ada akaun Wajom.', 'Let us know if you do not have a Wajom account yet.']
		}
	];

	let picked = $state('setup');
	// Edits are kept per topic, so looking at another topic never throws text away.
	let drafts = $state<Record<string, string | undefined>>({});
	let topic = $derived(topics.find((t) => t.id === picked) ?? topics[0]);
	let message = $derived(drafts[picked] ?? say(topic.text));
	let edited = $derived(message !== say(topic.text));
	let mail = $derived(`mailto:${COMPANY.email}?subject=${encodeURIComponent(say(topic.subject))}&body=${encodeURIComponent(message)}`);
	let line = $derived(status && statusText(status));
</script>

<section class="hero under-nav">
	<div class="wrap">
		<div class="words">
			<h1 class="b-h1">{copy('Ada soalan? Mesejnya dah siap.', 'Got a question? The message is ready.')}</h1>
			<p class="b-lead">{copy('Pilih topik dan ubah ayatnya ikut situasi anda. WhatsApp akan dibuka dengan mesej itu, dan anda sendiri yang tekan hantar.', 'Pick a topic and change the words to fit your situation. WhatsApp opens with that message, and you press send yourself.')}</p>
			<p class="mail">{copy('Lebih selesa dengan e-mel? Mesej yang sama boleh dihantar ke', 'Prefer email? The same message can go to')} <a href={mail}>{COMPANY.email}</a></p>
		</div>

		<div class="composer">
			<fieldset>
				<legend class="sr">{copy('Topik mesej', 'Message topic')}</legend>
				{#each topics as t, i (t.id)}
					<label class="bar" style="--i:{i}">
						<input class="sr" type="radio" name="topic" value={t.id} bind:group={picked} />
						<svg viewBox="0 0 48 48" aria-hidden="true">
							{#if t.id === 'setup'}
								<rect x="2" y="11" width="44" height="26" rx="13" fill="currentColor" /><path class="knob" d="M7 33V24a9 9 0 1 1 9 9z" fill="var(--hole)" />
							{:else if t.id === 'price'}
								<g fill="currentColor"><path class="up a" d="M3 44l4-15q2-7 9-7h3l-5 22z" /><path class="up b" d="M17 44l6-23q2-7 9-7h3l-7 30z" /><path class="up c" d="M31 44l8-31q2-7 9-7h3l-9 38z" /></g>
							{:else if t.id === 'payment'}
								<path d="M3 19a10 10 0 0 1 10-10h32v30H3z" fill="currentColor" /><path class="stripe" d="M3 18h42v6H3z" fill="var(--hole)" /><path d="M9 30h12v4H9z" fill="var(--hole)" />
							{:else if t.id === 'account'}
								<circle class="nod" cx="24" cy="14" r="10" fill="currentColor" /><path d="M5 45v-3a15 15 0 0 1 15-15h23v18z" fill="currentColor" />
							{:else}
								<path d="M4 43V23A20 20 0 1 1 24 43z" fill="currentColor" /><path class="play" d="M19 14v18l15-9z" fill="var(--hole)" />
							{/if}
						</svg>
						<span>{say(t.name)}</span>
					</label>
				{/each}
			</fieldset>

			<div class="panel">
				<label class="to" for="contact-message">{copy('Mesej kepada Wajom,', 'Message to Wajom,')} {COMPANY.phoneDisplay}</label>
				{#key picked}
					<textarea id="contact-message" rows="4" maxlength="1000" aria-describedby="contact-tip" value={message} oninput={(e) => (drafts[picked] = e.currentTarget.value)}></textarea>
				{/key}
				<div class="under">
					<p id="contact-tip">{say(topic.tip)}</p>
					{#if edited}<button class="reset" type="button" onclick={() => (drafts[picked] = undefined)}>{copy('Guna ayat asal', 'Use the original')}</button>{/if}
				</div>
				<div class="send">
					<a class="b-btn white" href={whatsappLink(message)} target="_blank" rel="noopener">{copy('Buka dalam WhatsApp', 'Open in WhatsApp')}</a>
					<p>{#if line}<strong>{line.now}.</strong> {line.next}.{:else}{copy(COMPANY.hoursMs, COMPANY.hoursEn)}{/if}</p>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.hero { padding: 0; background: #4ec294; color: #0a0f0d; }
	.hero :focus-visible { outline-color: #0a0f0d; }
	.wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(32px, 6vw, 96px); align-items: end; min-height: min(760px, calc(100svh - var(--nav-h))); }
	.words { align-self: center; padding: 48px 0 64px; }
	h1 { max-width: 9em; color: inherit; }
	.words .b-lead { max-width: 27em; color: inherit; }
	.mail { margin: 28px 0 0; max-width: 24em; line-height: 1.5; }
	.mail a { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; white-space: nowrap; }
	.mail a:hover { text-decoration-thickness: 3px; }
	.sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }

	.composer { min-width: 0; padding-top: 24px; }
	fieldset { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; align-items: end; min-width: 0; height: 190px; margin: 0; padding: 0 44px 0 0; border: 0; }
	.bar { --hole: #e6f4ef; position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 10px; height: calc(112px + var(--i) * 9px); padding: 0 0 16px 20px; color: #0c5f48; font-weight: 600; line-height: 1.2; cursor: pointer; transition: height 0.45s var(--ease-out), color 0.15s ease; }
	.bar::before { content: ""; position: absolute; inset: 0; border-radius: 44px 0 0 0; background: #e6f4ef; transform: skewX(-14.3deg); transform-origin: 0 100%; transition: background-color 0.15s ease; }
	.bar > svg, .bar > span { position: relative; }
	.bar > svg { width: 50px; height: 50px; margin-left: 14px; overflow: visible; }
	.bar > span { margin-left: 4px; }
	.bar:has(:checked) { --hole: #0c5f48; height: 184px; color: #fff; }
	.bar:has(:checked)::before { background: #0c5f48; }
	.bar:has(:focus-visible)::before { outline: 3px solid #0a0f0d; outline-offset: 3px; }
	@media (hover: hover) { .bar:not(:has(:checked)):hover { --hole: #fff; height: calc(122px + var(--i) * 9px); } .bar:not(:has(:checked)):hover::before { background: #fff; } }

	/* Each picture makes one small move when its topic is picked. */
	:checked + svg .knob { translate: 16px 0; }
	.knob, .up, .stripe, .nod, .play { transition: translate 0.5s var(--ease-out) 0.1s, scale 0.5s var(--ease-out) 0.1s; }
	.up { transform-box: fill-box; transform-origin: 0 100%; }
	:checked + svg .up { animation: grow 0.55s var(--ease-out) both; }
	:checked + svg .b { animation-delay: 0.09s; }
	:checked + svg .c { animation-delay: 0.18s; }
	@keyframes grow { from { transform: scaleY(0.2); } }
	:checked + svg .stripe { animation: swipe 0.6s var(--ease-out) both; transform-box: fill-box; }
	@keyframes swipe { from { transform: scaleX(0); } }
	:checked + svg .nod { animation: nod 0.5s var(--ease-out) both; }
	@keyframes nod { from { transform: translateY(7px); } }
	:checked + svg .play { animation: push 0.5s var(--ease-out) both; }
	@keyframes push { from { transform: translateX(-8px); } }

	.panel { position: relative; padding: clamp(22px, 2.6vw, 36px) clamp(22px, 2.6vw, 36px) clamp(32px, 4vw, 56px); background: #0c5f48; color: #fff; }
	.panel :focus-visible { outline-color: #4ec294; }
	.to { display: block; margin-bottom: 12px; font-weight: 600; }
	textarea { display: block; width: 100%; min-height: 8.1em; max-height: 320px; margin: 0; padding: 20px 24px; border: 0; border-radius: 28px 28px 28px 0; background: #fff; color: #0a0f0d; font: 500 1.1875rem/1.45 var(--sans); resize: none; field-sizing: content; animation: arrive 0.35s var(--ease-out); transform-origin: 0 100%; }
	@keyframes arrive { from { transform: scale(0.97) translateY(8px); } }
	.under { display: flex; justify-content: space-between; align-items: flex-start; gap: 4px 24px; min-height: 48px; margin-top: 12px; }
	.under p { margin: 0; max-width: 30em; font-size: 1rem; line-height: 1.45; }
	.reset { flex: none; min-height: 44px; margin: -10px 0; padding: 0; border: 0; background: none; color: #fff; font: 600 1rem var(--sans); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; cursor: pointer; }
	.send { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; margin-top: 20px; }
	.send p { flex: 1 1 200px; margin: 0; font-size: 1rem; line-height: 1.4; }
	.send strong { display: block; font-weight: 600; }

	@media (max-width: 980px) {
		.wrap { grid-template-columns: minmax(0, 1fr); gap: 0; min-height: 0; }
		.words { padding: 48px 0 20px; }
		h1 { max-width: none; }
	}
	@media (max-width: 620px) {
		.words { padding-top: 32px; }
		.mail { margin-top: 18px; }
		.composer { margin-inline: calc(var(--gut) * -1); }
		fieldset { gap: 5px; height: 148px; padding: 0 30px 0 0; }
		.bar { height: calc(88px + var(--i) * 6px); gap: 8px; padding: 0 0 13px 9px; font-size: 0.875rem; }
		.bar::before { border-radius: 28px 0 0 0; }
		.bar:has(:checked) { height: 138px; }
		.bar > svg { width: 30px; height: 30px; margin-left: 13px; }
		.bar > span { margin-left: 2px; }
		.panel { padding: 22px var(--gut) 32px; }
		textarea { padding: 18px 20px; font-size: 1.0625rem; }
		.under { flex-direction: column; min-height: 76px; }
		.reset { margin: 0; }
		.send .b-btn { width: 100%; }
		.send { margin-top: 12px; }
	}
	@media (prefers-reduced-motion: reduce) { .hero * { animation: none !important; transition: none !important; } .bar::before { transition: none; } }
</style>
