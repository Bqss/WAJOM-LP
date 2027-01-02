// Cover sources. Each cover: [slug, theme, html]. Stage is 1200x675; keep the subject inside y 50..625.
const T = {
  mint:  { bg:'#E6F4EF', fg:'#0A0F0D', sub:'#33433D', line:'#9CCFBB', soft:'#D3EBE1', ib:'#fff', it:'#0A0F0D', ob:'#0C5F48', ot:'#fff', ac:'#189F77' },
  pale:  { bg:'#CFE9DF', fg:'#0A0F0D', sub:'#24433A', line:'#7FC0A7', soft:'#BADFD1', ib:'#fff', it:'#0A0F0D', ob:'#0C5F48', ot:'#fff', ac:'#189F77' },
  light: { bg:'#4EC294', fg:'#0A0F0D', sub:'#0A0F0D', line:'#0C5F48', soft:'#6BCDA6', ib:'#fff', it:'#0A0F0D', ob:'#0C5F48', ot:'#fff', ac:'#0C5F48' },
  mid:   { bg:'#189F77', fg:'#fff', sub:'#fff', line:'#8FD3BC', soft:'#2FA984', ib:'#fff', it:'#0A0F0D', ob:'#0C5F48', ot:'#fff', ac:'#0C5F48' },
  deep:  { bg:'#0C5F48', fg:'#fff', sub:'#CFE9DF', line:'#4B8D7A', soft:'#176B53', ib:'#fff', it:'#0A0F0D', ob:'#4EC294', ot:'#0A0F0D', ac:'#4EC294' },
  black: { bg:'#0A0F0D', fg:'#fff', sub:'#CFE9DF', line:'#30453C', soft:'#16221D', ib:'#fff', it:'#0A0F0D', ob:'#4EC294', ot:'#0A0F0D', ac:'#4EC294' },
};
const pos = (x, y, w) => `left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}`;
const tick = (c='currentColor', s=34) => `<svg class="tk" width="${s}" height="${s*.62}" viewBox="0 0 34 21" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 11.5 8.5 18 21 3"/><path d="M15.5 16 18 18 31 3"/></svg>`;
const inb = (x, y, t, time, o='') => `<div class="b in" style="${pos(x,y)}${o}">${t}${time ? `<small>${time}</small>` : ''}</div>`;
const out = (x, y, t, time, o='') => `<div class="b out" style="${pos(x,y)}${o}">${t}${time ? `<small>${time}${tick()}</small>` : ''}</div>`;
const tog = (on=true) => `<i class="tog ${on ? 'on' : ''}"></i>`;
const svg = (b, o='') => `<svg class="abs" style="left:0;top:0" width="1200" height="675" viewBox="0 0 1200 675" fill="none" ${o}>${b}</svg>`;
const lab = (x, y, t, o='') => `<div class="lab" style="${pos(x,y)}${o}">${t}</div>`;

const file = (x,y,w,t) => `<div class="abs" style="${pos(x,y,w)}text-align:center;color:#0A0F0D"><svg width="150" height="184" viewBox="0 0 150 184" style="display:block;margin:0 auto 22px"><path d="M20 0H98L150 52V164a20 20 0 0 1-20 20H20A20 20 0 0 1 0 164V20A20 20 0 0 1 20 0Z" fill="#fff"/><path d="M98 0 150 52H112A14 14 0 0 1 98 38Z" fill="#9CCFBB"/><path d="M52 88c-12 0-12 8-12 16s-2 14-10 14c8 0 10 6 10 14s0 16 12 16M98 88c12 0 12 8 12 16s2 14 10 14c-8 0-10 6-10 14s0 16-12 16" fill="none" stroke="#0C5F48" stroke-width="7" stroke-linecap="round"/></svg>${t}</div>`;

