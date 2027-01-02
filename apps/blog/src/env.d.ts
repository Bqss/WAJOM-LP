/// <reference types="astro/client" />

interface ImportMetaEnv {
	readonly PUBLIC_SITE_URL?: string;
	readonly PUBLIC_LANDING_URL?: string;
	readonly PUBLIC_PORTAL_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
