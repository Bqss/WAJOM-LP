  // Jana HTML + PDF panduan jenama Wajom.  Guna: node brand/build.mjs
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
const G = '#189F77', D = '#0C5F48', L = '#4EC294', M = '#E6F4EF', K = '#0A0F0D', W = '#FFFFFF', GOLD = '#D4AF37', RUBY = '#C25450';

// ---------- geometri logo ----------
const BUB = 'M77 818A540 540 0 1 1 239 989L11 1044Z';
const WP = 'M443 426H371A90 90 0 0 0 284 494L234 692A109 109 0 0 0 340 827H564A178 178 0 0 0 737 690L849 252H775A88 88 0 0 0 690 321L624 580A354 354 0 0 1 548 725L644 347H570A88 88 0 0 0 486 413L427 644A262 262 0 0 1 356 767Z';
const mark = (s, b = G, w = W, st = '') => `<svg class="mk" style="width:${s}px;height:${s}px;${st}" viewBox="0 0 1080 1080">${b ? `<path d="${BUB}" fill="${b}"/>` : ''}<path d="${WP}" fill="${w}"/></svg>`;
const wOnly = (w, c, st = '') => `<svg style="width:${w}px;height:${w * 575 / 618}px;${st}" viewBox="231 252 618 575"><path d="${WP}" fill="${c}"/></svg>`;
const lock = (s, b = G, w = W, t = G, st = '') => `<span class="lock" style="gap:${s * .3}px;${st}">${mark(s, b, w)}<span style="font-size:${s * .64}px;color:${t}">Wajom!</span></span>`;
// satu batang: bahu kiri bulat, bucu kanan tajam, condong 14.3 darjah
const k = .2554;
const bar = (xr, t, b, w, r = w * .6, r2 = w * .4, R = w * .6) => {
  const xl = xr - w, h = b - t, a = .777 * r, c = xl - k * h, e = 1.287 * r2, cr = xr - k * h, f = .777 * R;
  return `M${xr} ${t}H${xl + a}A${r} ${r} 0 0 0 ${xl - a * .2472} ${t + a * .969}L${c + e * .2472} ${b - e * .969}A${r2} ${r2} 0 0 0 ${c + e} ${b}H${cr - f}A${R} ${R} 0 0 0 ${cr + f * .2472} ${b - f * .969}Z`;
};
const svg = (w, h, body, st = '') => `<svg style="position:absolute;width:${w}px;height:${h}px;${st}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;

// ---------- halaman ----------
const pages = [];
const page = (html, { bg = W, fg = K, foot = true, num = '' } = {}) => pages.push({ html, bg, fg, foot, num });
const at = (x, y, w, html, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${st}">${html}</div>`;
const head = (t, p = '', w = 400) => at(80, 76, w, `<h2>${t}</h2>${p ? `<div class="lead">${p}</div>` : ''}`);

// 1 kulit
page(`${svg(1600, 900, P(WP, W, 'transform="translate(300 -330) scale(1.55)"'))}
${at(80, 76, 420, lock(64, W, G, W))}
${at(80, 520, 520, `<h1>Panduan<br>Jenama</h1><p style="margin-top:26px;font-size:24px">Edisi pertama, Januari 2027</p>`)}`, { bg: G, fg: W, foot: false });

// 2 kandungan
const toc = [['Jenama', [['Siapa Wajom', 3], ['Suara Wajom', 4]]], ['Logo', [['Makna logo', 5], ['Binaan', 6], ['Susunan', 7], ['Ruang dan saiz', 8], ['Versi warna', 9], ['Salah guna', 10]]], ['Sistem visual', [['Warna utama', 11], ['Warna sokongan', 12], ['Keterbacaan', 13], ['Tipografi', 14], ['Skala teks', 15], ['Bahasa bentuk', 16], ['Komposisi', 17], ['Fotografi', 18]]], ['Penggunaan', [['Media sosial', 19], ['Email marketing', 20], ['Jenis email', 21], ['Poster', 22], ['Jenis poster', 23], ['Produk dan web', 24], ['Kelas dan cetakan', 25], ['Senarai semak', 26]]]];
page(`${head('Kandungan', 'Logo Wajom ialah titik mula. Warna, bentuk dan susun atur dalam panduan ini semuanya diambil daripadanya.')}
${toc.map(([t, i], n) => at(600 + (n % 2) * 480, n < 2 ? 84 : 440, 400, `<h3>${t}</h3><div class="toc">${i.map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join('')}</div>`)).join('')}`);

// 3 siapa
page(`${at(80, 76, 1120, `<h1 style="font-size:96px">Leader sepatutnya memimpin, bukan menjadi admin.</h1>`)}
${at(80, 560, 420, `<h3>Apa kami buat</h3><p>Wajom ialah platform automasi WhatsApp. Ia menghantar follow-up, menjawab prospek dan menyalin sistem leader kepada seluruh team.</p>`)}
${at(590, 560, 420, `<h3>Untuk siapa</h3><p>Top leader di Malaysia dalam MLM, hartanah, insurans dan pelaburan emas, yang teamnya membesar lebih cepat daripada masa mereka.</p>`)}
${at(1100, 560, 420, `<h3>Apa yang kami janjikan</h3><p>Masa. Kerja berulang berjalan sendiri, supaya leader boleh fokus kepada strategi, coaching dan orang.</p>`)}`, { bg: D, fg: W });

// 4 suara
const say = [['Tutup laptop. Follow-up jalan sendiri.', 'Revolusikan ekosistem komunikasi anda dengan AI termaju.'], ['Dalam 15 minit anda sudah boleh mula.', 'Proses onboarding yang pantas dan lancar tanpa kompromi!!!'], ['Nombor belum disambung. Imbas kod QR sekali lagi.', 'Maaf, ralat tidak dijangka telah berlaku.']];
page(`${head('Suara Wajom', 'Bercakap seperti leader yang berpengalaman: terus, tenang dan berguna.')}
${at(80, 470, 380, `<ul><li>Ayat pendek, satu idea</li><li>Guna “anda”, bukan “korang”</li><li>Istilah harian seperti follow-up, team dan leader dikekalkan</li><li>Angka hanya jika boleh dibuktikan</li></ul>`)}
${at(600, 84, 440, '<h3>Tulis begini</h3>')}${at(1090, 84, 430, '<h3>Bukan begini</h3>')}
${say.map(([a, b], i) => at(600, 150 + i * 218, 440, `<div class="bub" style="background:${G};color:#fff">${a}</div>`) + at(1090, 150 + i * 218, 430, `<div class="nob">${b}</div>`)).join('')}`);

