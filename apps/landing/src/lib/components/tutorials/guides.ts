import type { Pair } from '$lib/components/course/copy';
import type { TutorialMeta } from '$lib/data/tutorials.ms';

// What the tutorial data does not know: a short label, what the guide is for, and the
// everyday words people type when they have that problem. Keyed by tutorial id.
export type Topic = 'first' | 'gather' | 'send' | 'chat' | 'plan' | 'agent';
export type Part = 'start' | 'teach' | 'tools' | 'talk' | 'check';

interface Guide {
	label: Pair;
	note: Pair;
	topic: Topic;
	part?: Part;
	words: string;
}

export const GUIDES: Record<number, Guide> = {
	1: { topic: 'first', label: ['Cipta akaun trial percuma', 'Create a free trial account'], note: ['Daftar dengan akaun Google, dan cuba semua ciri selama 7 hari.', 'Sign up with your Google account and try every feature for 7 days.'], words: 'daftar register sign up login akaun baru percuma google email' },
	2: { topic: 'first', label: ['Sambungkan nombor WhatsApp', 'Connect your WhatsApp number'], note: ['Scan kod QR, atau guna pairing code kalau QR tak jadi.', 'Scan the QR code, or use a pairing code if the QR won’t work.'], words: 'qr scan link connect disconnected terputus putus pairing code kod linked devices telefon handphone instance restart' },
	3: { topic: 'first', label: ['Warm up nombor baru', 'Warm up a new number'], note: ['Panaskan nombor baru dulu supaya tidak kena banned.', 'Get a new number warm first, so it doesn’t get banned.'], words: 'ban banned kena sekat block blocked spam panaskan nombor baru wtc training circle selamat' },
	4: { topic: 'plan', label: ['Naik taraf kepada plan berbayar', 'Upgrade to a paid plan'], note: ['Trial tamat selepas 7 hari. Pilih plan, bayar, dan terus sambung kerja.', 'The trial ends after 7 days. Pick a plan, pay, and carry on working.'], words: 'bayar payment langgan subscribe harga price pakej tamat expired habis trial fpx kad upgrade naik taraf membership' },
	5: { topic: 'send', label: ['Evergreen Campaign', 'Evergreen Campaign'], note: ['Siri content harian, sampai 30 hari atau lebih.', 'A daily content series, for 30 days or longer.'], words: 'siri series harian daily 30 hari content drip follow up susulan jadual schedule' },
	6: { topic: 'chat', label: ['Beli token AI', 'Buy AI tokens'], note: ['Tambah token bila baki dah nak habis.', 'Top up when your balance runs low.'], words: 'token habis topup top up tambah nilai kuota bayar baki kredit chat ai berhenti' },
	7: { topic: 'chat', label: ['Setting Chat AI', 'Set up Chat AI'], note: ['Tulis skrip jawapan, kemudian biar Chat AI balas prospek.', 'Write the answer script, then let Chat AI reply to prospects.'], words: 'auto reply autoreply balas jawab soalan bot chatbot training data skrip behaviour fallback' },
	8: { topic: 'gather', label: ['Pasang Wajom Contact Grabber', 'Install Wajom Contact Grabber'], note: ['Extension Chrome untuk ambil nombor dari group.', 'The Chrome extension that collects numbers from groups.'], words: 'chrome extension plugin install pasang grab sedut group tambah alat' },
	9: { topic: 'gather', label: ['Ambil nombor dari group WhatsApp', 'Collect numbers from a WhatsApp group'], note: ['Pilih group anda, kemudian eksport semua nombornya.', 'Choose your group, then export all its numbers.'], words: 'sedut grab grabber extract export group nombor ahli contact kenalan database' },
	10: { topic: 'gather', label: ['Masukkan nombor dari fail CSV', 'Add numbers from a CSV file'], note: ['Beribu nombor masuk ke dalam List sekali gus.', 'Put thousands of numbers into a List in one go.'], words: 'excel csv import upload muat naik senarai list nombor contact kenalan spreadsheet' },
	11: { topic: 'send', label: ['Kempen biasa', 'Regular campaign'], note: ['Satu mesej kepada ramai orang, sekali hantar.', 'One message to many people, sent once.'], words: 'blast broadcast hantar mesej ramai pukal bulk kempen campaign gambar video jeda' },
	12: { topic: 'gather', label: ['Sambungkan Google Form', 'Connect Google Forms'], note: ['Orang isi borang, nombornya terus masuk dan dibalas.', 'People fill in your form, and get saved and answered.'], words: 'borang google form forms integrate sambung leads pendaftaran auto reply apps script webhook' },
	13: { topic: 'send', label: ['Loop Message', 'Loop Message'], note: ['Mesej yang sama, berulang setiap hari, minggu atau bulan.', 'The same message, repeated every day, week or month.'], words: 'ulang berulang repeat recurring setiap hari minggu bulan group post jadual schedule' },
	14: { topic: 'agent', part: 'start', label: ['Kenali Agent AI', 'Meet Agent AI'], note: ['Apa yang ia boleh buat, dan di mana semua tetapannya.', 'What it can do, and where to find everything.'], words: 'apa itu what is pengenalan overview' },
	15: { topic: 'agent', part: 'start', label: ['Beli token Agent AI', 'Buy Agent AI tokens'], note: ['Semak baki, pilih pakej, dan tambah token.', 'Check your balance, pick a package and top up.'], words: 'token habis topup top up tambah nilai kuota baki bayar' },
	16: { topic: 'agent', part: 'start', label: ['Aktifkan dan buat tetapan asas', 'Switch it on and do the basics'], note: ['Identiti, waktu kerja, dan berapa cepat ia membalas.', 'Identity, working hours and how fast it replies.'], words: 'on hidupkan aktif activate waktu kerja jam operasi delay sela masa kata kunci stop keyword' },
	17: { topic: 'agent', part: 'start', label: ['Uji dulu di Playground', 'Test it in the Playground'], note: ['Berbual dengannya sebelum pelanggan sebenar berbuat demikian.', 'Chat with it before your real customers do.'], words: 'cuba test uji simulasi preview' },
	18: { topic: 'agent', part: 'check', label: ['Semak balasan dalam Trace', 'Check replies in Trace'], note: ['Lihat setiap mesej yang dibalas, dilangkau atau gagal.', 'See every message it answered, skipped or failed.'], words: 'log rekod sejarah history laporan report analitik analytics tak balas tidak balas gagal error not replying' },
	19: { topic: 'agent', part: 'check', label: ['Urus dan padam memori pelanggan', 'Manage and delete customer memory'], note: ['Betulkan fakta yang salah, atau padam terus.', 'Correct a wrong fact, or delete it altogether.'], words: 'ingat lupa memory memori padam delete reset data salah' },
	20: { topic: 'agent', part: 'teach', label: ['Isi Knowledge: FAQ, harga, SOP', 'Fill its Knowledge: FAQs, prices, SOPs'], note: ['Masukkan maklumat bisnes supaya jawapannya tepat.', 'Add your business details so its answers are right.'], words: 'faq harga produk maklumat info ajar train training data salah jawab jawapan wrong answer dokumen' },
	21: { topic: 'agent', part: 'teach', label: ['Tetapkan persona dan gaya cakap', 'Set its persona and tone'], note: ['Nama, bahasa, nada, dan mesej alu-aluan.', 'Name, language, tone and welcome message.'], words: 'prompt bahasa nada tone kaku nama bisnes welcome alu-aluan personality' },
	22: { topic: 'agent', part: 'talk', label: ['Serah chat kepada admin', 'Hand a chat over to an admin'], note: ['Bila pelanggan minta orang, atau bila ia tak tahu jawapan.', 'For when a customer wants a person, or it doesn’t know.'], words: 'handover orang manusia human takeover panggil admin komplen' },
	23: { topic: 'agent', part: 'talk', label: ['Simpan pelanggan ke dalam list', 'Save customers to a list'], note: ['Nombor masuk list yang betul, ikut isi perbualan.', 'Numbers go to the right list, based on the chat.'], words: 'simpan nombor contact kenalan list senarai tag' },
	24: { topic: 'agent', part: 'talk', label: ['Kesan chat yang terbiar', 'Catch abandoned chats'], note: ['Prospek yang senyap dipindahkan ke list susulan.', 'Prospects who go quiet move to a follow-up list.'], words: 'senyap tak balas ghosting berhenti prospek hilang silent' },
	25: { topic: 'agent', part: 'talk', label: ['Hantar susulan automatik', 'Send automatic follow-ups'], note: ['Peringatan dihantar sendiri bila pelanggan berhenti membalas.', 'A reminder goes out when a customer stops replying.'], words: 'follow up followup susulan reminder peringatan senyap daily list' },
	26: { topic: 'agent', part: 'tools', label: ['Custom Action: REST API dan webhook', 'Custom Action: REST API and webhooks'], note: ['Semak status pesanan dari sistem anda sendiri.', 'Look up order status in your own system.'], words: 'api webhook hook sistem order status pesanan developer integrate' },
	27: { topic: 'agent', part: 'tools', label: ['Baca website dengan Web Extractor', 'Read websites with Web Extractor'], note: ['Ia baca harga, stok atau FAQ terus dari laman web.', 'It reads prices, stock or FAQs straight from a website.'], words: 'laman web website scrape scraping url stok harga' },
	28: { topic: 'agent', part: 'tools', label: ['Sambungkan Google Sheets', 'Connect Google Sheets'], note: ['Ia baca, tambah dan kemas kini baris dalam sheet anda.', 'It reads, adds and updates rows in your sheet.'], words: 'sheet sheets excel spreadsheet stok tempahan booking data integrate' },
	29: { topic: 'send', label: ['Smart Campaign', 'Smart Campaign'], note: ['Susun langkah sekali, setiap prospek ikut jadualnya sendiri.', 'Set the steps once, and every prospect follows their own schedule.'], words: 'follow up followup susulan automatik langkah jadual jeda drip sequence jejak penghantaran delivery' }
};

