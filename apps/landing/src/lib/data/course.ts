// The class currently being sold. When the next course opens, update this file
// (and the backend COURSES entry in wajom/app/constants/courses.ts) — earlier
// course configs live in git history.
export const ACTIVE_COURSE = {
	slug: 'wajom-mastery-chat-ai-5',
	// API identifier sent to the backend as package_name; must stay stable.
	packageName: 'Wajom Mastery — Kelas Chat AI (Course 5)',
	// User-facing class name; use these wherever the name is shown.
	displayNameMs: 'Kelas Setting Smart Campaign & Agent AI Wajom',
	displayNameEn: 'Wajom Smart Campaign & Agent AI Setup Class',
	// Set to true to reopen registration on the /course page (all CTAs, FAQ and JSON-LD follow).
	registrationOpen: false,
	price: 30,
	bonusTokens: 1_500_000,
	sessionDateShort: '13 Dis 2026',
	sessionDateShortEn: '13 Dec 2026',
	sessionDateTime: '2026-12-13T09:00:00+08:00',
	sessionTime: '9:00 AM – 11:00 AM',
	sessionDateMs: 'Ahad, 13 Disember 2026',
	sessionDateEn: 'Sunday, 13 December 2026',
	sessionDayShortMs: 'Ahad, 13 Dis 2026',
	sessionDayShortEn: 'Sunday, 13 Dec 2026',
	sessionInfoMs: 'Ahad, 13 Disember 2026 (9:00 AM – 11:00 AM)',
	sessionInfoEn: 'Sunday, 13 December 2026 (9:00 AM – 11:00 AM)'
} as const;

/** Free trial signup. Main CTAs point here; class CTAs use /checkout only while registration is open. */
export const TRIAL_URL = 'https://portal.wajom.co/register';

export const COURSE_BONUS_MILLIONS = ACTIVE_COURSE.bonusTokens / 1_000_000;

export type CourseFaqPair = {
	q: readonly [string, string];
	a: readonly [string, string];
};

/** Visible FAQ on /course, also used for the FAQ JSON-LD so both stay word for word. */
export const COURSE_FAQ_PAIRS: readonly CourseFaqPair[] = [
	{
		q: ['Berapa harga kelas ini?', 'How much is this class?'],
		a: [
			`Kelas ini RM${ACTIVE_COURSE.price}. Harga termasuk rakaman video kelas dan ${COURSE_BONUS_MILLIONS} juta token AI.`,
			`The class is RM${ACTIVE_COURSE.price}. The price includes the class video recording and ${COURSE_BONUS_MILLIONS} million AI tokens.`
		]
	},
	{
		q: ['Kalau saya tak dapat hadir live?', 'What if I cannot attend live?'],
		a: [
			'Peserta mendapat rakaman video kelas, jadi anda boleh tonton semula bila-bila masa.',
			'Participants get the class video recording, so you can watch it again whenever it suits you.'
		]
	},
	{
		q: ['Saya tak pandai teknikal. Boleh ikut?', 'I am not technical. Can I follow along?'],
		a: [
			'Kelas ini memang untuk anda. Kalau anda boleh hantar voice note di WhatsApp, anda boleh ikut.',
			'This class is made for you. If you can send a WhatsApp voice note, you can follow along.'
		]
	},
	{
		q: ['Selamat ke biar AI buat setting dalam akaun saya?', 'Is it safe to let AI set things up in my account?'],
		a: [
			'Smart Campaign yang AI sediakan bermula sebagai Draf dan tidak menghantar apa-apa sehingga anda sendiri tukar kepada Aktif. Dalam kelas, kami tunjuk cara semak sebelum aktifkan.',
			'Smart Campaigns the AI prepares start as Drafts and send nothing until you switch them to Active yourself. In class, we show how to review before activating.'
		]
	},
	{
		q: ['Apa yang saya perlukan untuk guna selepas kelas?', 'What do I need to use this after class?'],
		a: [
			'Dalam kelas, kami terangkan apa yang anda perlukan untuk mula, langkah demi langkah.',
			'In class, we explain what you need to get started, step by step.'
		]
	},
	{
		q: ['Bila dan di mana kelas berlangsung?', 'When and where is the class?'],
		a: ACTIVE_COURSE.registrationOpen
			? [
					`Kelas live melalui Zoom pada ${ACTIVE_COURSE.sessionDateMs}, ${ACTIVE_COURSE.sessionTime} (waktu Malaysia). Rakaman video disertakan untuk peserta.`,
					`The live class is on Zoom, ${ACTIVE_COURSE.sessionDateEn}, at ${ACTIVE_COURSE.sessionTime} (Malaysia time). The video recording is included for participants.`
				]
			: [
					'Kelas live melalui Zoom. Pendaftaran ditutup buat masa ini dan tarikh kelas seterusnya belum diumumkan. Tanya kami di WhatsApp untuk tarikh dan cara mendaftar.',
					'The live class runs on Zoom. Registration is closed for now and the next class date has not been announced yet. Ask us on WhatsApp for the date and how to register.'
				]
	}
];
