import { locale } from '$lib/i18n.svelte';

// Reading locale.current here keeps every template call reactive.
export function copy(ms: string, en: string): string {
	return locale.current === 'en' ? en : ms;
}

export type Pair = readonly [ms: string, en: string];

export function say(pair: Pair): string {
	return copy(pair[0], pair[1]);
}
