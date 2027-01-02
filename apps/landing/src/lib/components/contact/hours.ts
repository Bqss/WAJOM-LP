import { copy, say, type Pair } from '../course/copy';

// The hours in COMPANY.hoursMs / hoursEn as numbers. Change both together.
// Public holidays are not known here, so the page says so next to the status.
export const OPEN = 9;
export const CLOSE = 18;
export const WORKDAYS = 5; // Monday to Friday

export const DAYS: { name: Pair; short: Pair }[] = [
	{ name: ['Isnin', 'Monday'], short: ['Isn', 'Mon'] },
	{ name: ['Selasa', 'Tuesday'], short: ['Sel', 'Tue'] },
	{ name: ['Rabu', 'Wednesday'], short: ['Rab', 'Wed'] },
	{ name: ['Khamis', 'Thursday'], short: ['Kha', 'Thu'] },
	{ name: ['Jumaat', 'Friday'], short: ['Jum', 'Fri'] },
	{ name: ['Sabtu', 'Saturday'], short: ['Sab', 'Sat'] },
	{ name: ['Ahad', 'Sunday'], short: ['Ahd', 'Sun'] }
];

export type Status = {
	/** Day, hour and minute in Malaysia. Day 0 is Monday. */
	day: number;
	hour: number;
	minute: number;
	open: boolean;
	/** The working day to point at: today while open, otherwise the next one that opens. */
	target: number;
	wait: number; // days from today until `target`
};

const malaysia = new Intl.DateTimeFormat('en-GB', {
	timeZone: 'Asia/Kuala_Lumpur', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});

export function officeStatus(at: Date): Status {
	const part = Object.fromEntries(malaysia.formatToParts(at).map((p) => [p.type, p.value]));
	const day = DAYS.findIndex((d) => d.name[1] === part.weekday);
	const hour = Number(part.hour);
	const open = day < WORKDAYS && hour >= OPEN && hour < CLOSE;
	let wait = open || (day < WORKDAYS && hour < OPEN) ? 0 : 1;
	while ((day + wait) % 7 >= WORKDAYS) wait++;
	return { day, hour, minute: Number(part.minute), open, target: (day + wait) % 7, wait };
}

export function clockText(hour: number, minute = 0): string {
	const part = hour < 12 ? copy('pagi', 'AM') : hour < 14 ? copy('tengah hari', 'PM') : hour < 19 ? copy('petang', 'PM') : copy('malam', 'PM');
	return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${part}`;
}

export function statusText(s: Status): { now: string; next: string } {
	if (s.open) return { now: copy('Kami buka sekarang', 'We are open now'), next: copy(`Hingga ${clockText(CLOSE)} hari ini`, `Until ${clockText(CLOSE)} today`) };
	const when = s.wait === 0 ? copy('hari ini', 'today') : s.wait === 1 ? copy('esok', 'tomorrow') : say(DAYS[s.target].name);
	return { now: copy('Kami tutup sekarang', 'We are closed now'), next: copy(`Buka semula ${when}, ${clockText(OPEN)}`, `Opens ${when}, ${clockText(OPEN)}`) };
}