// 5 makna
page(`${svg(900, 900, P('M0 0H900V900H0Z', M), 'left:700px;top:0')}${mark(620, G, W, 'position:absolute;left:840px;top:140px')}
${head('Satu logo, tiga makna', '', 520)}
${at(80, 300, 480, `<h3>Gelembung chat</h3><p>Tempat kerja Wajom berlaku: perbualan WhatsApp.</p><h3 style="margin-top:34px">Huruf W</h3><p>Tiga batang bersambung di tapak menjadi huruf pertama nama kita.</p><h3 style="margin-top:34px">Carta yang menaik</h3><p>Setiap batang lebih tinggi daripada yang sebelumnya. Team bertambah, hasil bertambah.</p>`)}`);

// 6 binaan
const gl = (x1, y1, x2, y2, c = D) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="10 8"/>`;
const tx = (x, y, t, a = 'start') => `<text x="${x}" y="${y}" font-size="28" font-weight="600" fill="${D}" text-anchor="${a}">${t}</text>`;
page(`${head('Binaan', 'Jangan lukis semula logo. Ukuran ini diberi supaya bentuk baharu boleh mengikut geometri yang sama.')}
<svg style="position:absolute;left:600px;top:50px;width:940px;height:790px" viewBox="-60 -40 1410 1185">
<path d="${BUB}" fill="${M}"/><path d="${WP}" fill="${G}"/>
${gl(443, 426, 1150, 426)}${gl(644, 347, 1150, 347)}${gl(849, 252, 1150, 252)}${gl(340, 827, 1150, 827)}
${tx(1165, 262, '1.43')}${tx(1165, 357, '1.20')}${tx(1165, 436, '1.00')}${tx(1165, 837, 'tapak')}
${gl(702, 827, 909, 17)}${gl(702, 827, 702, 17)}<path d="M702 130A697 697 0 0 1 874 152" fill="none" stroke="${D}" stroke-width="4"/>${tx(716, 105, '14.3°')}
</svg>
${at(80, 450, 400, `<dl><dt>Condong</dt><dd>14.3° dari garis tegak</dd><dt>Ketinggian batang</dt><dd>1.00, 1.20 dan 1.43</dd><dt>Bahu kiri</dt><dd>Bulat, jejari 1/12 lebar logo</dd><dt>Bucu kanan</dt><dd>Tajam, tidak dibulatkan</dd></dl>`)}`);

// 7 susunan
page(`${svg(1600, 900, P('M560 0H1600V450H560Z', M) + P('M560 450H1080V900H560Z', G) + P('M1080 450H1600V900H1080Z', D))}
${head('Susunan', 'Tiga susunan rasmi. Pilih ikut ruang yang ada, bukan ikut selera.')}
${at(80, 360, 400, `<h3>Mendatar</h3><p>Pilihan pertama: laman web, dokumen, kad nama.</p><h3 style="margin-top:26px">Ikon</h3><p>Ruang segi empat sama: gambar profil, favicon, app.</p><h3 style="margin-top:26px">Huruf W sahaja</h3><p>Grafik besar atau corak, apabila logo penuh sudah kelihatan di tempat lain.</p>`)}
<div class="ctr" style="left:560px;top:0;width:1040px;height:450px">${lock(190)}</div>
<div class="ctr" style="left:560px;top:450px;width:520px;height:450px">${mark(230, W, G)}</div>
<div class="ctr" style="left:1080px;top:450px;width:520px;height:450px">${wOnly(220, W)}</div>
`, { num: W });
// 8 ruang dan saiz
page(`${head('Ruang dan saiz', 'Beri logo ruang bernafas. Tiada teks, tepi atau grafik lain boleh masuk ke dalam kawasan ini.')}
${at(600, 84, 920, `<div style="position:relative;display:inline-block;padding:44px;line-height:0;background:${M}"><div style="background:#fff;padding:0;display:inline-block;line-height:0">${lock(220)}</div><i class="xx" style="left:0;top:0">x</i><i class="xx" style="right:0;top:0">x</i><i class="xx" style="left:0;bottom:0">x</i><i class="xx" style="right:0;bottom:0">x</i></div>`)}
${at(80, 400, 400, `<h3>Ruang kosong</h3><p>x bersamaan 1/5 tinggi ikon, di semua sisi. Lebih luas sentiasa lebih baik.</p>`)}
${at(600, 520, 260, `<div class="base">${lock(24)}</div><h3>Mendatar</h3><p>Minimum tinggi 24 px di skrin, 8 mm dalam cetakan</p>`)}
${at(920, 520, 260, `<div class="base">${mark(16)}</div><h3>Ikon</h3><p>Minimum 16 px di skrin, 6 mm dalam cetakan</p>`)}
${at(1240, 520, 280, `<div class="base">${mark(64)}</div><h3>Gambar profil</h3><p>Ikon 70% daripada lebar bingkai, supaya ekornya tidak terpotong</p>`)}`);

// 9 versi warna
const v = [[W, lock(120), 'Warna penuh di atas putih. Pilihan pertama.', K], [G, lock(120, W, G, W), 'Putih di atas Hijau Wajom.', W], [K, lock(120, G, W, W), 'Warna penuh dengan nama putih di atas Obsidian.', W], [W, lock(120, K, W, K), 'Hitam sahaja, untuk cop atau cetakan satu warna.', K]];
page(`${v.map(([b, l, t, c], i) => `<div style="position:absolute;left:${(i % 2) * 800}px;top:${i < 2 ? 150 : 525}px;width:800px;height:375px;background:${b};color:${c};${b === W ? 'box-shadow:inset 0 0 0 1px #d5e4de' : ''}"><div class="ctr" style="inset:0 0 50px 0">${l}</div><p style="position:absolute;left:80px;bottom:${i < 2 ? 24 : 62}px;${b === G ? "font-size:24px" : ""}">${t}</p></div>`).join('')}${at(80, 50, 900, '<h2>Versi warna</h2>')}`, { foot: false });

// 10 salah guna
const g1 = `<svg viewBox="0 0 1080 1080" style="width:130px;height:130px"><defs><linearGradient id="gr" x2="1" y2="1"><stop stop-color="#4EC294"/><stop offset="1" stop-color="#1E4ED8"/></linearGradient></defs><path d="${BUB}" fill="url(#gr)"/><path d="${WP}" fill="#fff"/></svg>`;
const bad = [[mark(130, '#E07A1F'), 'Tukar warna'], [`<div style="transform:scale(1.45,.8)">${mark(120)}</div>`, 'Regang atau mampatkan'], [`<div style="transform:rotate(28deg)">${mark(130)}</div>`, 'Putar'], [g1, 'Letak gradien'], [`<svg viewBox="-150 -150 1380 1380" style="width:170px;height:170px"><path d="${BUB}" fill="${G}" opacity=".16" transform="translate(-95 -95) scale(1.18)"/><path d="${BUB}" fill="${G}" opacity=".22" transform="translate(-50 -50) scale(1.09)"/><path d="${BUB}" fill="${G}"/><path d="${WP}" fill="#fff"/></svg>`, 'Tambah glow atau bayang'], [`<svg viewBox="0 0 1080 1080" style="width:130px;height:130px"><circle cx="540" cy="540" r="540" fill="${G}"/><path d="${WP}" fill="#fff"/></svg>`, 'Buang ekor gelembung'], [`<div style="width:130px;height:130px;border-radius:50%;background:${G};color:#fff;font:700 84px/130px Hanken;text-align:center">W</div>`, 'Ganti W dengan huruf biasa'], [`<div style="background:#3f9e6f;width:100%;height:100%;display:flex;align-items:center;justify-content:center">${mark(130)}</div>`, 'Guna atas latar yang hampir sama']];
page(`${head('Salah guna', 'Logo sentiasa digunakan seperti fail asal. Jika ia tidak sesuai dengan reka letak, ubah reka letaknya.', 380)}
${bad.map(([h, t], i) => at(560 + (i % 4) * 245, 84 + (i > 3 ? 378 : 0), 225, `<div class="badbox">${h}</div><p style="margin-top:14px">${t}</p>`)).join('')}`);

// 11 warna utama
const sp = (n, h, r, c, o = '') => `<h3 style="font-size:34px">${n}</h3><p>${h}<br>RGB ${r}<br>CMYK ${c}</p>${o}`;
page(`${svg(1600, 900, P('M0 0H1600V900H0Z', G) + P(bar(1250, 260, 1100, 400), D) + P(bar(1700, 60, 1100, 400), W))}
<div class="ong" style="color:#fff">${head('Hijau Wajom<br>datang dahulu', 'Warna ini diambil terus daripada logo. Ia ialah warna pertama yang orang nampak dan ingat.', 520)}
${at(80, 620, 420, `<h3 style="font-size:34px">Hijau Wajom</h3><p class="big">#189F77<br>RGB 24, 159, 119<br>CMYK 78, 6, 63, 3</p>`)}
${at(872, 560, 285, `<h3 style="font-size:34px">Hijau Dalam</h3><p class="big">#0C5F48<br>RGB 12, 95, 72<br>CMYK 86, 25, 71, 33</p>`)}</div>
${at(1312, 560, 260, `<h3 style="font-size:34px">Putih</h3><p class="big">#FFFFFF<br>RGB 255, 255, 255<br>CMYK 0, 0, 0, 0</p>`)}`, { foot: false });

// 12 sokongan
const sup = [['Hijau Cerah', L, '78, 194, 148', '58, 1, 49, 0', 'Teks dan status di atas latar gelap', K], ['Embun', M, '230, 244, 239', '8, 2, 5, 0', 'Latar panel dan bahagian tenang', K], ['Obsidian', K, '10, 15, 13', '75, 68, 66, 80', 'Teks utama dan mod gelap', W], ['Emas', GOLD, '212, 175, 55', '5, 20, 92, 10', 'Butang beli dan harga sahaja', K], ['Ruby', RUBY, '194, 84, 80', '10, 77, 63, 5', 'Ralat dan keadaan “sebelum”', W]];
page(`${head('Warna sokongan', 'Membantu hijau, tidak bersaing dengannya.')}
${sup.map(([n, h, r, c, u, f], i) => { const t = 300 - i * 0, X0 = 80 + i * 290; return at(X0, 300, 270, `<div style="height:190px;background:${h};border-radius:70px 0 0 0"></div><h3 style="margin-top:20px">${n}</h3><p>${h}<br>RGB ${r}<br>CMYK ${c}</p><p style="margin-top:12px;color:${D};font-weight:600">${u}</p>`); }).join('')}
${at(600, 84, 920, `<div style="display:flex;height:84px;font-weight:600;font-size:18px"><div class="rt" style="width:50%;box-shadow:inset 0 0 0 1px #d5e4de">Putih dan Embun 50%</div><div class="rt" style="width:30%;background:${G};color:#fff;font-size:20px;font-weight:700">Hijau 30%</div><div class="rt" style="width:15%;background:${K};color:#fff">Obsidian 15%</div><div style="width:5%;background:${GOLD}"></div></div><p style="margin-top:14px">Nisbah panduan untuk satu reka letak. Baki 5% untuk Emas atau Ruby, jika perlu.</p>`)}
${at(80, 775, 1000, `<p style="font-size:17px">Nilai CMYK ialah anggaran penukaran. Minta cetakan percubaan sebelum kerja cetak besar.</p>`)}`);

// 13 keterbacaan
const ct = [[G, W, 'Hijau Wajom', '3.3', 'Juga sebaliknya. Hanya teks 24 px ke atas, atau tebal 19 px ke atas', 0], [W, D, 'Putih', '7.7', 'Semua saiz teks', 1], [D, M, 'Hijau Dalam', '6.8', 'Semua saiz teks', 1], [L, K, 'Hijau Cerah', '8.7', 'Semua saiz teks', 1], [K, G, 'Obsidian', '5.8', 'Semua saiz teks', 1], [K, GOLD, 'Obsidian', '9.2', 'Semua saiz teks', 1]];
const nm = { [W]: 'Putih', [D]: 'Hijau Dalam', [M]: 'Embun', [K]: 'Obsidian', [G]: 'Hijau Wajom', [GOLD]: 'Emas' };
page(`${head('Keterbacaan', 'Hijau Wajom kuat sebagai bidang dan tajuk, tetapi terlalu cerah untuk teks kecil di atas putih. Guna Hijau Dalam untuk teks kecil.')}
${ct.map(([f, b, n, c, u, ok], i) => at(600 + (i % 3) * 315, i < 3 ? 84 : 458, 290, `<div style="height:200px;background:${b};color:${f};${b === W ? 'box-shadow:inset 0 0 0 1px #d5e4de;' : ''}display:flex;align-items:flex-end;justify-content:space-between;padding:20px 24px"><span style="font:700 92px/.9 Bricolage;letter-spacing:-.03em">Aa</span><span style="font-size:26px;font-weight:700">${c}:1</span></div><h3 style="margin-top:16px">${n} atas ${nm[b]}</h3><p>${u}</p>`)).join('')}`);

// 14 tipografi
page(`${svg(800, 900, P('M0 0H800V900H0Z', G), 'left:0;top:0')}
<div style="color:#fff">${at(80, 76, 640, '<h2>Bricolage Grotesque</h2><p style="font-size:24px;margin-top:10px">Untuk tajuk, angka besar dan harga</p>')}
${at(66, 210, 700, '<div style="font:700 400px/.9 Bricolage;letter-spacing:-.05em">Wj</div>')}
${at(80, 690, 640, '<p style="font:600 30px/1.35 Bricolage">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 RM %</p>')}</div>
${at(880, 76, 640, `<h2 style="font-family:Hanken;letter-spacing:-.02em">Hanken Grotesk</h2><p style="font-size:24px;margin-top:10px">Untuk teks, butang, label dan nama dalam logo</p>`)}
${at(880, 250, 620, `<p style="font-size:34px;line-height:1.4">Lepas setting sekali, Wajom hantar follow-up kepada setiap prospek, walaupun laptop anda tertutup.</p><p style="font-size:22px;margin-top:30px">Regular 400 untuk teks biasa<br><b style="font-weight:600">SemiBold 600 untuk butang dan subtajuk</b><br><b>Bold 700 untuk nama Wajom! dalam logo</b></p>`)}
${at(880, 690, 640, '<p style="font-size:28px;line-height:1.45;font-weight:500">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 RM %</p>')}`, { foot: false });

// 15 skala
const sc = [['Tajuk utama', 'Bricolage 700, jarak baris 1.0, jarak huruf -3%', 'font:700 84px/1 Bricolage;letter-spacing:-.03em', 'Tutup laptop.'], ['Tajuk bahagian', 'Bricolage 700, jarak baris 1.1, jarak huruf -2.5%', 'font:700 50px/1.1 Bricolage;letter-spacing:-.025em', 'Satu sistem untuk seluruh team'], ['Subtajuk', 'Hanken 600, jarak baris 1.3', 'font:600 28px/1.3 Hanken', 'Follow-up automatik, 24 jam sehari'], ['Teks', 'Hanken 400, jarak baris 1.55', 'font:400 21px/1.55 Hanken', 'Hantar content follow-up kepada prospek dan team tanpa perlu setting setiap hari. Semua berjalan ikut jadual yang anda tetapkan.'], ['Kapsyen', 'Hanken 500, jarak baris 1.4', 'font:500 17px/1.4 Hanken', 'Dihantar 9:00 pagi, Isnin']];
let y = 84; const hs = [120, 140, 80, 110, 80];
page(`${head('Skala teks', 'Lima aras sudah mencukupi. Jarakkan saiz dengan jelas supaya mata tahu apa yang perlu dibaca dahulu.')}
${at(80, 440, 380, `<ul><li>Rata kiri, kecuali kad kecil</li><li>Huruf besar hanya di awal ayat</li><li>Satu warna bagi setiap tajuk</li><li>Maksimum 70 aksara sebaris</li></ul>`)}
${sc.map(([n, d, s, t], i) => { const r = at(600, y, 200, `<p style="font-weight:600">${n}</p><p style="font-size:16px">${d}</p>`) + at(840, y - 4, 690, `<div style="${s}">${t}</div>`); y += hs[i] + 28; return r; }).join('')}`);

// 16 bentuk
page(`${head('Bahasa bentuk', 'Tiga bentuk, semuanya daripada logo. Jika sesuatu bentuk tidak boleh dikesan kembali kepada logo, jangan guna.', 1100)}
${svg(1440, 400, P(bar(422, 150, 400, 105), G) + P(bar(280, 210, 400, 105), G) + P(bar(140, 260, 400, 105), G) + `<g transform="translate(500)">${P(bar(360, 20, 400, 250, 130, 90, 150), D)}</g><g transform="translate(1010 20) scale(.35)">${P(BUB, L)}</g>`, 'left:80px;top:255px')}
${at(80, 690, 400, '<h3>Langkah</h3><p>Batang yang menaik dari kiri ke kanan. Untuk kemajuan, tahap dan carta.</p>')}
${at(580, 690, 400, '<h3>Batang</h3><p>Bahu bulat, bucu tajam, condong 14.3°. Untuk bingkai gambar dan panel.</p>')}
${at(1090, 690, 400, '<h3>Gelembung</h3><p>Ekor di kiri bawah. Untuk petikan, mesej dan ikon.</p>')}`);

// 17 komposisi
const cmp = (i, body, t, d) => `<svg style="position:absolute;left:${600 + i * 315}px;top:84px;width:290px;height:420px" viewBox="0 0 290 420"><clipPath id="c${i}"><rect width="290" height="420"/></clipPath><g clip-path="url(#c${i})">${body}</g></svg>` + at(600 + i * 315, 530, 280, `<h3>${t}</h3><p>${d}</p>`);
page(`${head('Komposisi', 'Bentuk logo digunakan besar dan rata. Satu idea bagi setiap reka letak, dengan ruang kosong yang banyak.')}
${at(80, 440, 380, `<ul><li>Warna rata, tanpa gradien atau glow</li><li>Batang naik ke kanan, tidak pernah menurun</li><li>Maksimum tiga batang dalam satu susunan</li><li>Jangan potong logo penuh, hanya huruf W</li></ul>`)}
${cmp(0, `<rect width="290" height="420" fill="${G}"/><path d="${WP}" fill="#fff" transform="translate(-130 -60) scale(.62)"/>`, 'Potong besar', 'Huruf W keluar dari tepi bingkai. Untuk kulit dan poster.')}
${cmp(1, `<rect width="290" height="420" fill="${M}"/>${P(bar(130, 270, 470, 85), L)}${P(bar(228, 190, 470, 85), G)}${P(bar(326, 90, 470, 85), D)}`, 'Langkah', 'Tiga hijau, tiga ketinggian. Untuk data, pelan dan kemajuan.')}
${cmp(2, `<rect width="290" height="420" fill="${K}"/><g transform="translate(43 105) scale(.19)"><path d="${BUB}" fill="${G}"/></g>`, 'Satu mesej', 'Satu gelembung di tengah ruang gelap. Untuk petikan dan pengumuman.')}`);

// 18 foto
const cut = (id, d, bg, n, x, y, w, h) => `${P(d, bg)}<clipPath id="${id}"><path d="${d}"/></clipPath><image clip-path="url(#${id})" href="photos/hamizah-hamdan-${n}.png" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
page(`${svg(1600, 900, cut('f1', bar(1000, 110, 810, 390, 150, 120, 190), G, 1, 566, 165, 348, 645) + cut('f2', bar(1640, 250, 810, 590, 170, 130, 220), M, 2, 945, 378, 584, 432))}
${head('Fotografi', 'Tunjukkan leader, bukan teknologi.', 420)}
${at(80, 300, 375, `<h3>Cari</h3><ul><li>Orang sebenar di sebalik Wajom, semasa mengajar atau bekerja</li><li>Wajah yang yakin dan mesra</li><li>Latar dipotong bersih, diganti warna rata jenama</li></ul><h3 style="margin-top:30px">Elak</h3><ul><li>Robot, otak digital, litar bercahaya</li><li>Skrin dengan jenama lain</li><li>Muka peserta kelas tanpa kebenaran</li></ul>`)}
${at(1130, 130, 390, '<h3>Hamizah Hamdan</h3><p>Potret rujukan untuk bahan Wajom</p>')}`);

