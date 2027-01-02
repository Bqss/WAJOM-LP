// PM2 config untuk Wajom Landing (Astro Node standalone).
// Env production: apps/landing/.env. The Astro server does not read that file by itself,
// so it is loaded here (API base, Meta CAPI token, port). Variables of the shell win.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

function readEnv(file) {
	try {
		return Object.fromEntries(
			readFileSync(file, 'utf8')
				.split(/\r?\n/)
				.map((line) => line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/))
				.filter(Boolean)
				.map(([, key, value]) => [key, value.replace(/^(['"])(.*)\1$/, '$2')])
		);
	} catch {
		return {};
	}
}

const fileEnv = readEnv(join(__dirname, 'apps/landing/.env'));

module.exports = {
	apps: [
		{
			name: process.env.PM2_APP_NAME || 'wajom-landing',
			cwd: './apps/landing',
			script: 'dist/server/entry.mjs',
			instances: 1,
			exec_mode: 'fork',
			env: {
				...fileEnv,
				NODE_ENV: 'production',
				HOST: process.env.HOST || fileEnv.HOST || '0.0.0.0',
				PORT: process.env.PORT || fileEnv.PORT || 3001
			}
		}
	]
};