export const covers = [
['auto-reply-whatsapp-untuk-bisnes', 'deep', () => `
  ${inb(180, 92, 'Kedai buka pukul berapa?', '11:42 PM')}
  ${out(0, 264, 'Salam! Kami buka<br>10 pagi sampai 6 petang.', '11:42 PM', 'left:auto;right:180px')}
  <div class="row" style="${pos(180,532)}color:#fff">${tog()}<span>Auto reply</span></div>`],

['evergreen-campaign-urutan-7-hari', 'pale', () => [1,2,3,4,5,6,7].map(i=>{const x=153+(i-1)*130;return `<div class="day" style="${pos(x,150)}${i===3?'background:#0C5F48;color:#fff':i<3?'background:#fff':'box-shadow:inset 0 0 0 4px #7FC0A7'}">${i}</div>`}).join('')
  + svg(`<path d="M470 270V344" stroke="#0C5F48" stroke-width="4"/>`)
  + `<div class="card" style="${pos(413,340,500)}padding:34px 42px 38px;border-radius:0 28px 28px 28px;font-size:44px"><div style="font-size:34px;font-weight:500;color:#33433D;margin-bottom:6px">Hari 3, 9:00 pagi</div>Cerita pelanggan</div>`],

['mcp-voice-note-chatgpt-draf-smart-campaign', 'black', () => {
  const h=[18,34,58,42,76,50,28,64,88,54,36,70,46,24,52,80,44,30,60,38,20,48,32,16];
  return `<div class="abs" style="${pos(170,110,640)}height:164px;background:#4EC294;color:#0A0F0D;border-radius:36px 36px 0 36px">
    <svg width="640" height="164" viewBox="0 0 640 164"><circle cx="86" cy="82" r="42" fill="#0A0F0D"/><path d="M74 62v40l32-20z" fill="#4EC294"/>${h.map((v,i)=>`<rect x="${158+i*14.5}" y="${82-v/2}" width="6" height="${v}" rx="3" fill="${i<9?'#0A0F0D':'#0C5F48'}"/>`).join('')}</svg>
    <div class="abs" style="right:36px;top:60px;font:600 36px/44px Hanken">0:18</div></div>
  ${svg(`<path d="M256 274V442H392" stroke="#4EC294" stroke-width="4"/>`)}
  <div class="card" style="${pos(390,354,640)}padding:38px 44px 42px"><div class="row in-card"><div class="h" style="margin:0">Follow-up 5 hari</div><b class="pill skip">Draf</b></div><div class="s" style="margin-top:12px">Setiap pagi, pukul 9</div></div>`;}],

['iklan-click-to-whatsapp', 'mint', () => `
  <div class="card" style="${pos(180,112,380)}padding:20px">
    <svg width="340" height="316" viewBox="0 0 340 316" style="display:block;border-radius:14px;background:#CFE9DF"><rect x="141" y="66" width="58" height="44" rx="6" fill="#0C5F48"/><rect x="153" y="108" width="34" height="18" fill="#189F77"/><path d="M128 124h84a22 22 0 0 1 22 22v44H106v-44a22 22 0 0 1 22-22z" fill="#fff"/><path d="M106 190h128v42a22 22 0 0 1-22 22h-84a22 22 0 0 1-22-22z" fill="#4EC294"/></svg>
    <div class="btn" style="margin-top:20px">Hantar mesej</div>
  </div>
  ${svg(`<path d="M540 506H626V354H692" stroke="#189F77" stroke-width="4"/>`)}
  ${inb(690, 256, 'Hi, nak tanya<br>pasal iklan ni', '10:02 AM')}`],

['broadcast-whatsapp-tanpa-kena-ban', 'mid', () => {
  const xs=[150,484,818], t=['9:00','9:20','9:40'], L=i=>i===0;
  return svg(`<path d="M150 432H1050" stroke="#0C5F48" stroke-width="4"/>`)
  + xs.map((x,i)=>[0,1,2,3].map(k=>`<div class="abs" style="${pos(x+(k%2)*124,188+(k>>1)*108,108)}height:88px;border-radius:24px 24px 24px 0;${L(i)?'background:#fff':i===1?'background:#4EC294':'box-shadow:inset 0 0 0 4px #0C5F48'};display:grid;place-items:center">${L(i)?tick('#0C5F48',42):''}</div>`).join('')
    + svg(`<circle cx="${x+10}" cy="432" r="12" fill="${L(i)?'#fff':i===1?'#4EC294':'#189F77'}" stroke="#0C5F48" stroke-width="4"/>`) + lab(x-2,462,t[i],'font-size:42px;color:#0A0F0D')).join('');}],

['digital-marketing-agensi-hartanah-follow-up-automatik', 'deep', () => `
  ${svg(`<g stroke="#4EC294" stroke-width="5" transform="translate(150 122)"><path d="M240 430H0V0H360V430H310M0 190H70M140 190H230M300 190H360M200 0V190M0 310H40M110 310H130V430" stroke-linecap="square"/><path d="M70 190V120A70 70 0 0 1 140 190M300 190V120A70 70 0 0 0 230 190M240 430V360A70 70 0 0 1 310 430" stroke-width="3"/></g>`)}
  ${out(0, 142, 'Nak tengok rumah ni<br>Sabtu, 10:30 pagi?', '9:00 AM', 'left:auto;right:150px')}
  ${inb(594, 392, 'Boleh, jumpa nanti', '9:04 AM')}`],

['cara-setting-smart-campaign-wajom', 'light', () => {
  const r=[['Selamat datang','Selepas 5 minit'],['Testimoni','1 hari kemudian'],['Tawaran istimewa','8:00 malam']];
  return svg(`<path d="M220 160V500" stroke="#0C5F48" stroke-width="4"/>`) + r.map(([a,b],i)=>`<div class="num" style="${pos(188,146+i*160)}">${i+1}</div><div class="card step" style="${pos(292,114+i*160,720)}"><span>${a}</span><small>${b}</small></div>`).join('');}],

['panduan-warm-up-nombor-whatsapp-baru', 'mint', () => {
  const n=9, L=Math.tan(14.3*Math.PI/180); let s='';
  for(let i=0;i<n;i++){const h=54+Math.pow(i/(n-1),1.35)*310, x=156+i*94, w=38, y=500, c=i<3?'#9CCFBB':i<6?'#4EC294':'#189F77';
    s+=`<path d="M${x} ${y}h${w}l${h*L} ${-h}h${-(w-20)}q-20 0 ${-20-16*L} 16z" fill="${c}"/>`;}
  return svg(s+`<path d="M150 502H1050" stroke="#9CCFBB" stroke-width="4"/>`)+lab(152,528,'Nombor baru')+lab(0,528,'Mula kempen','left:auto;right:150px');}],

['share-owner-duplikasi-tetapan-team-1-klik', 'mid', () => `
  <div class="card" style="${pos(150,164,620)}padding:8px 44px">
    ${[['Team Ipoh','Penuh','ok'],['Team Klang','Sebahagian','skip']].map(([t,p,c])=>`<div class="tr" style="height:164px"><span>${t}</span><b class="${c}">${p}</b></div>`).join('')}
  </div>
  ${file(810,206,240,'kempen.json')}`],

['chatbot-ai-whatsapp-kedai-online', 'black', () => `
  <div class="b in" style="${pos(160,112,340)}padding:16px 16px 22px">
    <svg width="308" height="280" viewBox="0 0 298 270" style="display:block;border-radius:16px;background:#E6F4EF"><path d="M112 54 62 78 40 130l34 14 10-20v98h130v-98l10 20 34-14-22-52-50-24c-8 18-22 26-37 26s-29-8-37-26z" fill="#189F77"/></svg>
    <div style="padding:16px 12px 0">ni brp? ada M?</div></div>
  ${out(0, 366, 'RM59 je. Size M ada lagi,<br>nak warna apa?', '2:20 PM', 'left:auto;right:130px')}`],

['cara-latih-agent-ai-gaya-bahasa-anda', 'mint', () => `
  <div class="b in" style="${pos(0,118)}left:150px;background:none;box-shadow:inset 0 0 0 4px #9CCFBB;color:#33433D;text-decoration:line-through;text-decoration-thickness:3px;padding-bottom:30px;border-radius:32px 32px 0 32px">Produk tersebut masih tersedia.</div>
  ${out(0, 300, 'Ada lagi kak! Nak saya<br>simpankan satu?', '4:15 PM', 'left:auto;right:150px;font-size:52px;padding:36px 46px 30px')}`],

['cara-baca-laporan-trace-agent-ai', 'pale', () => `
  <div class="card" style="${pos(150,102,900)}padding:10px 48px">
    ${[['ada COD tak?','Dibalas','ok'],['boleh tukar size?','Balasan sandaran','hot'],['kedai kat mana?','Dibalas','ok']].map(([m,s,c])=>`<div class="tr" style="height:150px"><span>${m}</span><b class="${c}">${s}</b></div>`).join('')}
  </div>`],

['prospek-senyap-selepas-bagi-harga-agent-ai', 'light', () => `
  ${out(0, 84, 'Harganya RM249, termasuk pos.', 'Dibaca 3:10 PM', 'left:auto;right:160px')}
  ${svg(`<path d="M160 322H440M760 322H1040" stroke="#0C5F48" stroke-width="4" stroke-dasharray="1 13" stroke-linecap="round"/>`)}
  ${lab(0,300,'2 hari senyap','left:0;width:1200px;text-align:center')}
  ${out(0, 390, 'Hi kak, nak saya tunjuk<br>pilihan yang lebih jimat?', '10:00 AM', 'left:auto;right:160px')}`],

['apa-baharu-wajom-agent-ai-memori-handover', 'mint', () => `
  <div class="card" style="${pos(200,126,800)}padding:50px 54px 48px">
    <div class="h">Memori pelanggan</div>
    <div class="chips"><span>Size M</span><span>Warna hijau</span><span>Pos ke Ipoh</span></div>
    <hr>
    <div class="row in-card"><span>Panggil admin</span>${tog()}</div>
  </div>`],

['contoh-skrip-follow-up-whatsapp', 'pale', () => `
  <div class="b" style="${pos(200,92,800)}background:#fff;color:#0A0F0D;font-size:56px;line-height:1.5;padding:40px 56px 44px;border-radius:40px 40px 0 40px"><span class="ln">Hi <em>nama</em>, semalam awak</span><span class="ln">tanya pasal <em>produk</em>.</span><span class="ln">Masih berminat?</span></div>
  <div class="btn" style="${pos(0,472,230)}left:auto;right:200px;position:absolute;height:88px;font-size:40px;grid-auto-flow:column;gap:18px;justify-content:center"><svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"><rect x="12" y="12" width="21" height="21" rx="5"/><path d="M6 24a3 3 0 0 1-3-3V8a5 5 0 0 1 5-5h13a3 3 0 0 1 3 3"/></svg>Salin</div>`],

['strategi-follow-up-prospek-tanpa-nampak-spam', 'mint', () => {
  const on=[1,3,7,14]; return Array.from({length:14},(_,i)=>{const d=i+1,x=150+(i%7)*132,y=203+Math.floor(i/7)*156,o=on.includes(d);
  return `<div class="day" style="${pos(x,y)}width:108px;height:108px;${o?'background:#0C5F48;color:#fff;border-radius:30px 30px 0 30px':'color:#5E7F73'}">${d}</div>`}).join('');}],

['automasi-whatsapp-leader-mlm-duplikasi-downline', 'deep', () => {
  const msg=(x,y,f,l)=>`<div class="abs" style="${pos(x,y,240)}height:132px;background:${f};border-radius:30px 30px 30px 0;padding:36px 34px"><div style="height:12px;width:150px;border-radius:6px;background:${l}"></div><div style="height:12px;width:96px;border-radius:6px;background:${l};margin-top:20px"></div></div>`;
  return svg(`<path d="M600 230V372M310 372V322a20 20 0 0 1 20-20H870a20 20 0 0 1 20 20V372" stroke="#4EC294" stroke-width="4"/>`)
  + msg(480,98,'#fff','#4EC294') + [190,480,770].map(x=>msg(x,372,'#4EC294','#0C5F48')).join('')
  + lab(750,142,'Leader','color:#fff') + lab(0,532,'Downline','left:0;width:1200px;text-align:center;color:#fff');}],
];