// 19 sosial
page(`${svg(1600, 900, P('M0 0H1600V900H0Z', M))}${head('Media sosial', 'Satu mesej setiap post. Logo di satu penjuru, tidak perlu besar.')}
${at(80, 420, 380, `<div style="display:flex;gap:20px;align-items:center;background:#fff;padding:22px;border-radius:0"><div style="width:96px;height:96px;border-radius:50%;background:${M};display:flex;align-items:center;justify-content:center;flex:none">${mark(67)}</div><div><h3 style="margin:0">Wajom</h3><p>Automasi WhatsApp untuk top leader</p></div></div><p style="margin-top:16px">Gambar profil: ikon warna penuh di atas Embun atau putih.</p>`)}
<div class="post" style="left:600px;top:84px;width:440px;height:550px;background:${G};color:#fff">${svg(440, 550, P(WP, D, 'transform="translate(-150 190) scale(.72)"'))}<div style="position:absolute;left:36px;top:112px;width:370px;font:700 58px/1 Bricolage;letter-spacing:-.03em">Tutup laptop. <span style="white-space:nowrap">Follow-up</span> jalan sendiri.</div><div style="position:absolute;left:36px;top:34px">${lock(44, W, G, W)}</div></div>
<div class="post" style="left:1080px;top:84px;width:440px;height:550px;background:#fff">${svg(440, 550, cut('f3', bar(490, 262, 640, 370, 130, 120, 160), G, 1, 185, 270, 258, 478))}<div style="position:absolute;left:36px;top:108px;width:380px;font:700 42px/1.05 Bricolage;letter-spacing:-.03em;color:${D}">10 prospek atau 10,000. Beban kerja sama.</div><div style="position:absolute;left:36px;top:34px">${lock(44)}</div></div>
${at(600, 660, 440, '<h3>Post mesej</h3><p>Hijau penuh, huruf W terpotong sebagai latar</p>')}${at(1080, 660, 440, '<h3>Post gambar</h3><p>Gambar dalam bentuk batang, tajuk Hijau Dalam</p>')}`);

