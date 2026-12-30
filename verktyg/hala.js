// Fotograferar Fånghålan till icons/hala.webp, som visas på kartan. Kör: node verktyg/hala.js (kräver Playwright).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), rot = path.join(__dirname, '..');
const mala = () => {
  const cv = document.createElement('canvas'); cv.width = 1376; cv.height = 500; stage.clear(); stage.enter('hala:2');
  const F = [['Järnfogden', .3, -3.6, .1, 1.1], ['Fångvaktare', -2.6, -3.4, .4, 1], ['Kedjehund', 2.7, -2.6, -.5, 1]].map(([n, x, z, r, s]) => { const f = makeFoe(n); f.g.position.set(x, 0, z); f.g.rotation.y = r; f.g.scale.multiplyScalar(s); return f; });
  stage.snap2(cv, cam => { const hid = stage.sc.children.filter(o => o !== stage.ld && o !== stage.sky && !o.isLight && o.visible); hid.forEach(o => o.visible = false); F.forEach(f => stage.sc.add(f.g)); stage.ld.ch.forEach((c, i) => c.position.z = -LEN * i + 8); cam.fov = 38; cam.position.set(.9, 1.5, 2.9); cam.lookAt(.1, 1.75, -7); stage.sky.position.copy(cam.position); return { sc: stage.sc, end: () => { hid.forEach(o => o.visible = true); F.forEach(f => stage.sc.remove(f.g)); } }; });
  return cv.toDataURL('image/webp', .88);
};
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 400, height: 700 } }); p.on('pageerror', e => console.log('fel', e.message)); await p.goto('file://' + path.join(rot, 'index.html')); await p.waitForTimeout(900); const u = await p.evaluate(mala); fs.writeFileSync(path.join(rot, 'icons/hala.webp'), Buffer.from(u.split(',')[1], 'base64')); await b.close(); })();
