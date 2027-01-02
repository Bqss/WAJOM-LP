<script lang="ts">
	import { copy, say, type Pair } from '../course/copy';
	import { ACTIVE_COURSE } from '$lib/data/course';

	const chats: { href: string; ask: Pair; page: Pair; line: Pair }[] = [
		{
			href: '/tutorials', ask: ['Macam mana nak sambungkan nombor saya?', 'How do I connect my number?'],
			page: ['Tengok tutorial', 'Follow the tutorial'],
			line: ['Langkah demi langkah, dari buka akaun sampai Agent AI.', 'Step by step, from opening an account to Agent AI.']
		},
		{
			href: '/pricing', ask: ['Saya ada tiga nombor. Pelan mana?', 'I have three numbers. Which plan?'],
			page: ['Lihat harga', 'See pricing'],
			line: ['Pilih jumlah nombor anda, dan pelan yang sesuai terus ditunjukkan.', 'Choose how many numbers you use, and the plan that fits lights up.']
		},
		{
			href: '/refund-policy', ask: ['Boleh minta refund?', 'Can I ask for a refund?'],
			page: ['Baca Refund Policy', 'Read the Refund Policy'],
			line: ['Boleh, dalam 24 jam selepas bayaran. Cara memohon ada di sini.', 'Yes, within 24 hours of payment. How to ask is explained here.']
		},
		{
			href: '/course', ask: ['Ada kelas untuk belajar setting?', 'Is there a class on setting it up?'],
			page: ['Lihat kelas', 'See the class'],
			line: [
				`Kelas RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan. Rakaman video disertakan.`,
				`RM${ACTIVE_COURSE.price} class with Hamizah Hamdan. Video recording included.`
			]
		}
	];
</script>

<section class="b-sec b-dark" id="jawapan-segera">
	<div class="wrap">
		<h2 class="b-h2">{copy('Empat soalan ini tak perlu tunggu kami.', 'These four do not need to wait for us.')}</h2>
		<ul>
			{#each chats as c (c.href)}
				<li>
					<p>{say(c.ask)}</p>
					<a href={c.href}><strong>{say(c.page)}</strong>{say(c.line)}</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	h2 { max-width: 14em; }
	ul { display: grid; gap: 16px; margin: clamp(36px, 4.5vw, 60px) 0 0; padding: 0; list-style: none; }
	li { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 12px clamp(20px, 3vw, 44px); align-items: start; }
	li p { width: fit-content; margin: 0; padding: 16px 24px; border-radius: 24px 24px 24px 0; background: #e6f4ef; color: #0a0f0d; font-weight: 600; line-height: 1.4; }
	a { justify-self: start; width: fit-content; margin-top: 24px; padding: 18px 28px 20px; border-radius: 28px 28px 0 28px; background: #0c5f48; color: #fff; line-height: 1.5; transition: background-color 0.18s ease, color 0.18s ease; }
	strong { display: block; margin-bottom: 2px; font: 700 1.3125rem/1.3 var(--serif); letter-spacing: -0.02em; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	@media (hover: hover) { a:hover { background: #4ec294; color: #0a0f0d; } }
	@media (max-width: 760px) {
		ul { gap: 34px; }
		li { grid-template-columns: minmax(0, 1fr); }
		li p { margin-right: 32px; }
		a { justify-self: end; margin: 0 0 0 32px; padding: 16px 22px 18px; }
	}
</style>