const btn = (t, b, c, x = '') => `<span class="btn" style="background:${b};color:${c};${x}">${t}</span>`;
// 20-21 email marketing
const T = (x, yy, w, size, html, col = W, extra = '') => at(x, yy, w, html, `font:700 ${size}px/1.02 Bricolage;letter-spacing:-.03em;color:${col};${extra}`);
const B = (x, yy, w, size, html, col = K, extra = '') => at(x, yy, w, html, `font-size:${size}px;line-height:1.45;color:${col};${extra}`);
const box = (x, yy, w, h, bg, body, extra = '') => `<div class="post" style="left:${x}px;top:${yy}px;width:${w}px;height:${h}px;background:${bg};${extra}">${body}</div>`;
const sb = (t, b, c) => `<span class="btn" style="background:${b};color:${c};font-size:16px;padding:10px 20px">${t}</span>`;
const note = (yy, t, d) => `<div style="position:absolute;left:1085px;top:${yy + 15}px;width:45px;height:2px;background:${D}"></div>` + at(1150, yy, 370, `<h3 style="margin-bottom:2px">${t}</h3><p>${d}</p>`);
page(`${svg(1600, 900, P('M0 0H1600V900H0Z', M))}${head('Email marketing', 'Satu email, satu mesej, satu butang. Pembaca patut faham tujuannya sebelum skrol.')}
${at(80, 400, 385, `<h3>Subjek</h3><p>Bawah 45 aksara. Sebut manfaat atau tindakan, tanpa huruf besar penuh.</p><div style="background:#fff;padding:18px 20px;margin-top:18px"><p style="font-weight:600">Follow-up jalan walaupun anda tidur</p><p style="font-size:17px">Setting sekali, Wajom hantar ikut jadual.</p></div><p style="margin-top:18px">Baris kedua ialah preheader. Ia menyambung subjek, bukan mengulanginya.</p>`)}
${box(600, 60, 470, 770, W, `
<div style="position:absolute;left:32px;top:22px">${lock(34)}</div>
${box(0, 78, 470, 262, G, `${svg(470, 262, P(bar(402, 168, 440, 86), D) + P(bar(520, 84, 440, 86), W))}${T(32, 32, 300, 42, 'Tutup laptop.<br>Follow-up<br>jalan sendiri.')}`)}
${B(32, 364, 406, 19, 'Salam [nama],')}
${B(32, 402, 406, 19, 'Setting kempen anda sekali. Wajom menghantar follow-up kepada setiap prospek ikut jadual, walaupun laptop tertutup.')}
${at(32, 510, 300, btn('Mula sekarang', D, W))}
${B(32, 582, 406, 19, 'Ada soalan? Balas sahaja email ini.<br>Team Wajom')}
${box(0, 660, 470, 110, M, B(32, 18, 406, 14, 'RAEDLAB ENTERPRISE (CT0164271-U)<br>Kota Tinggi, Johor, Malaysia<br><u>Berhenti melanggan</u>', K), 'box-shadow:inset 0 0 0 1px #d5e4de')}`)}
${note(72, 'Logo', 'Kiri atas, tinggi 34 px, di atas putih')}
${note(190, 'Hero', 'Hijau rata, tajuk 42 px, bentuk langkah di kanan. Maksimum 1/3 tinggi email')}
${note(405, 'Isi', 'Hanken 19 px, 16 px ke atas di telefon. Maksimum tiga perenggan pendek')}
${note(522, 'Satu butang', 'Hijau Dalam. Emas jika butang itu terus ke pembayaran')}
${note(684, 'Kaki email', 'Nama syarikat, alamat dan pautan berhenti melanggan wajib ada')}`);

