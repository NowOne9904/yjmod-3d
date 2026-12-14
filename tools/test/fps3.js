async (page) => {
  const root='C:/Users/YJMOD/yjmod-work/yjmod-3d/';
  await page.context().route('http://yj.test/**', r => { let p=r.request().url().replace('http://yj.test/','').split('?')[0].split('#')[0]; p=decodeURIComponent(p)||'index.html'; return r.fulfill({path: root+p}); });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.setViewportSize({ width: 1400, height: 900 });
  const C = (o) => Object.assign({cpuCool:'custom', gpuCool:'custom'}, o);
  const out = {};
  for (const f of ['dbg.html']) {
    await page.goto('http://yj.test/' + f + '?v=' + Date.now() + '#bare'); await page.waitForFunction(() => window.YJ3D && window.YJ3D.ready, null, {timeout: 60000});
    await page.evaluate(() => window.YJ.start('bare', {size:'u4',cpu:'x6980p',gpu:'h200',count:8,cpuCool:'custom',gpuCool:'custom'})); await page.waitForTimeout(700);
    for (let i = 1; i < 20; i++) { if (await page.evaluate(() => window.YJ.cfg().final)) break; await page.evaluate(i => window.YJ.goStep(i), i); await page.waitForTimeout(250); }
    await page.waitForTimeout(6000);
    const r = await page.evaluate(() => new Promise(res => {
      const cam = window.__CAM, ctl = window.__CTL, T = window.__THREE, R = window.__R; const ts = []; let n = 0; R.info.autoReset = false;
      const step = (t) => { ts.push([R.info.render.triangles, R.info.render.calls]); R.info.reset(); const v = cam.position.clone().sub(ctl.target); v.applyAxisAngle(new T.Vector3(0, 1, 0), 0.02); cam.position.copy(ctl.target).add(v); ctl.dispatchEvent({ type: 'change' }); if (++n < 90) requestAnimationFrame(step); else res(ts); };
      requestAnimationFrame(step);
    }));
    const d = r.slice(10);
    (out[f] = out[f] || []).push([Math.round(d.reduce((a, b) => a + b[0], 0) / d.length), Math.round(d.reduce((a, b) => a + b[1], 0) / d.length)]);
    const idle = await page.evaluate(() => new Promise(res => { const R = window.__R; R.info.reset(); setTimeout(() => res([R.info.render.triangles, R.info.render.calls]), 600); }));
    out[f].push(['idle-after', ...idle]);
  }
  return { out, errs };
}