// Words that say nothing about the problem.
const FILLER = new Set('cara macam mana bagaimana nak saya untuk di ke dengan dan yang tu ni boleh kalau wajom how to do i the a an my in on with and for of can what is'.split(' '));
const words = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** One letter wrong, missing or extra still counts as the same word. */
function near(a: string, b: string): boolean {
	if (Math.abs(a.length - b.length) > 1) return false;
	let i = 0;
	while (i < a.length && a[i] === b[i]) i++;
	let k = 0;
	while (k < Math.min(a.length, b.length) - i && a[a.length - 1 - k] === b[b.length - 1 - k]) k++;
	return Math.max(a.length, b.length) - i - k <= 1;
}

/** Guides that answer the query, best first. Every word has to match somewhere. */
export function search(list: TutorialMeta[], query: string): TutorialMeta[] {
	const typed = words(query);
	const useful = typed.filter((w) => !FILLER.has(w));
	const terms = useful.length ? useful : typed;
	if (!terms.length) return [];

	const index = list.map((item) => {
		const guide = GUIDES[item.id];
		return { item, fields: [
			{ weight: 10, words: words(`${item.title} ${guide?.label.join(' ')}`) },
			{ weight: 6, words: words(`${guide?.words} ${item.category}`) },
			{ weight: 3, words: words(`${item.description} ${guide?.note.join(' ')} ${item.slug}`) }
		] };
	});
	const rank = (same: (typedWord: string, word: string) => boolean, all: boolean) =>
		index
			.map(({ item, fields }) => {
				const hits = terms.map((term) => Math.max(0, ...fields.map((f) => (f.words.some((w) => same(term, w)) ? f.weight : 0))));
				return { item, score: all && hits.includes(0) ? 0 : hits.reduce((a, b) => a + b, 0) };
			})
			.filter((r) => r.score > 0)
			.sort((a, b) => b.score - a.score || a.item.id - b.item.id)
			.map((r) => r.item);

	const starts = (term: string, word: string) => word.startsWith(term);
	const typo = (term: string, word: string) => starts(term, word) || (term.length > 3 && near(term, word));
	const found = rank(starts, true);
	if (found.length) return found;
	const close = rank(typo, true);
	if (close.length) return close;
	// Nothing in titles or keywords: look inside the guides themselves, then for any one of the words.
	const inside = list.filter((item) => terms.every((term) => term.length > 2 && words(item.searchText ?? item.markdown ?? '').some((w) => w.startsWith(term))));
	return inside.length ? inside : rank(starts, false);
}