const em = (i, body, t, d) => box(600 + i * 315, 84, 290, 480, W, body, 'box-shadow:inset 0 0 0 1px #d5e4de') + at(600 + i * 315, 584, 285, `<h3>${t}</h3><p>${d}</p>`);
const row = (a, b) => `<div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid #d5e4de"><span>${a}</span><b style="font-weight:600">${b}</b></div>`;
page(`${head('Tiga jenis email', 'Kekuatan warna mengikut tujuan. Promosi paling kuat, transaksi paling tenang.')}
${at(80, 400, 390, `<h3>Supaya sampai dan terbaca</h3><ul><li>Lebar 600 px, satu lajur</li><li>Logo sebagai PNG, bukan SVG</li><li>Arial sebagai font gantian, kerana banyak aplikasi email tidak memuatkan font web</li><li>Tajuk dan butang ialah teks HTML, bukan gambar</li><li>Setiap gambar ada teks alt</li><li>Hantar kepada yang bersetuju menerima sahaja</li></ul>`)}
${em(0, `<div style="position:absolute;left:22px;top:18px">${lock(26)}</div>${box(0, 60, 290, 230, G, `${svg(290, 230, `<image href="photos/hamizah-hamdan-1.png" x="140" y="48" width="160" height="296"/>`)}${T(22, 24, 150, 30, 'Belajar setting AI secara live')}`)}${B(22, 308, 246, 16, 'Kelas Zoom dua jam, terus praktik dalam akaun anda.')}${at(22, 388, 240, sb('Daftar, RM30', GOLD, K))}`, 'Promosi', 'Kelas, pelan dan tawaran. Hero hijau penuh, boleh guna potret.')}
${em(1, `<div style="position:absolute;left:22px;top:18px">${lock(26)}</div>${T(22, 78, 246, 30, 'Sambungkan nombor pertama anda', D)}<div style="position:absolute;left:22px;top:192px;width:246px;background:${M};padding:16px 18px;font-size:16px;line-height:1.45;border-radius:22px 22px 22px 0">Buka dashboard, tekan sambung nombor, kemudian imbas kod QR dengan telefon.</div>${B(22, 318, 246, 16, 'Selepas itu, anda boleh cipta kempen pertama.')}${at(22, 388, 240, sb('Lihat tutorial', D, W))}`, 'Panduan', 'Tip dan tutorial. Latar putih, gelembung Embun, satu langkah setiap email.')}
${em(2, `<div style="position:absolute;left:22px;top:18px">${lock(26)}</div>${T(22, 78, 246, 30, 'Pembayaran anda diterima', K)}${B(22, 160, 246, 16, row('Pesanan', '[no. pesanan]') + row('Kelas', 'Agent AI') + row('Jumlah', 'RM30.00') + row('Status', 'Lulus'))}${at(22, 388, 240, sb('Masuk group kelas', D, W))}`, 'Transaksi', 'Resit dan akses. Tiada hero dan tiada promosi. Fakta dahulu, kemudian langkah seterusnya.')}`);

