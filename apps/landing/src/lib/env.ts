/**
 * Resolve PUBLIC_API_BASE_URL in both Astro server SSR and hydrated browser islands.
 * On the server Node process environment wins; otherwise fall back to the Vite/Astro
 * public env value that is inlined into the client build.
 */
export function getPublicApiBaseUrl(): string {
	if (typeof process !== 'undefined' && process.env && process.env.PUBLIC_API_BASE_URL) {
		return process.env.PUBLIC_API_BASE_URL.trim();
	}
	const viteValue = import.meta.env.PUBLIC_API_BASE_URL;
	return typeof viteValue === 'string' ? viteValue.trim() : '';
}
