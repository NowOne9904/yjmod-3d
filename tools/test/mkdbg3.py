import sys
src, dst = sys.argv[1], sys.argv[2]
s=open(src,encoding='utf-8').read()
a="      BUILDING = false;\n      holdVis();\n"
s=s.replace(a,"      window.__ROOT = root; window.__THREE = THREE;\n"+a)
a="      controls = new OrbitControls(camera, canvas);\n"
s=s.replace(a,a+"      window.__CAM = camera; window.__CTL = controls; window.__R = renderer; window.__SC = scene;\n",1)
open(dst,'w',encoding='utf-8',newline='').write(s)