// 22-23 poster
const qr = (x, yy, s, f = 15) => `<div style="position:absolute;left:${x}px;top:${yy}px;width:${s}px;height:${s}px;background:#fff;color:${K};display:flex;align-items:center;justify-content:center;text-align:center;font-size:${f}px;line-height:1.2;font-weight:600">Kod<br>QR</div>`;
const pn = (yy, t, d) => `<div style="position:absolute;left:1120px;top:${yy + 15}px;width:45px;height:2px;background:${D}"></div>` + at(1185, yy, 335, `<h3 style="margin-bottom:2px">${t}</h3><p>${d}</p>`);
page(`${head('Poster', 'Orang membaca poster sambil berjalan. Tajuk dahulu, kemudian satu gambar, kemudian butiran.')}
${at(80, 400, 390, `<h3>Ujian tiga saat</h3><p>Lihat poster dari jarak tiga meter selama tiga saat. Jika tajuk dan tindakannya tidak jelas, buang sesuatu.</p><h3 style="margin-top:28px">Fail cetakan</h3><ul><li>A3 atau A2, nisbah 1:1.41</li><li>Bleed 3 mm di setiap sisi</li><li>CMYK, gambar 300 dpi pada saiz sebenar</li><li>Logo daripada fail vektor</li></ul>`)}
${box(580, 60, 530, 749, G, `
${svg(530, 749, `<path d="${bar(545, 345, 900, 430, 130)}" fill="${M}"/><image href="photos/hamizah-hamdan-2.png" x="116" y="352" width="406" height="301"/><rect y="612" width="530" height="137" fill="${D}"/>`)}
<div style="position:absolute;left:44px;top:42px">${lock(54, W, G, W)}</div>
${T(44, 124, 450, 62, 'Tutup laptop. <span style="white-space:nowrap">Follow-up</span> jalan sendiri.')}
${B(44, 637, 320, 23, '<b style="font-weight:600">Belajar setting secara live</b><br>wajom.co', W)}${qr(410, 629, 76)}
${svg(530, 749, `<rect x="36" y="36" width="458" height="677" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="7 7" opacity=".75"/>`)}`)}
${pn(72, 'Logo', 'Kiri atas, lebar kira-kira 1/3 poster')}
${pn(200, 'Tajuk', 'Maksimum tujuh perkataan. Saiz huruf sekurang-kurangnya 1/12 tinggi poster')}
${pn(420, 'Satu gambar', 'Potret dalam bentuk batang, di kanan bawah')}
${pn(570, 'Margin', 'Teks dan logo kekal dalam garis putus, 1/12 lebar poster dari tepi')}
${pn(690, 'Tindakan', 'Satu kod QR, sekurang-kurangnya 3 cm pada A3, dengan alamat web di sebelahnya')}`);

