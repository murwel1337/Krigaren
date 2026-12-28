// Fotograferar tornet utifrån till icons/torn.webp, som visas på kartan. Tornet byggs här av spelets egna byggstenar och ställs på Gråhöjden. Kör: node verktyg/torn.js (kräver Playwright).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), rot = path.join(__dirname, '..');
const mala = () => {
  const B = new Batch(), put = (k, g, col, x, y, z, rx, ry, rz) => B.add(k, xf(paint(ytUV(g, k), col), x, y, z, rx, ry, rz)), W = '#8088a4', L = '#6ab0ff', PI = Math.PI;
  const halo = (x, y, z, s, col) => { const g = quad(s, s); g.translate(x, y, z); paint(g, col, { flat: 1 }); B.add('halo', g); };
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; put('rock', stone(1.7, i, 1.2, .8, 1), i % 2 ? '#7c8690' : '#949eaa', Math.cos(a) * 3.9, .1, Math.sin(a) * 3.9, 0, i); }
  // tio våningar som smalnar av, med listverk, fönster och lågor
  let y = 0; for (let v = 0; v < 10; v++) {
    const r = 3 - v * .13, h = 2.05 - v * .045; put('brick', cyl(r - .14, r, h, 20), mixc(W, '#ffffff', v * .02), 0, y + h / 2, 0); put('brick', cyl(r + .22, r, .3, 20), mixc(W, '#ffffff', .24), 0, y + h, 0); put('plate', cyl(r + .24, r + .24, .07, 20), '#d8b060', 0, y + h + .17, 0);
    for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * .62 + v * .2, x = -Math.cos(a) * 0 + Math.sin(a + PI / 2) * (r - .04), z = Math.cos(a + PI / 2) * (r - .04); if (z < -.2) continue; const ry = a + PI / 2; put('wood', box(.56, 1.02, .12), '#2c2a3c', x, y + h * .52, z, 0, ry); put('glow', box(.38, .82, .16), '#ffd88a', x, y + h * .52, z, 0, ry); put('wood', box(.05, .82, .2), '#2c2a3c', x, y + h * .52, z, 0, ry); halo(x * 1.06, y + h * .52, z * 1.06 + .3, 2.1, '#8a5c24'); }
    for (const s of [-1, 1]) if (v % 2 && v < 9) { const x = s * (r + .1), yy = y + h + .3; put('plate', cyl(.3, .18, .24, 9), '#4a4654', x, yy + .1, .6); for (let k = 0; k < 6; k++) put('eld', quad(.44 - k * .04, .95 - k * .1).translate(0, .4 - k * .04, 0), mixc(L, '#ffffff', k * .16), x, yy + .14, .6 + k * .02, 0, k * 1.1); halo(x, yy + .5, .95, 2.6, '#2c5ca0'); }
    y += h + .15;
  }
  put('brick', cyl(2.35, 1.95, .7, 18), mixc(W, '#ffffff', .28), 0, y + .2, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; put('brick', box(.62, .66, .4), mixc(W, '#ffffff', .3), Math.cos(a) * 2.15, y + .86, Math.sin(a) * 2.15, 0, PI / 2 - a); } put('brick', cyl(1.35, 1.45, 1.6, 14), W, 0, y + 1.1, 0); put('roof', cone(1.95, 3.6, 14), '#3a5aa8', 0, y + 3.6, 0); put('plate', cyl(.05, .05, 1.2, 6), '#d8b060', 0, y + 5.8, 0); put('glow', ball(.24, 12, 9), '#c8e4ff', 0, y + 6.45, 0); halo(0, y + 6.45, .4, 4.4, '#3c7cd0');
  // porten
  put('brick', box(2.1, 2.5, .8), mixc(W, '#ffffff', .2), 0, 1.25, 2.95); put('wood', box(1.3, 2, .2), '#5a3a26', 0, 1, 3.32); for (const q of [.55, 1.45]) put('plate', box(1.3, .09, .24), '#3c3a48', 0, q, 3.34); put('roof', cone(1.75, 1.1, 4), '#3a5aa8', 0, 3, 2.95, 0, PI / 4); for (let i = 0; i < 4; i++) put('brick', box(2.2 - i * .1, .16, .5), '#a4acc0', 0, .32 - i * .1, 3.6 + i * .36); for (const s of [-1, 1]) { put('glow', box(.2, .3, .2), '#ffe08a', s * .92, 1.8, 3.5); halo(s * .92, 1.8, 3.8, 2, '#a87430'); }
  const g = new THREE.Group(); for (const [m, geo] of B.build()) { const q = new THREE.Mesh(geo, mkMat(m)); q.castShadow = q.receiveShadow = !['glow', 'halo', 'eld'].includes(m); g.add(q); }
  const id = 'skog:n', cv = document.createElement('canvas'); cv.width = 1376; cv.height = 500; stage.enter(id); g.position.set(2.2, 0, -13); g.rotation.y = -.16;
  stage.snap2(cv, cam => { const hid = stage.sc.children.filter(o => o !== stage.ld && o !== stage.sky && !o.isLight && o.visible); hid.forEach(o => o.visible = false); stage.sc.add(g); stage.ld.ch.forEach((c, i) => c.position.z = -LEN * i + 8); cam.fov = 56; cam.position.set(-1.6, 1.5, 10.5); cam.lookAt(1.2, 10.5, -13); stage.sky.position.copy(cam.position); return { sc: stage.sc, end: () => hid.forEach(o => o.visible = true) }; });
  return cv.toDataURL('image/webp', .88);
};
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 400, height: 700 } }); p.on('pageerror', e => console.log('fel', e.message)); await p.goto('file://' + path.join(rot, 'index.html')); await p.waitForTimeout(900); const u = await p.evaluate(mala); fs.writeFileSync(path.join(rot, 'icons/torn.webp'), Buffer.from(u.split(',')[1], 'base64')); await b.close(); })();
