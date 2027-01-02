/**
 * Registered business details for the company behind Wajom.
 * Mirrors the SSM certificate (RAEDLAB ENTERPRISE) used on the landing site.
 */
export const COMPANY = {
	legalName: 'RAEDLAB ENTERPRISE',
	brand: 'Wajom',
	registrationNo: '202603126661 (CT0164271-U)',
	email: 'support@wajom.co',
	phoneDisplay: '+60 10-810 2455',
	phoneE164: '+60108102455',
	whatsappNumber: '60108102455',
	website: 'https://wajom.co',
	address: 'No 1 & 4, Blok C, Kedai Gugusan Felda Bukit Waha, 81900 Kota Tinggi, Johor, Malaysia',
	hours: 'Isnin – Jumaat, 9:00 pagi – 6:00 petang (kecuali cuti umum)'
} as const;

export const WHATSAPP_LINK = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
	'Hai Wajom, saya ada soalan selepas baca blog.'
)}`;

export const SSM_LABEL = `SSM ${COMPANY.registrationNo}`;
