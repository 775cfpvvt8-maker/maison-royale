# Boîte à outils de modélisation Blender pour Maison Royale.
# Toutes les cotes sont en mètres, dans le repère du jeu (three.js) : Y vers le haut, l'avant vers -Z.
# Chaque modèle est un "Asset" : un maillage où chaque sommet porte une couleur, un rôle
# (0 = couleur fixe, 1, 2, … = couleur choisie par le jeu : teinte de l'arme, peau, vêtements…)
# et une occlusion ambiante calculée par Cycles (ombres de contact dans les creux).
import bpy, bmesh, math
from mathutils import Matrix, Vector, noise

# ------------------------------------------------------------------ couleurs
def lin(h):
    """couleur hexadécimale sRGB -> RVB linéaire (comme THREE.Color)"""
    if isinstance(h, (tuple, list)):
        return tuple(h)
    c = [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

def dk(h, k=0.7):
    r, g, b = (h >> 16) & 255, (h >> 8) & 255, h & 255
    return (int(r * k) << 16) | (int(g * k) << 8) | int(b * k)

# ------------------------------------------------------------------ matrices (ordre d'Euler de three.js : XYZ)
def rot_m(rx=0, ry=0, rz=0):
    return Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rz, 4, 'Z')

def xform(pos=(0, 0, 0), rot=(0, 0, 0), scale=1):
    s = (scale, scale, scale) if isinstance(scale, (int, float)) else scale
    S = Matrix.Diagonal((s[0], s[1], s[2], 1))
    return Matrix.Translation(pos) @ rot_m(*rot) @ S

def tr(bm, m):
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    return bm

# ------------------------------------------------------------------ primitives (renvoient un bmesh)
def _bevel(bm, r, seg=None, edges=None):
    if r <= 0:
        return bm
    if seg is None:
        seg = 3 if r >= 0.02 else 2
    bmesh.ops.bevel(bm, geom=list(edges if edges is not None else bm.edges), offset=r, offset_type='OFFSET',
                    segments=seg, profile=0.5, affect='EDGES', clamp_overlap=True)
    return bm

def box(w, h, d, r=0.0, seg=None):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    tr(bm, Matrix.Diagonal((w, h, d, 1)))
    return _bevel(bm, min(r, w / 2.05, h / 2.05, d / 2.05), seg)

