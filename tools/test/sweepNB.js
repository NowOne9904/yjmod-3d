async (page) => {
  const root='C:/Users/YJMOD/yjmod-work/yjmod-3d/';
  await page.context().route('http://yj.test/**', r => { let p=r.request().url().replace('http://yj.test/','').split('?')[0].split('#')[0]; p=decodeURIComponent(p)||'index.html'; return r.fulfill({path: root+p}); });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const analyze = () => page.evaluate(() => {
    const all = window.__HL || []; const groups = [[]]; all.forEach(e => e === 'M' ? groups.push([]) : groups[groups.length-1].push(e));
    const H = groups.filter(g => g.length).pop() || [];
    const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]], dot = (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    function sd(p1, q1, p2, q2) { const d1 = sub(q1,p1), d2 = sub(q2,p2), r = sub(p1,p2); const a = dot(d1,d1)||1e-9, e = dot(d2,d2)||1e-9, f = dot(d2,r); let s, t; const c = dot(d1,r), b = dot(d1,d2), den = a*e-b*b; s = den > 1e-9 ? Math.min(1, Math.max(0, (b*f-c*e)/den)) : 0; t = (b*s+f)/e; if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c/a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b-c)/a)); } const c1 = [p1[0]+d1[0]*s, p1[1]+d1[1]*s, p1[2]+d1[2]*s], c2 = [p2[0]+d2[0]*t, p2[1]+d2[1]*t, p2[2]+d2[2]*t]; const w = sub(c1,c2); return [Math.sqrt(dot(w,w)), c1]; }
    const out = [];
    for (let i = 0; i < H.length; i++) for (let j = i+1; j < H.length; j++) {
      const A = H[i], B = H[j]; let best = [1e9];
      for (let a = 0; a < A.pts.length-1; a++) for (let b = 0; b < B.pts.length-1; b++) { const r = sd(A.pts[a], A.pts[a+1], B.pts[b], B.pts[b+1]); if (r[0] < best[0]) best = r; }
      const lim = A.r + B.r + 0.005;
      const ends = [A.pts[0], A.pts[A.pts.length-1], B.pts[0], B.pts[B.pts.length-1]];
      const nearEnd = ends.some(e => Math.hypot(...sub(e, best[1])) < 0.12);
      if (best[0] < lim && !nearEnd) out.push({ i, j, d: +best[0].toFixed(3), at: best[1].map(v => +v.toFixed(2)) });
    }
    return { n: H.length, out };
  });
  const C = (o) => Object.assign({cpuCool:'custom', gpuCool:'custom'}, o);
  const runs = [['bare', C({size:'u4', cpu:'x6980p', gpu:'h200', count:8})], ['bare', C({size:'u4', cpu:'x6980p', gpu:'pro6000se', count:4})], ['bare', C({size:'u2', cpu:'x6972p', gpu:'pro6000se', count:4})], ['bare', C({size:'u4', cpu:'x6980p', gpu:'pro6000se', count:8, cpuCool:'air'})], ['diy', C({size:'d4', cpu:'w3595', gpu:'pro6000se', count:4})], ['diy', C({size:'d4', cpu:'e9965', sockets:2, gpu:'pro6000se', count:2})], ['diy', C({size:'d6', cpu:'e9965', sockets:2, gpu:'h200', count:8})], ['diy', C({size:'d4', cpu:'x6767p', sockets:1, gpu:'pro6000se', count:4, cpuCool:'air'})]];
  const res = {};
  for (const [grp, pre] of runs) {
    await page.goto('http://yj.test/dbg.html?v=' + Date.now() + '#' + grp); await page.waitForFunction(() => window.YJ && window.YJ3D && window.YJ3D.ready, null, {timeout: 60000});
    await page.evaluate(() => { window.__HL = []; const ob = window.YJ3D.build; window.YJ3D.build = function () { window.__HL.push('M'); return ob.apply(this, arguments); }; });
    await page.evaluate(([g, p]) => window.YJ.start(g, p), [grp, pre]); await page.waitForTimeout(700);
    for (let i = 1; i < 20; i++) { if (await page.evaluate(() => window.YJ.cfg().final)) break; await page.evaluate(i => window.YJ.goStep(i), i); await page.waitForTimeout(250); }
    await page.waitForTimeout(3000);
    const c = await page.evaluate(() => { const c = window.YJ.cfg(); return JSON.stringify(c.gpu1s) + ':' + c.cpu + ':' + c.size + ':' + c.gpu + 'x' + c.count + ':' + c.sockets + ':' + c.cpuCool + '/' + c.gpuCool; });
    const r = await analyze(); res[grp + ':' + c] = r.out.length ? r : r.n;
  }
  return { res, errs };
}