const css = (t, fonts) => `@font-face{font-family:Bric;src:url(${fonts.bric});font-weight:200 800;font-stretch:75% 100%}@font-face{font-family:Hanken;src:url(${fonts.hanken});font-weight:100 900}
*{box-sizing:border-box}html,body{margin:0}body{overflow:hidden;background:${t.bg};color:${t.fg};font:600 40px/1.3 Hanken;-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
#st{position:absolute;left:0;width:1200px;height:675px}.abs,.b,.card,.lab,.num,.day{position:absolute}
.b{padding:28px 36px 24px;font-weight:550;font-size:42px;line-height:1.28;white-space:nowrap}.in{background:${t.ib};color:${t.it};border-radius:32px 32px 32px 0}.out{background:${t.ob};color:${t.ot};border-radius:32px 32px 0 32px}
.b small{display:flex;align-items:center;justify-content:flex-end;gap:12px;margin-top:10px;font-weight:500;font-size:30px;line-height:1.2}
.b em{display:inline-block;font-style:normal;padding:0 20px;border-radius:14px;background:#4EC294;color:#0A0F0D;line-height:1.24;margin-right:2px}.ln{display:block}
.card{background:#fff;color:#0A0F0D;border-radius:28px}.h{font:700 48px/1.15 Bric;letter-spacing:-.03em;margin-bottom:30px}.s{font-weight:500;font-size:36px;color:#33433D}
.card hr{border:0;height:3px;background:#DCEBE5;margin:42px 0 36px}
.chips{display:flex;gap:16px}.chips span{padding:12px 26px;border-radius:99px;background:#E6F4EF;color:#0C5F48;font-size:36px;white-space:nowrap}
.row{display:flex;align-items:center;gap:28px;font-size:38px}div.row:not(.in-card){position:absolute}.in-card{justify-content:space-between;font-size:42px}
.tog{display:block;width:96px;height:54px;border-radius:99px;background:#9CCFBB;position:relative}.tog.on{background:${t.bg==='#0C5F48'?'#4EC294':'#189F77'}}.tog::after{content:"";position:absolute;width:42px;height:42px;border-radius:50%;background:#fff;top:6px;left:6px}.tog.on::after{left:48px}
.btn{display:grid;place-items:center;height:76px;border-radius:99px;background:#0C5F48;color:#fff;font-size:36px;font-weight:600}
.lab{font-size:36px;line-height:1.2;font-weight:600}
.tr{display:flex;align-items:center;justify-content:space-between;height:148px;font-size:42px;font-weight:550;white-space:nowrap}.tr+.tr{border-top:3px solid #DCEBE5}
.tr b,.pill{padding:8px 26px 10px;border-radius:99px;font-size:34px;font-weight:600}.ok{background:#4EC294;color:#0A0F0D}.skip{background:#E6F4EF;color:#0C5F48}
.hot{background:#0A0F0D;color:#fff}.chk{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:#189F77}
.num{display:grid;place-items:center;width:64px;height:64px;border-radius:50% 50% 50% 0;background:#0C5F48;color:#fff;font:700 34px/1 Bric}
.step{display:flex;align-items:center;justify-content:space-between;height:128px;padding:0 42px;font-size:42px;white-space:nowrap}.step small{font-size:33px;font-weight:500;color:#33433D}
.day{display:grid;place-items:center;width:114px;height:126px;border-radius:28px 28px 28px 0;font:700 50px/1 Bric}
`;
export const page = (c, og, fonts) => { const t=T[c[1]], dark=['deep','black','mid'].includes(c[1]);
  const mark=`<svg style="position:absolute;left:44px;top:36px" width="56" height="56" viewBox="0 0 1080 1080"><path fill="${dark?'#fff':c[1]==='light'?'#0A0F0D':'#189F77'}" d="M77 818A540 540 0 1 1 239 989L11 1044Z"/><path fill="${dark?t.bg:c[1]==='light'?'#4EC294':'#fff'}" d="M443 426H371A90 90 0 0 0 284 494L234 692A109 109 0 0 0 340 827H564A178 178 0 0 0 737 690L849 252H775A88 88 0 0 0 690 321L624 580A354 354 0 0 1 548 725L644 347H570A88 88 0 0 0 486 413L427 644A262 262 0 0 1 356 767Z"/></svg>`;
  return `<!doctype html><meta charset=utf-8><style>${css(t, fonts)}</style><body><div id=st style="top:${og?-22:0}px">${c[2]()}</div>${og?mark:''}`; };
