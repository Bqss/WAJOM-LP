// The registered business behind Wajom, as on its SSM certificate (Borang D).
// Payment gateways check the website against these documents, so every page
// that names the business, its address or its contact details reads from here.
export const COMPANY = {
	name: 'RAEDLAB ENTERPRISE',
	brand: 'Wajom',
	registrationNo: '202603126661 (CT0164271-U)',
	businessType: 'Pemilikan Tunggal (Sole Proprietorship)',
	addressLines: ['No 1 & 4, Blok C, Kedai Gugusan Felda Bukit Waha', '81900 Kota Tinggi, Johor', 'Malaysia'],
	phoneDisplay: '+60 10-810 2455',
	phoneE164: '+60108102455',
	whatsappNumber: '60108102455',
	email: 'support@wajom.co',
	hoursMs: 'Isnin – Jumaat, 9:00 pagi – 6:00 petang (kecuali cuti umum)',
	hoursEn: 'Monday – Friday, 9:00 AM – 6:00 PM (except public holidays)',
	website: 'https://wajom.co'
} as const;

export const COMPANY_ADDRESS = COMPANY.addressLines.join(', ');

/** wa.me link to customer service, optionally with a prefilled message. */
export function whatsappLink(message?: string): string {
	const base = `https://wa.me/${COMPANY.whatsappNumber}`;
	return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Date shown as "Kemaskini Terakhir" on the legal pages. */
export const LEGAL_LAST_UPDATED = '31 Disember 2026';

/** The Privacy Policy changed later than the others (cookies and Meta/Google sharing). */
export const PRIVACY_LAST_UPDATED = '2 Januari 2027';

/** English date for CHIP-aligned legal pages (e.g. Refund Policy). */
export const LEGAL_LAST_UPDATED_EN = '2 January 2027';
