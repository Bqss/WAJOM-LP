// Renders the blog covers: node scripts/covers.mjs [slug...]
// Without a slug it renders every cover. The designs are in cover-designs.mjs.
// Writes public/covers/wajom/<slug>.webp (1200x675), public/og/<slug>.png (1200x630)
// and public/og-default.png (1200x630). Set OUT to write somewhere other than public/.
// Needs Google Chrome and cwebp; set CHROME to its path if it is not in the default macOS location.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { covers, page } from './cover-designs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = process.env.OUT ?? join(root, 'public');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const tmp = mkdtempSync(join(tmpdir(), 'covers-'));
const font = (pkg, file) => `data:font/woff2;base64,${readFileSync(join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).toString('base64')}`;
const fonts = {
	bric: font('bricolage-grotesque', 'bricolage-grotesque-latin-standard-normal.woff2'),
	hanken: font('hanken-grotesk', 'hanken-grotesk-latin-wght-normal.woff2')
};

const shot = (name, html, height, scale) => {
	const htmlPath = join(tmp, `${name}.html`), pngPath = join(tmp, `${name}.png`);
	writeFileSync(htmlPath, html);
	execFileSync(chrome, ['--headless=new', '--hide-scrollbars', '--no-first-run', `--force-device-scale-factor=${scale}`, `--window-size=1200,${height}`, '--virtual-time-budget=1500', `--user-data-dir=${join(tmp, 'profile')}`, `--screenshot=${pngPath}`, `file://${htmlPath}`], { stdio: 'ignore', timeout: 20000 });
	return pngPath;
};

// The default social card: the logo's three leaning bars and the site name.
const bar = (right, top, bottom, width) => {
	const r = width * 0.6, left = right - width, lean = 0.2554 * (bottom - top), t = 0.777 * r;
	return `M${right} ${top}H${left + t}A${r} ${r} 0 0 0 ${left - t * 0.2472} ${top + t * 0.969}L${left - lean} ${bottom}H${right - lean}Z`;
};
const bars = [[790, 400, '#0c5f48'], [985, 260, '#4ec294'], [1180, 110, '#fff']].map(([right, top, fill]) => `<path d="${bar(right, top, 675, 170)}" fill="${fill}"/>`).join('');
const mark = /<svg[^>]*>([\s\S]*)<\/svg>/.exec(readFileSync(join(root, 'public/favicon.svg'), 'utf8'))[1].replace('#189F77', '#fff').replace(/fill="(white|#fff)"(?![\s\S]*fill="(white|#fff)")/, 'fill="#189f77"');
const defaultCard = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Bric;src:url(${font('bricolage-grotesque', 'bricolage-grotesque-latin-wght-normal.woff2')});font-weight:200 800}
@font-face{font-family:Hanken;src:url(${fonts.hanken});font-weight:100 900}
*{margin:0}body{position:relative;width:1200px;height:630px;overflow:hidden;background:#189f77;color:#fff}
.bars{position:absolute;inset:0;width:1200px;height:630px}.mark{position:absolute;left:64px;top:54px;width:76px;height:76px}
p{position:absolute;left:68px;top:183px;font:600 32px/41px Hanken}h1{position:absolute;left:64px;bottom:56px;font:700 130px/1 Bric;letter-spacing:-.035em}
</style><svg class="bars" viewBox="0 0 1200 675" preserveAspectRatio="none">${bars}</svg><svg class="mark" viewBox="0 0 1080 1080">${mark}</svg><p>Catatan praktikal pasal<br>WhatsApp, follow-up<br>dan Agent AI.</p><h1>Wajom!</h1>`;

const only = process.argv.slice(2);
const wanted = (slug) => !only.length || only.includes(slug);
mkdirSync(join(out, 'covers/wajom'), { recursive: true });
mkdirSync(join(out, 'og'), { recursive: true });

let count = 0;
for (const cover of covers.filter(([slug]) => wanted(slug))) {
	const [slug] = cover;
	// Drawn at 2x and scaled down, so small text stays sharp.
	const png = shot(slug, page(cover, false, fonts), 675, 2);
	execFileSync('cwebp', ['-quiet', '-q', '90', '-resize', '1200', '675', png, '-o', join(out, `covers/wajom/${slug}.webp`)]);
	copyFileSync(shot(`${slug}-og`, page(cover, true, fonts), 630, 1), join(out, `og/${slug}.png`));
	count += 1;
}
if (wanted('og-default')) {
	copyFileSync(shot('og-default', defaultCard, 630, 1), join(out, 'og-default.png'));
	count += 1;
}
rmSync(tmp, { recursive: true, force: true });
console.log('Covers written:', count);
