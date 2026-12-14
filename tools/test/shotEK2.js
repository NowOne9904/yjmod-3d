async (page) => {
  const root='C:/Users/YJMOD/yjmod-work/yjmod-3d/';
  await page.context().route('http://yj.test/**', r => { let p=r.request().url().replace('http://yj.test/','').split('?')[0].split('#')[0]; p=decodeURIComponent(p)||'index.html'; return r.fulfill({path: root+p}); });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.setViewportSize({ width: 1400, height: 900 });
  const C = (o) => Object.assign({cpuCool:'custom', gpuCool:'custom'}, o);
  const runs = [
    ['ek2_u4h','bare',C({size:'u4',cpu:'x6980p',gpu:'h200',count:8}),[0.4,1.8,1.4],[0,0.3,1.6]],
    ['ek2_d4','diy',C({size:'d4',cpu:'x6980p',sockets:1,gpu:'pro6000se',count:4}),'in',null],
  ];
  const out = {};
  for (const [name, g, pre, off, tgt] of runs) {
    await page.goto('http://yj.test/dbg.html?v=' + Date.now() + '#' + g); await page.waitForFunction(() => window.YJ3D && window.YJ3D.ready, null, {timeout: 60000});
    await page.evaluate(([g, p]) => window.YJ.start(g, p), [g, pre]); await page.waitForTimeout(700);
    for (let i = 1; i < 20; i++) { if (await page.evaluate(() => window.YJ.cfg().final)) break; await page.evaluate(i => window.YJ.goStep(i), i); await page.waitForTimeout(250); }
    await page.waitForTimeout(4500);
    if (off === 'in') { await page.getByRole('button', { name: '내부' }).click(); await page.waitForTimeout(1800); await page.evaluate(() => { const cam = window.__CAM, ctl = window.__CTL; cam.position.sub(ctl.target).multiplyScalar(0.5).add(ctl.target); ctl.update(); }); await page.waitForTimeout(800); }
    out[name] = off && off !== 'in' ? await page.evaluate(([off, tgt]) => { const T = window.__THREE, cam = window.__CAM, ctl = window.__CTL; const c = new T.Vector3(...tgt); ctl.target.copy(c); cam.position.copy(c.clone().add(new T.Vector3(...off))); cam.lookAt(c); ctl.update(); const k = window.YJ.cfg(); return [k.size, k.cpu, k.sockets, k.cpuCool]; }, [off, tgt]) : await page.evaluate(() => { const k = window.YJ.cfg(); return [k.size, k.cpu, k.sockets, k.cpuCool]; });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'D:/3-1. 알파쿨 자료/.playwright-mcp/rep/' + name + '.png', clip: { x: 272, y: 128, width: 688, height: 772 } });
  }
  return { out, errs };
}
