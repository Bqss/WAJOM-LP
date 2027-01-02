import type { Pair } from '$lib/components/course/copy';

// Every feature, in the order a prospect meets it.
export interface Feature { id: string; title: string; text: Pair }

const collect: Feature[] = [
	{ id: 'add-contact', title: 'Add Contact', text: ['Masukkan nombor satu per satu, atau sekali gus dari fail CSV.', 'Add numbers one by one, or all at once from a CSV file.'] },
	{ id: 'integration', title: 'Integration', text: ['Google Form, Webhook, Tapsite dan Elementor masuk terus ke Wajom.', 'Google Form, Webhook, Tapsite and Elementor feed straight into Wajom.'] },
	{ id: 'grab-group', title: 'Grab Group', text: ['Ambil nombor daripada group WhatsApp yang sudah anda sertai.', 'Collect numbers from WhatsApp groups you have already joined.'] },
	{ id: 'move-copy-list', title: 'Move/Copy List', text: ['Salin beratus nombor dari Excel, tampal terus ke dalam list.', 'Copy hundreds of numbers from Excel and paste them into a list.'] },
	{ id: 'ai-add-to-list', title: 'AI Add to List', text: ['Ada yang terus chat tanpa isi borang? Nombornya tetap disimpan.', 'Someone skips the form and just chats? Their number is still saved.'] },
	{ id: 'bot-form', title: 'Bot Form', text: ['Bot bertanya, prospek menjawab, dan jawapannya boleh dijadikan CSV.', 'The bot asks, the prospect answers, and you can export it all to CSV.'] },
	{ id: 'daily-leads', title: 'Daily Leads', text: ['Leads yang masuk hari ini dikumpul sendiri.', 'Today’s leads, collected for you.'] },
	{ id: 'ai-daily-leads', title: 'AI Daily Leads', text: ['Rekod harian untuk setiap orang baru yang mesej nombor Chat AI.', 'A daily record of everyone new who messages your Chat AI number.'] },
	{ id: 'list', title: 'List', text: ['Asingkan prospek, pelanggan, team dan nombor yang diblok.', 'Keep prospects, customers, team and blocked numbers apart.'] }
];

const answer: Feature[] = [
	{ id: 'agent-ai', title: 'Agent AI', text: ['Ingat pelanggan, semak data anda, kemudian bertindak.', 'Remembers customers, checks your data, then acts.'] },
	{ id: 'chat-ai', title: 'Chat AI', text: ['Jawab soalan dan bantahan ikut arahan yang anda tulis.', 'Answers questions and objections the way you instruct it.'] },
	{ id: 'bot', title: 'Bot', text: ['Jawapan tetap untuk soalan yang selalu ditanya, siang dan malam.', 'Set answers to common questions, day and night.'] },
	{ id: 'bot-berantai', title: 'Bot Berantai', text: ['Satu bot menghantar beberapa mesej dan media berturut-turut.', 'One bot sends several messages and media in a row.'] },
	{ id: 'human-handover', title: 'Human Handover', text: ['Pindahkan chat daripada bot kepada orang bila perlu.', 'Move a chat from the bot to a person when it matters.'] },
	{ id: 'whatsapp-api', title: 'WhatsApp API', text: ['Hantar mesej dan notifikasi automatik dari sistem anda sendiri.', 'Send automatic messages and notifications from your own system.'] }
];

const follow: Feature[] = [
	{ id: 'smart-campaign', title: 'Smart Campaign', text: ['Susun langkah sekali. Setiap prospek ikut jadualnya sendiri.', 'Set the steps once. Each prospect follows their own schedule.'] },
	{ id: 'auto-follow-up', title: 'Auto follow-up', text: ['Prospek yang senyap ditegur semula, ikut perbualan terakhir.', 'Quiet prospects hear from you again, based on the last chat.'] },
	{ id: 'mcp', title: 'MCP', text: ['Bercakap dengan Claude, ChatGPT atau AI lain, dan kempen siap sebagai draf.', 'Talk to Claude, ChatGPT or another AI, and the campaign is ready as a draft.'] },
	{ id: 'evergreen-campaign', title: 'Evergreen Campaign', text: ['Siri content 30 hari ke nombor personal dan group.', 'A 30-day content series for personal numbers and groups.'] },
	{ id: 'campaign', title: 'Campaign', text: ['Hantar teks, gambar, video dan audio ke banyak nombor.', 'Send text, images, video and audio to many numbers.'] },
	{ id: 'loop-message', title: 'Loop Message', text: ['Post berulang ikut jam, hari, minggu, bulan atau tahun.', 'Posts that repeat by the hour, day, week, month or year.'] },
	{ id: 'queue', title: 'Queue', text: ['Nampak mesej yang sudah dihantar, menunggu atau gagal.', 'See which messages were sent, are waiting or failed.'] },
	{ id: 'sequencer', title: 'Sequencer', text: ['Nombor ahli dan invois bersiri, dijana sendiri.', 'Running member and invoice numbers, generated for you.'] }
];

const team: Feature[] = [
	{ id: 'json', title: 'JSON', text: ['Eksport semua content anda. Team import, dan terus guna.', 'Export all your content. The team imports it and gets going.'] },
	{ id: 'share-owner', title: 'Share Owner', text: ['Beri akses penuh atau sebahagian, tanpa berkongsi password.', 'Give full or partial access without sharing a password.'] },
	{ id: 'apps', title: 'Apps', text: ['Buat setting dari telefon, tanpa laptop.', 'Set things up from your phone, no laptop needed.'] },
	{ id: 'unlimited-space', title: 'Unlimited Space', text: ['Setiap media sampai 10 MB, tanpa had jumlah.', 'Up to 10 MB per file, with no limit on the total.'] }
];

const guard: Feature[] = [
	{ id: 'spam-limiter', title: 'Spam Limiter', text: ['Hadkan kekerapan mesej untuk mengurangkan risiko kena ban.', 'Limit how often you send, to lower the risk of a ban.'] },
	{ id: 'whatsapp-training-circle', title: 'WhatsApp Training Circle', text: ['Panaskan nombor baru tanpa menyambungkannya ke Wajom.', 'Warm up a new number without linking it to Wajom.'] },
	{ id: 'working-time-control', title: 'Working Time Control', text: ['Bot berehat pada waktu orang sepatutnya tidur.', 'The bot rests when people should be asleep.'] },
	{ id: 'sleep-notification', title: 'Sleep Notification', text: ['Anda diberitahu apabila WhatsApp terputus.', 'You’re told when WhatsApp disconnects.'] },
	{ id: 'otp-widget', title: 'OTP Widget', text: ['Kod sekali guna untuk portal, Telegram atau website anda.', 'One-time codes for your portal, Telegram or website.'] },
	{ id: 'instance-info', title: 'Instance Info', text: ['Status setiap nombor dalam satu paparan, termasuk login dan logout.', 'The status of every number in one view, logins included.'] },
	{ id: '24-7-on', title: '24/7 ON', text: ['Semuanya berjalan di cloud. Laptop dan telefon boleh ditutup.', 'It all runs in the cloud. Laptop and phone can be off.'] }
];

export const FEATURES = { collect, answer, follow, team, guard };