const po = (i, bg, body, t, d) => box(600 + i * 315, 84, 290, 410, bg, body, bg === W ? 'box-shadow:inset 0 0 0 1px #d5e4de' : '') + at(600 + i * 315, 514, 285, `<h3>${t}</h3><p>${d}</p>`);
page(`${head('Tiga jenis poster', 'Pilih ikut apa yang paling penting: mesej, orang atau butiran.')}
${at(80, 400, 390, `<h3>Elak</h3><ul><li>Lebih daripada satu tajuk atau satu tindakan</li><li>Senarai semua ciri produk</li><li>Gambar stok, robot dan latar bercahaya</li><li>Teks putih kecil di atas Hijau Wajom</li><li>Logo WhatsApp seolah-olah rakan rasmi</li></ul>`)}
${po(0, W, `${svg(290, 410, P(WP, G, 'transform="translate(-150 -50) scale(.8)"'))}<div style="position:absolute;left:24px;top:22px">${lock(30)}</div>${T(24, 76, 250, 36, '24 jam sehari, tanpa menaip.', D)}`, 'Mesej', 'Tajuk dan huruf W besar. Untuk jenama dan pelancaran.')}
${po(1, G, `${svg(290, 410, P(bar(330, 150, 620, 250, 90), D) + `<image href="photos/hamizah-hamdan-1.png" x="92" y="146" width="200" height="371"/>`)}<div style="position:absolute;left:24px;top:22px">${lock(30, W, G, W)}</div>${T(24, 72, 250, 34, 'Jumpa Hamizah Hamdan')}`, 'Orang', 'Potret besar, tajuk pendek. Untuk penceramah dan testimoni.')}
${po(2, D, `${svg(290, 410, P(bar(232, 66, 150, 44), G) + P(bar(290, 30, 150, 44), G), 'opacity:1')}<div style="position:absolute;left:24px;top:22px">${lock(30, W, D, W)}</div>${T(24, 172, 250, 31, 'Kelas Smart Campaign dan Agent AI')}${B(24, 282, 150, 16, '[Hari, tarikh]<br>[Masa]<br>Live di Zoom', W)}${at(24, 362, 120, 'RM30', `font:700 28px/1 Bricolage;color:${GOLD}`)}${qr(196, 318, 68, 14)}`, 'Kelas', 'Butiran tersusun di bawah tajuk. Harga sahaja berwarna Emas.')}
${at(600, 660, 920, `<h3>Saiz lain daripada reka letak yang sama</h3><p>Story 1080 × 1920 px: kekalkan 250 px kosong di atas dan bawah. Bunting 2 × 6 kaki: letak tajuk dan logo di separuh atas, pada aras mata.</p>`)}`);

