# usage: blender -b file --python export.py -- out.glb roles.json
import bpy, bmesh, sys, json, re
a=sys.argv[sys.argv.index('--')+1:]; out=a[0]; cfg=json.load(open(a[1],encoding='utf-8'))
roles=cfg['roles']; drop=cfg.get('drop',[]); target=cfg['tris']
def role_of(mname):
    for pat in drop:
        if re.search(pat,mname,re.I): return None
    for r,pats in roles.items():
        for pat in pats:
            if re.search(pat,mname,re.I): return r
    return cfg.get('default','dark')
MAP=cfg.get('map')
DET=1
if MAP:
    m=[r[:3] for r in MAP]; DET=m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0])

sc=bpy.context.scene
if cfg.get('noBevel'):
    for o in sc.objects:
        for m in getattr(o,'modifiers',[]):
            if m.type=='BEVEL': m.show_viewport=False; m.show_render=False
    bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get()
bms={}
for o in list(sc.objects):
    if o.type!='MESH' or o.hide_render or o.hide_get() or not o.visible_get(): continue
    if any(re.search(p,o.name,re.I) for p in cfg.get('dropObj',[])): continue
    ev=o.evaluated_get(dg); me=ev.to_mesh()
    me.transform(o.matrix_world)
    for p in me.polygons:
        s=o.material_slots[p.material_index].material if o.material_slots else None
        r=cfg["objRole"].get(o.name) if "objRole" in cfg else role_of(s.name if s else "-")
        for pat,rr in cfg.get("objRoleRe",[]):
            if re.search(pat,o.name): r=rr; break
        if r is None: continue
        bm=bms.setdefault(r,bmesh.new())
        vs=[bm.verts.new(me.vertices[i].co) for i in p.vertices]
        if MAP:
            for v in vs:
                c=v.co*1000; t=[sum(MAP[i][j]*c[j] for j in range(3))+MAP[i][3] for i in range(3)]
                v.co=(t[0]/1000,-t[2]/1000,t[1]/1000)
            if DET<0: vs=vs[::-1]
        try: bm.faces.new(vs)
        except ValueError: pass
    ev.to_mesh_clear()
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
total=0; objs=[]
for r,bm in bms.items():
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
    me=bpy.data.meshes.new(r); bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new(r,me); sc.collection.objects.link(o); objs.append(o)
    total+=sum(len(p.vertices)-2 for p in me.polygons)
kept=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in objs if o.name in cfg.get('keep',[]))
ratio=min(1.0,(target-kept)/max(total-kept,1))
report={}
for o in objs:
    t0=sum(len(p.vertices)-2 for p in o.data.polygons)
    if ratio<1 and o.name not in cfg.get('keep',[]):
        m=o.modifiers.new('d','DECIMATE'); m.ratio=ratio; m.use_collapse_triangulate=True
        bpy.context.view_layer.objects.active=o
        with bpy.context.temp_override(object=o): bpy.ops.object.modifier_apply(modifier='d')
    report[o.name]=(t0,sum(len(p.vertices)-2 for p in o.data.polygons))
bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_materials='NONE',export_normals=False,export_texcoords=False,export_apply=True,export_yup=True)
print('REPORT',json.dumps(report))
