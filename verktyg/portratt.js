// Ritar porträtten på alla fiender och handlaren till icons/portratt.webp. Kör om det här när en fiendes utseende ändras: node verktyg/portratt.js (kräver Playwright).
// Bilderna är spelets egna figurer byggda i närbild (iHD i index.html). Ordningen kommer från PORTR.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), rot = path.join(__dirname, '..');
const mala = ([fran, till]) => {
  const B = 208, k = document.createElement('canvas'), x = k.getContext('2d'), bg = {}, FARG = { skog: '#5a7a4c', gruva: '#466a8c', borg: '#8a4448' }; k.width = B * 8; k.height = B * Math.ceil(PORTR.length / 8);
  for (const a of AREA_IDS) { for (const d in AREAS[a].z) for (const m of [...AREAS[a].z[d].mobs, AREAS[a].z[d].rare]) bg[m.namn] ||= FARG[a]; bg[AREAS[a].boss.namn] = FARG[a]; } for (const b of AVGRUND.boss) bg[b.namn] = '#5a3a9a';
  for (let i = fran; i < Math.min(till, PORTR.length); i++) { const n = PORTR[i], q = document.createElement('canvas'); q.width = q.height = B; const F = iHD(() => n === '@handlare' ? human(NPC) : makeFoe(n)); stage.face(q, F, bg[n] || (n === '@handlare' ? '#7a8a4c' : '#5a3a9a'), 4); F.free(); x.drawImage(q, i % 8 * B, (i / 8 | 0) * B); }
  return [k.toDataURL(), PORTR.length];
};
(async () => {
  const b = await chromium.launch(), sida = async () => { const p = await b.newPage({ viewport: { width: 400, height: 700 } }); p.on('pageerror', e => console.log('fel', e.message)); await p.goto('file://' + path.join(rot, 'index.html')); await p.waitForTimeout(900); return p; };
  const P = await Promise.all([sida(), sida()]), D = await Promise.all(P.map((p, i) => p.evaluate(mala, i ? [30, 999] : [0, 30])));
  const u = await P[0].evaluate(async L => { const I = await Promise.all(L.map(s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s; }))), k = document.createElement('canvas'); k.width = I[0].width; k.height = I[0].height; for (const i of I) k.getContext('2d').drawImage(i, 0, 0); return [k.toDataURL('image/webp', .9), k.toDataURL()]; }, D.map(d => d[0]));
  fs.writeFileSync(path.join(rot, 'icons/portratt.webp'), Buffer.from(u[0].split(',')[1], 'base64')); if (process.argv[2]) fs.writeFileSync(process.argv[2], Buffer.from(u[1].split(',')[1], 'base64')); console.log(D[0][1], 'porträtt'); await b.close();
})();
