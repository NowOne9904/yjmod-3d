B=chr(92)
s=open('index.html',encoding='utf-8').read()
ins="    (window.__HL = window.__HL || []).push({ r, pts: pts.map((v) => v.toArray()), st: new Error().stack.split('"+B+"n').slice(2,6).map((l) => (l.match(/:("+B+"d+):"+B+"d+"+B+")?$/) || [])[1]).join('<') });\n"
s=s.replace("  function hardline(pts, r, mat = M.coolant, bend = 0.16) {\n","  function hardline(pts, r, mat = M.coolant, bend = 0.16) {\n"+ins,1)
a="    if (w !== 'none') {\n      const res = U2"
s=s.replace(a,"    window.__GB = GB; window.__FW = FW; window.__W = W;\n"+a)
a="      BUILDING = false;\n      holdVis();\n"
s=s.replace(a,"      window.__ROOT = root; window.__THREE = THREE;\n"+a)
open('dbg.html','w',encoding='utf-8',newline='').write(s)