// 24 produk
page(`${head('Produk dan web', 'Hijau untuk tindakan harian. Emas disimpan untuk saat pengguna membayar.')}
${at(80, 400, 420, `<div style="display:grid;grid-template-columns:auto 1fr;gap:18px 20px;align-items:center">${btn('Simpan', D, W)}<p>Tindakan utama</p>${btn('Batal', W, D, `box-shadow:inset 0 0 0 2px ${D}`)}<p>Tindakan kedua</p>${btn('Beli pelan', GOLD, K)}<p>Pembayaran sahaja</p></div><p style="margin-top:34px">Jika bahan lama masih memakai #379F76, tukar kepada Hijau Wajom #189F77.</p>`)}
<div style="position:absolute;left:600px;top:84px;width:920px;height:340px;background:#fff;box-shadow:inset 0 0 0 1px #d5e4de;overflow:hidden">${svg(920, 340, P(bar(740, 190, 460, 130), L) + P(bar(890, 110, 460, 130), G))}<div style="position:absolute;left:36px;top:26px">${lock(36)}</div><div style="position:absolute;left:36px;top:110px;width:520px"><div style="font:700 46px/1.05 Bricolage;letter-spacing:-.03em;white-space:nowrap">Tutup laptop.<br>Follow-up jalan sendiri.</div><div style="margin-top:26px">${btn('Mula sekarang', D, W)}</div></div></div>
<div style="position:absolute;left:600px;top:448px;width:920px;height:340px;background:${K};color:#fff;overflow:hidden">${svg(920, 340, P(bar(740, 190, 460, 130), D) + P(bar(890, 110, 460, 130), G))}<div style="position:absolute;left:36px;top:26px">${lock(36, G, W, W)}</div><div style="position:absolute;left:36px;top:110px;width:520px"><div style="font:700 46px/1.05 Bricolage;letter-spacing:-.03em;white-space:nowrap">Tutup laptop.<br>Follow-up jalan sendiri.</div><div style="margin-top:26px">${btn('Beli pelan', GOLD, K)}</div></div></div>`);

// 25 kelas cetakan
page(`${svg(1600, 900, P('M0 0H1600V900H0Z', M))}${head('Kelas dan cetakan', 'Di kelas Zoom dan majlis, logo mesti boleh dibaca dari belakang bilik dan dalam petak video yang kecil.')}
<div class="post" style="left:600px;top:84px;width:711px;height:400px;background:${G}">${svg(711, 400, P(bar(528, 230, 520, 150), D) + P(bar(720, 120, 520, 150), W))}<div style="position:absolute;left:36px;top:34px">${lock(76, W, G, W)}</div></div>
${at(1335, 84, 190, '<h3>Latar Zoom</h3><p>16:9. Logo di kiri atas, jauh daripada kepala peserta.</p>')}
<div class="post" style="left:600px;top:540px;width:343px;height:206px;background:#fff"><div style="position:absolute;left:24px;top:24px">${lock(34)}</div><div style="position:absolute;left:24px;bottom:22px;font-size:16px;line-height:1.4;color:${K}"><b style="font-size:19px;font-weight:600">Nama Penuh</b><br>Jawatan<br>support@wajom.co<br>+60 10-810 2455</div></div>
<div class="post" style="left:968px;top:540px;width:343px;height:206px;background:${D}">${svg(343, 206, P(WP, G, 'transform="translate(-20 -60) scale(.42)"'))}</div>
${at(1335, 540, 190, '<h3>Kad nama</h3><p>90 × 54 mm. Depan putih, belakang Hijau Dalam.</p>')}`);

// 26 semak
const ck = ['Logo daripada fail asal, tidak diubah', 'Ruang kosong sekurang-kurangnya x di semua sisi', 'Hijau yang digunakan ialah #189F77', 'Teks kecil boleh dibaca, kontras 4.5:1 ke atas', 'Hanya Bricolage Grotesque dan Hanken Grotesk', 'Bentuk condong dan naik ke kanan', 'Emas hanya pada harga atau butang beli', 'Ditulis “Wajom” dalam ayat, “Wajom!” hanya dalam logo'];
page(`${svg(1600, 900, P(bar(1290, 560, 1100, 210), D) + P(bar(1566, 420, 1100, 210), D) + P(bar(1847, 260, 1100, 210), D))}
${at(80, 76, 700, '<h1 style="font-size:84px">Sebelum hantar, semak lapan perkara ini.</h1>')}
${at(80, 410, 860, `<div class="ck">${ck.map(c => `<div>${mark(26, W, G)}<span>${c}</span></div>`).join('')}</div>`)}
${at(1080, 84, 440, `<h3>Ada soalan tentang jenama?</h3><p style="font-size:24px">support@wajom.co<br>+60 10-810 2455<br>wajom.co</p>`)}`, { bg: G, fg: W, foot: false });

const css = `@font-face{font-family:Bricolage;src:url(fonts/bricolage.woff2);font-weight:200 800}@font-face{font-family:Hanken;src:url(fonts/hanken.woff2);font-weight:100 900}
@page{size:1600px 900px;margin:0}*{box-sizing:border-box;margin:0}html{-webkit-print-color-adjust:exact}body{font:400 20px/1.5 Hanken;width:1600px}
section{position:relative;width:1600px;height:900px;overflow:hidden;break-after:page}section:last-child{break-after:auto}
h1{font:700 130px/.95 Bricolage;letter-spacing:-.035em;text-wrap:balance}h2{font:700 56px/1.02 Bricolage;letter-spacing:-.03em}h3{font:600 24px/1.3 Hanken;margin-bottom:6px}
.lead{font-size:23px;line-height:1.45;margin-top:22px}.mk{display:block;flex:none;overflow:visible}.lock{display:inline-flex;align-items:center}.lock span{font-family:Hanken;font-weight:700;letter-spacing:-.01em;line-height:1}
.ctr{position:absolute;display:flex;align-items:center;justify-content:center}.toc div{display:flex;justify-content:space-between;font-size:21px;line-height:1.72}
ul{padding:0;list-style:none}li{padding-left:24px;position:relative;margin-bottom:9px}li:before{content:"";position:absolute;left:3px;top:8px;width:7px;height:15px;background:${G};transform:skewX(-14.3deg);border-radius:4px 0 0 0}
dt{font-weight:600}dd{margin:0 0 14px}.bub{padding:28px 30px;font:600 28px/1.25 Hanken;border-radius:34px 34px 34px 0;}.nob{padding:28px 0;font-size:24px;line-height:1.35;color:#A8443F}
.xx{position:absolute;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:${L};font:600 22px Hanken}.base{height:84px;display:flex;align-items:flex-end;margin-bottom:20px}
.badbox{height:225px;background:#fff;box-shadow:inset 0 0 0 1px #d5e4de;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}.badbox:after{content:"";position:absolute;left:0;bottom:0;width:100%;height:5px;background:${RUBY}}
.ong .lead{font-size:26px}.big{font-size:24px}.rt{display:flex;align-items:center;padding:0 14px}.post{position:absolute;overflow:hidden}.btn{display:inline-block;justify-self:start;padding:13px 26px;border-radius:99px;font-weight:600;font-size:20px;line-height:1.3;white-space:nowrap}
.ck{display:grid;grid-template-columns:1fr 1fr;gap:26px 40px}.ck div{display:flex;gap:16px;font-size:22px;line-height:1.35;font-weight:700}.ck .mk{margin-top:2px}
.ft{position:absolute;left:80px;right:80px;bottom:34px;display:flex;justify-content:space-between;font-size:16px}text{font-family:Hanken}`;
const html = `<!doctype html><html lang="ms"><meta charset="utf-8"><title>Panduan Jenama Wajom</title><style>${css}</style>${pages.map((p, i) => `<section style="background:${p.bg};color:${p.fg}">${p.html}${p.foot ? `<div class="ft"><span>Panduan Jenama Wajom</span><span style="color:${p.num || p.fg}">${i + 1}</span></div>` : ''}</section>`).join('\n')}</html>`;
writeFileSync(join(dir, 'guideline.html'), html);
execFileSync(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files', `--print-to-pdf=${join(dir, 'Wajom-Brand-Guideline.pdf')}`, `file://${join(dir, 'guideline.html')}`], { stdio: 'ignore' });
console.log(pages.length, 'halaman');
