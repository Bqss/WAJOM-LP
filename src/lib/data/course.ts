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
	// Joined by the WhatsApp group CTAs on register, checkout and result pages.
	whatsappGroupUrl: 'https://chat.whatsapp.com/GYda0SbyD3hKCBqOlZ5vx1',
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

// The free class promoted on the /course page. Joining happens in the WhatsApp
// group, not through checkout, so it stays separate from ACTIVE_COURSE.
export const FREE_CLASS = {
	// Joined by every CTA on the /course page.
	whatsappGroupUrl: 'https://chat.whatsapp.com/G1KJx7dhfGE1DvCRczUa6o',
	sessionDateTime: '2026-12-27T10:00:00+08:00',
	sessionDateMs: 'Ahad, 27 Disember 2026',
	sessionDateEn: 'Sunday, 27 December 2026',
	sessionDayShortMs: 'Ahad, 27 Dis 2026',
	sessionDayShortEn: 'Sunday, 27 Dec 2026',
	sessionTimeMs: '10:00 pagi',
	sessionTimeEn: '10:00 am'
} as const;