def cyl(rt, rb, h, seg=16, r=0.0, rseg=None):
    """cylindre / cône le long de Y (comme CylinderGeometry). r : chanfrein des bords des faces."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=rb, radius2=rt, depth=h)
    tr(bm, Matrix.Rotation(-math.pi / 2, 4, 'X'))
    if r > 0:
        caps = [e for e in bm.edges if all(abs(abs(v.co.y) - h / 2) < 1e-5 for v in e.verts)]
        _bevel(bm, min(r, h / 2.05, max(rt, rb) * 0.45), rseg, caps)
    return bm

def tube(r, h, seg=16, rr=0.0):
    """cylindre le long de Z (axe du canon)"""
    return tr(cyl(r, r, h, seg, rr), Matrix.Rotation(math.pi / 2, 4, 'X'))

def cone_z(r0, r1, h, seg=16, rr=0.0):
    """tronc de cône le long de Z : rayon r0 à l'avant (-Z), r1 à l'arrière"""
    return tr(cyl(r0, r1, h, seg, rr), Matrix.Rotation(-math.pi / 2, 4, 'X'))

def sphere(r, seg=16, scale=1):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg // 2), radius=r)
    if scale != 1:
        s = (scale,) * 3 if isinstance(scale, (int, float)) else scale
        tr(bm, Matrix.Diagonal((s[0], s[1], s[2], 1)))
    return bm

def capsule(r, ln, seg=14, scale=1):
    bm = sphere(r, seg)
    for v in bm.verts:
        v.co.y += ln / 2 if v.co.y > 1e-6 else (-ln / 2 if v.co.y < -1e-6 else 0)
    if scale != 1:
        s = (scale,) * 3 if isinstance(scale, (int, float)) else scale
        tr(bm, Matrix.Diagonal((s[0], s[1], s[2], 1)))
    return bm

def torus(R, r, seg=24, mseg=8, arc=2 * math.pi):
    """anneau dans le plan XY (comme TorusGeometry)"""
    bm = bmesh.new()
    full = abs(arc - 2 * math.pi) < 1e-6
    nu = seg if full else seg + 1
    rows = []
    for i in range(nu):
        a = arc * i / seg
        c = Vector((math.cos(a), math.sin(a), 0))
        row = []
        for j in range(mseg):
            b = 2 * math.pi * j / mseg
            p = c * (R + r * math.cos(b)) + Vector((0, 0, r * math.sin(b)))
            row.append(bm.verts.new(p))
        rows.append(row)
    for i in range(seg):
        a, b2 = rows[i], rows[(i + 1) % nu]
        for j in range(mseg):
            bm.faces.new((a[j], b2[j], b2[(j + 1) % mseg], a[(j + 1) % mseg]))
    return bm

def lathe(pts, seg=24):
    """révolution autour de Y d'un profil [(rayon, y), …] (comme LatheGeometry)"""
    bm = bmesh.new()
    rings = []
    for (r, y) in pts:
        if r < 1e-6:
            rings.append([bm.verts.new((0, y, 0))])
        else:
            rings.append([bm.verts.new((math.sin(2 * math.pi * i / seg) * r, y, math.cos(2 * math.pi * i / seg) * r)) for i in range(seg)])
    for k in range(len(rings) - 1):
        a, b = rings[k], rings[k + 1]
        for i in range(seg):
            i2 = (i + 1) % seg
            if len(a) == 1 and len(b) == 1:
                continue
            if len(a) == 1:
                bm.faces.new((a[0], b[i2], b[i]))
            elif len(b) == 1:
                bm.faces.new((a[i], a[i2], b[0]))
            else:
                bm.faces.new((a[i], a[i2], b[i2], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def slab(pts, width, r=0.0, seg=None, axis='x'):
    """profil 2D extrudé. axis='x' : pts = [(z, y), …] vus de côté (silhouette d'arme), épaisseur en X.
    axis='y' : pts = [(x, z), …] vus de dessus, épaisseur en Y. axis='z' : pts = [(x, y)], épaisseur en Z."""
    bm = bmesh.new()
    vs = []
    for (a, b) in pts:
        if axis == 'x':
            vs.append(bm.verts.new((-width / 2, b, a)))
        elif axis == 'y':
            vs.append(bm.verts.new((a, -width / 2, b)))
        else:
            vs.append(bm.verts.new((a, b, -width / 2)))
    f = bm.faces.new(vs)
    d = {'x': (width, 0, 0), 'y': (0, width, 0), 'z': (0, 0, width)}[axis]
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    nv = [g for g in ext['geom'] if isinstance(g, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, vec=d, verts=nv)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if r > 0:
        _bevel(bm, r, seg)
    return bm

def sweep(path, radius, seg=8, closed=False, cap=True):
    """tube le long d'une polyligne (sangles, câbles, pontets, poignées). radius : nombre ou liste."""
    bm = bmesh.new()
    P = [Vector(p) for p in path]
    n = len(P)
    rad = radius if isinstance(radius, (list, tuple)) else [radius] * n
    T = []
    for i in range(n):
        if closed:
            t = P[(i + 1) % n] - P[i - 1]
        else:
            t = (P[min(i + 1, n - 1)] - P[max(i - 1, 0)])
        T.append(t.normalized())
    up = Vector((0, 1, 0)) if abs(T[0].y) < 0.9 else Vector((1, 0, 0))
    N = T[0].cross(up).normalized()
    rings = []
    for i in range(n):
        if i > 0:  # transport parallèle du repère
            axis = T[i - 1].cross(T[i])
            if axis.length > 1e-8:
                ang = T[i - 1].angle(T[i])
                N = Matrix.Rotation(ang, 3, axis.normalized()) @ N
        B = T[i].cross(N).normalized()
        ring = []
        for j in range(seg):
            a = 2 * math.pi * j / seg
            ring.append(bm.verts.new(P[i] + (N * math.cos(a) + B * math.sin(a)) * rad[i]))
        rings.append(ring)
    m = n if closed else n - 1
    for i in range(m):
        a, b = rings[i], rings[(i + 1) % n]
        for j in range(seg):
            bm.faces.new((a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]))
    if cap and not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bezier(p0, p1, p2, n=10):
    """points d'une courbe de Bézier quadratique"""
    out = []
    for i in range(n + 1):
        t = i / n
        out.append(tuple((1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c for a, b, c in zip(p0, p1, p2)))
    return out

# ------------------------------------------------------------------ opérations Blender (modificateurs)
def _obj(bm, name='tmp'):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob

def _eval(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    out = bmesh.new()
    out.from_mesh(ev.to_mesh())
    ev.to_mesh_clear()
    me = ob.data
    bpy.data.objects.remove(ob)
    bpy.data.meshes.remove(me)
    return out

def subsurf(bm, levels=2, crease=None):
    """surface de subdivision Catmull-Clark (formes organiques : corps, visages, coussins)"""
    ob = _obj(bm)
    m = ob.modifiers.new('s', 'SUBSURF')
    m.levels = levels
    m.render_levels = levels
    return _eval(ob)

def boolean(a, b, op='DIFFERENCE'):
    """opération booléenne (évents, trous, rainures)"""
    oa, ob2 = _obj(a, 'a'), _obj(b, 'b')
    m = oa.modifiers.new('bo', 'BOOLEAN')
    m.object = ob2
    m.operation = op
    m.solver = 'EXACT'
    out = _eval(oa)
    me = ob2.data
    bpy.data.objects.remove(ob2)
    bpy.data.meshes.remove(me)
    return out

def cut(a, *cutters):
    if not cutters:
        return a
    u = bmesh.new()
    for c in cutters:
        merge_into(u, c)
    return boolean(a, u)

def bevel_mod(bm, width, seg=2, angle=0.6):
    """chanfrein par angle (modificateur Bevel) — pratique après un booléen"""
    ob = _obj(bm)
    m = ob.modifiers.new('bv', 'BEVEL')
    m.width = width
    m.segments = seg
    m.limit_method = 'ANGLE'
    m.angle_limit = angle
    m.harden_normals = False
    return _eval(ob)

def displace_noise(bm, strength=0.01, size=0.1, seed=0):
    """relief irrégulier (bois, pierre, peau abîmée)"""
    import random
    rnd = random.Random(seed)
    off = Vector((rnd.random() * 100, rnd.random() * 100, rnd.random() * 100))
    from mathutils import noise
    bm.normal_update()
    for v in bm.verts:
        v.co += v.normal * noise.noise((v.co + off) / size) * strength
    return bm

def merge_into(dst, src, m=None):
    """copie la géométrie de src dans dst (src est libéré)"""
    src2 = src.copy()
    if m is not None:
        tr(src2, m)
    me = bpy.data.meshes.new('mrg')
    src2.to_mesh(me)
    src2.free()
    dst.from_mesh(me)
    bpy.data.meshes.remove(me)
    src.free()
    return dst

def mirror_x(bm):
    """ajoute la copie symétrique en X"""
    c = bm.copy()
    tr(c, Matrix.Diagonal((-1, 1, 1, 1)))
    bmesh.ops.reverse_faces(c, faces=c.faces)
    merge_into(bm, c)
    return bm

def set_col(me):
    i = me.color_attributes.find('Col')
    me.color_attributes.active_color_index = i
    me.color_attributes.render_color_index = i

def edge_wear(bm, strength):
    """attribut _WEAR : 1 sur l'arête médiane des chanfreins convexes (angles de 28 à 65°), avec un bruit irrégulier.
    Le jeu éclaircit la couleur à ces endroits (src/models.js), y compris pour les teintes choisies par le jeu."""
    lay = bm.verts.layers.float.new('_WEAR')
    lo, hi = math.radians(28), math.radians(65)
    for v in bm.verts:
        n = sum(1 for e in v.link_edges if len(e.link_faces) == 2 and lo <= e.calc_face_angle_signed(0.0) <= hi)
        if n >= 2:
            k = 0.65 + 0.7 * noise.noise(v.co * 23.0)
            v[lay] = min(1.0, max(0.0, k)) * strength

class Xf:
    """ajoute des formes à un asset en leur appliquant d'abord une transformation commune"""
    def __init__(self, A, m):
        self.A, self.m = A, m
    def add(self, shape, color=0x888888, role=0, pos=(0, 0, 0), rot=(0, 0, 0), scale=1, grain=None):
        tr(shape, xform(pos, rot, scale))
        tr(shape, self.m)
        return self.A.add(shape, color, role, grain=grain)

# ------------------------------------------------------------------ asset : maillage final coloré
ALL = []

class Asset:
    def __init__(self, name, ao_dist=0.25, ao_strength=1.0, wear=0.0):
        self.name = name
        self.wear = wear   # usure des arêtes (0 = aucune) : éclaircit les chanfreins, comme du métal ou du bois patiné
        self.bm = bmesh.new()
        self.col = self.bm.verts.layers.float_color.new('Col')
        self.role = self.bm.verts.layers.float.new('_ROLE')
        self.ao_dist = ao_dist
        ALL.append(self)

    def add(self, shape, color=0x888888, role=0, pos=(0, 0, 0), rot=(0, 0, 0), scale=1, keep=False, grain=None):
        """grain=(force, (fx, fy, fz)) : nuance la couleur par sommet (veines du bois, pierre, terre) ; fréquences par axe"""
        src = shape.copy() if keep else shape
        tr(src, xform(pos, rot, scale))
        n0 = len(self.bm.verts)
        me = bpy.data.meshes.new('p')
        src.to_mesh(me)
        if not keep:
            src.free()
        else:
            src.free()
        self.bm.from_mesh(me)
        bpy.data.meshes.remove(me)
        self.bm.verts.ensure_lookup_table()
        c = lin(color) + (1.0,)
        for i in range(n0, len(self.bm.verts)):
            v = self.bm.verts[i]
            v[self.col] = c
            v[self.role] = role / 16.0   # rôle / 16 : reste dans [0, 1] pour la quantification
        if grain:
            amt, (fx, fy, fz) = grain
            for i in range(n0, len(self.bm.verts)):
                v = self.bm.verts[i]
                k = 1 + amt * noise.noise(Vector((v.co.x * fx + n0 * 0.37, v.co.y * fy, v.co.z * fz)))
                v[self.col] = tuple(min(1.0, max(0.0, x * k)) for x in c[:3]) + (1.0,)
        return self

    def mirror(self, shape, color=0x888888, role=0, pos=(0, 0, 0), rot=(0, 0, 0), scale=1):
        """ajoute la forme et sa symétrique (côté -X)"""
        self.add(shape.copy(), color, role, pos, rot, scale)
        m = bmesh.new()
        merge_into(m, shape, xform(pos, rot, scale))
        tr(m, Matrix.Diagonal((-1, 1, 1, 1)))
        bmesh.ops.reverse_faces(m, faces=m.faces)
        return self.add(m, color, role)

    def build(self):
        bm = self.bm
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
        for f in bm.faces:
            f.smooth = True
        if self.wear > 0:
            edge_wear(bm, self.wear)
        me = bpy.data.meshes.new(self.name)
        bm.to_mesh(me)
        bm.free()
        me.set_sharp_from_angle(angle=math.radians(38))
        set_col(me)
        ob = bpy.data.objects.new(self.name, me)
        bpy.context.scene.collection.objects.link(ob)
        self.ob = ob
        return ob

# ------------------------------------------------------------------ occlusion ambiante (Cycles) + export
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ALL.clear()

def bake_ao(samples=48):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = samples
    sc.render.bake.target = 'VERTEX_COLORS'
    if sc.world is None:
        sc.world = bpy.data.worlds.new('w')
    obs = [a.ob for a in ALL]
    # chaque modèle est éloigné des autres pour que leurs ombres ne se mélangent pas
    for i, ob in enumerate(obs):
        ob.location = ((i % 16) * 40.0, 0, (i // 16) * 40.0)
    groups = {}
    for a in ALL:
        groups.setdefault(a.ao_dist, []).append(a.ob)
    for dist, gobs in groups.items():
        sc.world.light_settings.distance = dist
        for ob in obs:
            ob.hide_render = ob not in gobs
        bpy.ops.object.select_all(action='DESELECT')
        for ob in gobs:
            me = ob.data
            tmp = me.color_attributes.new('AOtmp', 'FLOAT_COLOR', 'POINT')
            me.color_attributes.active_color = tmp
            ob.select_set(True)
        bpy.context.view_layer.objects.active = gobs[0]
        bpy.ops.object.bake(type='AO')
    for ob in obs:
        ob.hide_render = False
        me = ob.data
        tmp = me.color_attributes['AOtmp']
        f = me.attributes.new('_AO', 'FLOAT', 'POINT')
        vals = [0.0] * len(tmp.data) * 4
        tmp.data.foreach_get('color', vals)
        f.data.foreach_set('value', vals[0::4])
        me.color_attributes.remove(tmp)
        set_col(me)
        ob.location = (0, 0, 0)

def preview():
    """matériau d'aperçu pour les .blend : couleur par sommet x occlusion + usure, comme dans le jeu"""
    mat = bpy.data.materials.new('apercu')
    if mat.node_tree is None:
        mat.use_nodes = True
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Roughness'].default_value = 0.55
    def attr(name):
        n = nt.nodes.new('ShaderNodeAttribute')
        n.attribute_name = name
        return n
    col, ao, wear = attr('Col'), attr('_AO'), attr('_WEAR')
    mul = nt.nodes.new('ShaderNodeVectorMath'); mul.operation = 'SCALE'
    add = nt.nodes.new('ShaderNodeVectorMath'); add.operation = 'ADD'
    wsc = nt.nodes.new('ShaderNodeMath'); wsc.operation = 'MULTIPLY'; wsc.inputs[1].default_value = 0.22
    nt.links.new(col.outputs['Color'], mul.inputs[0])
    nt.links.new(ao.outputs['Fac'], mul.inputs['Scale'])
    nt.links.new(wear.outputs['Fac'], wsc.inputs[0])
    nt.links.new(mul.outputs[0], add.inputs[0])
    nt.links.new(wsc.outputs[0], add.inputs[1])
    nt.links.new(add.outputs[0], bsdf.inputs['Base Color'])
    for a in ALL:
        a.ob.data.materials.clear()
        a.ob.data.materials.append(mat)
    sun = bpy.data.lights.new('soleil', 'SUN'); sun.energy = 3.0; sun.angle = 0.2
    so = bpy.data.objects.new('soleil', sun); so.rotation_euler = (0.7, 0.25, 0.5)
    bpy.context.scene.collection.objects.link(so)
    bpy.ops.object.select_all(action='DESELECT')

def export(path, blend_path=None):
    import os
    for a in ALL:
        if not hasattr(a, 'ob'):
            a.build()
    bake_ao()
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tris = 0
    for a in ALL:
        me = a.ob.data
        me.calc_loop_triangles()
        tris += len(me.loop_triangles)
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=False, export_attributes=True,
                              export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='NONE',
                              export_texcoords=False, export_normals=True, export_yup=False, export_apply=True)
    if blend_path:
        os.makedirs(os.path.dirname(blend_path), exist_ok=True)
        # dans le fichier .blend, les modèles sont rangés en grille et passés en Z vers le haut pour Blender
        # rangée par rangée, chaque modèle espacé selon sa taille
        x = y = depth = 0.0
        small = all(max(a.ob.dimensions) < 2 for a in ALL)
        gap, width = (0.35, 7.0) if small else (0.8, 26.0)
        for a in ALL:
            v = [c.co for c in a.ob.data.vertices]
            x0, x1 = min(c.x for c in v), max(c.x for c in v)
            z0, z1 = min(c.z for c in v), max(c.z for c in v)
            y0 = min(c.y for c in v)
            turn = a.name[:2] == 'w_'            # les armes sont montrées de profil
            w, d = (z1 - z0, x1 - x0) if turn else (x1 - x0, z1 - z0)
            if x > 0 and x + w > width:
                x, y, depth = 0.0, y - depth - gap, 0.0
            a.ob.rotation_euler = (math.pi / 2, 0, math.pi / 2 if turn else math.pi)
            # repère Blender : le Y du jeu devient Z ; la face avant (-Z du jeu) regarde vers -Y
            if turn:
                a.ob.location = (x - z0, y, -y0)
            else:
                a.ob.location = (x + x1, y + z0, -y0)
            x += w + gap
            depth = max(depth, d, 0.45 if small else 1.0)
        preview()
        bpy.ops.wm.save_as_mainfile(filepath=blend_path, compress=True)
    print(f'{path}: {len(ALL)} modèles, {tris} triangles, {os.path.getsize(path) // 1024} Ko')
