import type { APIRoute } from 'astro';
import { COMPANY, whatsappLink } from '$lib/data/company';
import { ACTIVE_COURSE } from '$lib/data/course';
import { FEATURES } from '$lib/data/features';
import { tutorials } from '$lib/data/tutorials';
import { COURSE_FAQS, HOME_FAQS, LEGAL_SEO, PRICING_PLANS, getTutorialSeo } from '$lib/seo';

const FEATURE_GROUPS: Array<[string, keyof typeof FEATURES]> = [
	['Kumpul prospek', 'collect'],
	['Jawab prospek', 'answer'],
	['Follow-up dan kempen', 'follow'],
	['Pasukan', 'team'],
	['Kawalan dan keselamatan', 'guard']
];

function markdownToText(markdown: string): string {
	return markdown
		.replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*\n?/g, ''))
		.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '$1')
		.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
		.replace(/^#{1,6}\s+/gm, '')
		.replace(/^\s*[-*+]\s+/gm, '- ')
		.replace(/^\s*\d+\.\s+/gm, '')
		.replace(/[*_`>#]/g, '')
		.replace(/<[^>]+>/g, '')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

function faqText(faqs: ReadonlyArray<{ q: string; a: string }>): string {
	return faqs.map((faq) => `S: ${faq.q}\nJ: ${faq.a}`).join('\n\n');
}

const plans = PRICING_PLANS.map((plan) =>
	'monthly' in plan
		? `- ${plan.name}: RM${plan.monthly} sebulan atau RM${plan.yearly} setahun.`
		: `- ${plan.name}: ${plan.description}`
).join('\n');

const features = FEATURE_GROUPS.map(([group, key]) => {
	const lines = FEATURES[key].map((feature) => `- ${feature.title}: ${feature.text[0]}`);
	return `### ${group}\n\n${lines.join('\n')}`;
}).join('\n\n');

const tutorialsText = tutorials
	.map((tutorial, index) => {
		const content = markdownToText(tutorial.markdown ?? '');
		const seo = getTutorialSeo(tutorial.slug, tutorial);
		return [
			`## ${index + 1}. ${seo.title}`,
			`URL: https://wajom.co/tutorials/${tutorial.slug}`,
			`Kategori: ${tutorial.category} | Tempoh: ${tutorial.duration} | Tarikh: ${tutorial.date} | Penulis: ${tutorial.author}`,
			'',
			seo.description,
			'',
			content
		].join('\n');
	})
	.join('\n\n---\n\n');

const legalText = [
	`- Polisi Privasi: https://wajom.co/privacy-policy (dikemas kini ${LEGAL_SEO.privacy.dateModified ?? ''})`,
	`- Terma Perkhidmatan: https://wajom.co/term-of-service (dikemas kini ${LEGAL_SEO.terms.dateModified ?? ''})`,
	`- Refund Policy: https://wajom.co/refund-policy (updated ${LEGAL_SEO.refund.dateModified ?? ''})`,
	`- Polisi Penghantaran: https://wajom.co/shipping-policy (dikemas kini ${LEGAL_SEO.shipping.dateModified ?? ''})`,
	`- Butiran Perkhidmatan: https://wajom.co/detail-of-service`
].join('\n');

const courseSummary = ACTIVE_COURSE.registrationOpen
	? `Kelas Wajom RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan melalui Zoom pada ${ACTIVE_COURSE.sessionInfoMs}. Rakaman video disertakan untuk peserta.`
	: `Kelas Wajom RM${ACTIVE_COURSE.price} bersama Hamizah Hamdan melalui Zoom. Rakaman video disertakan untuk peserta. Pendaftaran ditutup buat masa ini. Tarikh kelas seterusnya belum diumumkan; tanya di WhatsApp.`;

const body = `# Wajom - kandungan penuh

${COMPANY.brand} ialah platform automasi WhatsApp untuk pemilik perniagaan dan pemimpin pasukan di Malaysia. Ia dikendalikan oleh ${COMPANY.name}, SSM ${COMPANY.registrationNo}, ${COMPANY.addressLines.join(', ')}. Pengasas: Hamizah Hamdan. Laman web: ${COMPANY.website}. Telefon dan WhatsApp: ${COMPANY.phoneDisplay} (${whatsappLink()}). E-mel: ${COMPANY.email}. Waktu operasi: ${COMPANY.hoursMs}. Bahasa: Bahasa Malaysia (utama) dan Bahasa Inggeris. Instagram: https://www.instagram.com/wajomco/ Facebook: https://www.facebook.com/wajomco

URL kanonik utama:
- Utama: https://wajom.co/
- Ciri-ciri: https://wajom.co/features
- Harga: https://wajom.co/pricing
- Kelas Wajom: https://wajom.co/course
- Tentang kami: https://wajom.co/about
- Hubungi kami: https://wajom.co/contact
- Tutorial: https://wajom.co/tutorials
- Butiran perkhidmatan: https://wajom.co/detail-of-service
- Polisi:\n${legalText}

# Halaman utama

## Utama (https://wajom.co/)

Wajom automasikan WhatsApp untuk pemimpin pasukan. Setiap prospek disapa ikut jadual, 24 jam sehari.

Yang baru dalam Wajom:
- MCP: MCP menyambungkan Claude, ChatGPT dan aplikasi AI lain yang menyokong MCP terus ke akaun Wajom anda. Hantar voice note, dan kempen siap sebagai draf. Tiada copy-paste; anda semak sebelum ia aktif.
- Agent AI: Ia ingat pelanggan, semak data anda, dan tahu bila perlu panggil manusia. Sambung Google Sheets dan API; setiap jawapan boleh disemak di Trace.
- Smart Campaign: Susun langkah dan waktunya sekali. Prospek baru yang masuk senarai terus didaftarkan. Hantar ikut jeda, jam atau tarikh; nampak mesej mana sampai dan dibaca.
- Auto follow-up: Agent AI menulis mesej susulan ikut perbualan terakhir. Berhenti sendiri bila prospek balas; hantar pada waktu yang sopan sahaja.

Belajar setting Wajom dengan Hamizah Hamdan melalui kelas Wajom RM${ACTIVE_COURSE.price}.

Soalan lazim:

${faqText(HOME_FAQS)}

## Tentang kami (https://wajom.co/about)

Kami bekerja dari deretan kedai di Kota Tinggi, Johor.
Hamizah Hamdan ialah pengasas Wajom. Sebelum Wajom, Hamizah seorang jurutera. Kini Hamizah mengajar orang lain menyusun WhatsApp mereka.
Halaman ini juga menerangkan kenapa kami membina Wajom, cerita di sebalik logo, empat pegangan kami, dan kad nama perniagaan berdaftar SSM.

## Ciri-ciri (https://wajom.co/features)

Ikut satu prospek, dari "Hi" sampai bayar. Setiap ciri Wajom ada gilirannya.

${features}

## Harga (https://wajom.co/pricing)

Semua ciri. Pilih jumlah nombor. Setiap pelan membuka semua automasi dan AI Wajom; bezanya cuma berapa nombor WhatsApp yang anda sambung.

${plans}

Trial percuma: RM0 selama 7 hari, atau sehingga kuota habis. Ia termasuk 100 mesej, 5 auto reply, 1 nombor WhatsApp dan 10,000 token AI.

Semua ini terus hidup dalam setiap pelan: Cloud 24/7, beberapa nombor WhatsApp (1 hingga 5), CS dan admin tanpa had, mesej tanpa kuota, broadcast ke chat peribadi dan group, auto reply dan Chat AI.

Bayaran balik dalam 24 jam selepas pembayaran, tertakluk kepada terma dan pengecualian dalam Refund Policy.

## Kelas Wajom (https://wajom.co/course)

${courseSummary}

Tajuk kelas: "Voice note je, AI buat kerja." Cakap macam anda brief staf. AI tulis copywriting, setting follow-up dan ajar Agent AI dalam Wajom. Anda semak, kemudian tekan Aktif.

Langkah:
1. Anda cakap: hantar voice note dalam Claude, ChatGPT atau aplikasi AI lain, guna bahasa harian.
2. AI faham dan tulis: AI susun copywriting, urutan mesej dan jadual yang anda minta.
3. MCP buat setting dalam Wajom: melalui MCP, AI terus masukkan semuanya ke akaun Wajom anda sebagai draf. Tiada copy-paste.
4. Anda semak, tekan Aktif: tiada apa dihantar sebelum anda aktifkan.

Modul kelas: apa itu MCP, sambung AI anda ke Wajom, voice note jadi follow-up, voice note jadi copywriting, voice note latih Agent AI, dan semak sebelum aktif.

Soalan lazim:

${faqText(COURSE_FAQS)}

## Hubungi kami (https://wajom.co/contact)

Pilih topik dan hantar mesej terus melalui WhatsApp atau e-mel.
- WhatsApp: ${COMPANY.phoneDisplay} (${whatsappLink()})
- E-mel: ${COMPANY.email}
- Perniagaan: ${COMPANY.name} (${COMPANY.registrationNo}), ${COMPANY.addressLines.join(', ')}
- Waktu operasi: ${COMPANY.hoursMs}

# Tutorial

${tutorialsText}
`;

export const GET: APIRoute = () =>
	new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
