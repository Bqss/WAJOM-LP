import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	output: 'server',
	adapter: node({ mode: 'standalone' }),
	integrations: [svelte()],
	build: {
		// Inline page CSS so it arrives with the document and is compressed together.
		inlineStylesheets: 'always'
	},
	server: {
		port: 3001,
		host: true
	},
	vite: {
		plugins: [tailwindcss()],
		resolve: {
			alias: {
				$lib: fileURLToPath(new URL('./src/lib', import.meta.url))
			}
		}
	}
});
