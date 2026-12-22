# Personnages, bots, zombies et bras à la première personne de Maison Royale, modélisés dans Blender.
# Les pièces gardent les pivots du jeu (src/character.js, src/zombies.js) pour que l'animation en code
# continue de fonctionner : chaque pièce est posée dans le repère de son articulation.
# Rôles de couleur (c_*) : 1 peau, 2 cheveux, 3 haut, 4 pantalon, 5 gilet, 6 gilet foncé, 7 haut foncé,
# 8 pantalon foncé, 9 sac, 10 sac foncé, 11 gilet très foncé, 12 sourcils.
import math, random
from lib import *
from mathutils import Vector, noise

PI = math.pi
SKIN, HAIR, SHIRT, PANTS, VEST, VESTD, SHIRTD, PANTSD, PACK, PACKD, VESTDD, BROW = range(1, 13)
BOOT, SOLE, GLOVE, STRAP, METAL = 0x1c1a18, 0x0d0d0d, 0x22252a, 0x2a2a2a, 0x8a8f96
BLOOD, DARKZ, BONE = 0x5a0f0f, 0x16120e, 0xd8ccb0

# ------------------------------------------------------------------ outils de sculpture procédurale
def loft(rings, seg=16, caps=True):
    """surface passant par des ellipses : [(y, rx, rz, cx, cz), …] (cx, cz facultatifs)"""
    bm = bmesh.new()
    R = []
    for r in rings:
        y, rx, rz = r[0], r[1], r[2]
        cx = r[3] if len(r) > 3 else 0
        cz = r[4] if len(r) > 4 else 0
        R.append([bm.verts.new((cx + math.sin(2 * PI * i / seg) * rx, y, cz + math.cos(2 * PI * i / seg) * rz)) for i in range(seg)])
    for k in range(len(R) - 1):
        for i in range(seg):
            bm.faces.new((R[k][i], R[k][(i + 1) % seg], R[k + 1][(i + 1) % seg], R[k + 1][i]))
    if caps:
        for ring, (y, *_r) in ((R[0], rings[0]), (R[-1], rings[-1])):
            c = bm.verts.new((sum(v.co.x for v in ring) / seg, y, sum(v.co.z for v in ring) / seg))
            for i in range(seg):
                bm.faces.new((ring[i], ring[(i + 1) % seg], c))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def bump(bm, c, r, amt, sx=1, sy=1, sz=1, radial=True):
    """bosse (amt > 0) ou creux (amt < 0) en forme de cloche autour du point c"""
    c = Vector(c)
    bm.normal_update()
    for v in bm.verts:
        d = v.co - c
        q = (d.x / sx) ** 2 + (d.y / sy) ** 2 + (d.z / sz) ** 2
        w = math.exp(-q / (r * r))
        if w < 1e-4:
            continue
        v.co += (v.normal if radial else Vector((0, 0, -1))) * amt * w
    return bm

def deform(bm, fn):
    for v in bm.verts:
        v.co = Vector(fn(v.co.x, v.co.y, v.co.z))
    return bm

def wrinkles(bm, y0, y1, amt=0.004, freq=60.0, seed=0):
    """plis de tissu entre y0 et y1"""
    bm.normal_update()
    for v in bm.verts:
        if y1 <= v.co.y <= y0:
            t = math.sin((v.co.y - y1) / (y0 - y1) * PI)
            n = noise.noise(Vector((v.co.x * 20 + seed, v.co.y * freq, v.co.z * 20)))
            v.co += v.normal * amt * t * n
    return bm

def drop_faces(bm, pred):
    fs = [f for f in bm.faces if pred(f.calc_center_median())]
    bmesh.ops.delete(bm, geom=fs, context='FACES')
    loose = [v for v in bm.verts if not v.link_faces]
    bmesh.ops.delete(bm, geom=loose, context='VERTS')
    return bm

def score(bm, planes):
    """coupe le maillage le long de plans (point, normale) pour que drop_faces laisse un bord net"""
    for co, no in planes:
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-5, plane_co=co, plane_no=no)
    return bm

def solidify(bm, t):
    ob = lib_obj(bm)
    m = ob.modifiers.new('so', 'SOLIDIFY')
    m.thickness = t
    m.offset = 1.0
    return lib_eval(ob)

import lib
lib_obj, lib_eval = lib._obj, lib._eval

def sm(bm, levels=1):
    return subsurf(bm, levels)

# ------------------------------------------------------------------ tête
def head_shape(r=0.13, zombie=False):
    bm = sphere(r, 40)
    def f(x, y, z):
        x, y, z = x * 1.0, y * 1.12, z * 1.05
        if y < -0.01:   # mâchoire plus étroite, menton en avant
            t = min(1, (-0.01 - y) / 0.13)
            x *= 1 - 0.28 * t
            z = z * (1 - 0.12 * t) - 0.01 * t
        if z < -0.085:  # visage aplati
            z = -0.085 + (z + 0.085) * 0.55
        if z > 0.06:    # arrière du crâne
            z = 0.06 + (z - 0.06) * 1.05
        return x, y + 0.02, z
    deform(bm, f)
    fz = -0.112
    bump(bm, (0, -0.005, fz), 0.02, 0.026, sx=0.75, sy=1.6)          # nez
    bump(bm, (0, -0.03, fz - 0.01), 0.012, 0.008, sx=1.8)            # narines
    bump(bm, (0, 0.06, fz), 0.022, 0.007, sx=2.6, sy=0.6)            # arcade
    for s in (-1, 1):
        bump(bm, (s * 0.046, 0.032, fz), 0.02, -0.014 if not zombie else -0.024, sx=1.2)   # orbites
        bump(bm, (s * 0.07, -0.01, fz + 0.02), 0.024, 0.008)                               # pommettes
    bump(bm, (0, -0.108, fz + 0.012), 0.02, 0.01, sx=1.4)            # menton
    if not zombie:
        bump(bm, (0, -0.058, fz + 0.002), 0.012, 0.006, sx=2.2, sy=0.6)  # lèvres
        bump(bm, (0, -0.064, fz + 0.0), 0.006, -0.004, sx=4.0, sy=0.4)    # fente de la bouche
    else:
        bump(bm, (0, -0.07, fz), 0.02, -0.02, sx=1.8, sy=1.1)             # bouche béante
        bm = displace_noise(bm, 0.004, 0.03, 3)
    return bm

def add_head(A, zombie=False, skin_c=0xf3cfae, skin_r=SKIN):
    A.add(head_shape(zombie=zombie), skin_c, skin_r)
    for s in (-1, 1):
        ear = slab([(0.02, 0.03), (-0.015, 0.035), (-0.025, 0.0), (-0.012, -0.03), (0.01, -0.035), (0.025, -0.0)], 0.014, 0.006, 2)
        A.add(ear, skin_c, skin_r, (s * 0.128, 0.015, 0.005), (0, s * 0.25, 0))
        A.add(sphere(0.007, 8), dk(0xd09070, 0.8) if not zombie else DARKZ, 0, (s * 0.136, 0.012, 0.004))
        if not zombie:
            A.add(sphere(0.017, 14, (1, 0.85, 0.7)), 0xf4f1ea, 0, (s * 0.046, 0.034, -0.1))
            A.add(cyl(0.0085, 0.0085, 0.003, 14), 0x4a3020, 0, (s * 0.046, 0.034, -0.1125), (PI / 2, 0, 0))
            A.add(cyl(0.0042, 0.0042, 0.002, 10), 0x0a0a0a, 0, (s * 0.046, 0.034, -0.114), (PI / 2, 0, 0))
            A.add(sphere(0.0018, 6), 0xffffff, 0, (s * 0.044, 0.037, -0.1155))
            lid = drop_faces(sphere(0.0185, 14, (1, 0.85, 0.75)), lambda c: c.y < 0.004)
            A.add(solidify(lid, 0.002), skin_c, skin_r, (s * 0.046, 0.035, -0.099), (0.25, 0, 0))
            brow = bezier((s * 0.024, 0.058, -0.112), (s * 0.05, 0.068, -0.115), (s * 0.072, 0.058, -0.1), 6)
            A.add(sweep(brow, [0.0035, 0.005, 0.005, 0.0045, 0.004, 0.003, 0.0025], 6), 0x2b1a0e, BROW)
    if not zombie:
        A.add(sweep(bezier((-0.022, -0.062, -0.116), (0, -0.066, -0.12), (0.022, -0.062, -0.116), 8), 0.0025, 6), 0x8a3e36, 0)

# ------------------------------------------------------------------ coiffures (pièce c_hair<n>, posée comme la tête)
def hair_cap(r=0.137, front_y=0.045, back_y=-0.06, side_y=-0.005, noise_amt=0.004, top=None):
    bm = sphere(r, 32)
    deform(bm, lambda x, y, z: (x, y * 0.86 + 0.05, z * 1.02 + 0.01))
    def cut(c):
        if c.z < -0.04:
            return c.y < front_y + (0.0 if abs(c.x) > 0.08 else 0.0)
        if abs(c.x) > 0.08 and c.z < 0.03:
            return c.y < side_y
        return c.y < back_y
    score(bm, [((0, 0, -0.04), (0, 0, 1)), ((0, 0, 0.03), (0, 0, 1)), ((0.08, 0, 0), (1, 0, 0)), ((-0.08, 0, 0), (1, 0, 0))] + [((0, y, 0), (0, 1, 0)) for y in (front_y, side_y, back_y)])
    drop_faces(bm, cut)
    if top is not None:   # rien sous un couvre-chef : les cheveux le traverseraient
        drop_faces(score(bm, [((0, top, 0), (0, 1, 0))]), lambda c: c.y > top)
    bm = solidify(bm, 0.008)
    return displace_noise(bm, noise_amt, 0.02, 5)

def hair(A, style, hairC=0x2b1a0e):
    if style == 0:   # cheveux courts texturés
        A.add(hair_cap(), hairC, HAIR)
        for i in range(9):  # mèches sur le dessus
            a = (i - 4) * 0.022
            A.add(sweep(bezier((a, 0.125, -0.1), (a + 0.01, 0.195, -0.02), (a, 0.15, 0.08), 6), [0.01, 0.013, 0.013, 0.012, 0.01, 0.007, 0.004], 6), hairC, HAIR)
    elif style == 1:  # casquette
        A.add(hair_cap(0.131, 0.055, -0.07, -0.03, 0.002, top=0.065), hairC, HAIR)
        crown = drop_faces(score(sphere(0.141, 32), [((0, 0, 0), (0, 1, 0))]), lambda c: c.y < 0.0)
        deform(crown, lambda x, y, z: (x, y * 1.0 + 0.04, z * 1.02 + 0.005))
        crown = solidify(crown, 0.006)
        A.add(crown, 0xff6b35, VEST)
        for k in range(6):
            a = k / 6 * 2 * PI
            A.add(sweep([(math.sin(a) * 0.1485 * math.cos(t), 0.04 + 0.1485 * math.sin(t), math.cos(a) * 0.1515 * math.cos(t) + 0.005) for t in (0.0, 0.4, 0.8, 1.2, 1.57)], 0.0025, 4), 0x803010, VESTDD)
        A.add(sphere(0.012, 10, (1, 0.5, 1)), 0x803010, VESTDD, (0, 0.187, 0.005))
        brim = slab([(-0.1, 0.0), (-0.07, -0.08), (0.0, -0.1), (0.07, -0.08), (0.1, 0.0)], 0.012, 0.004, axis='y')
        A.add(brim, 0x803010, VESTDD, (0, 0.05, -0.105), (-0.12, 0, 0))
        A.add(box(0.05, 0.03, 0.004, 0.001), 0xffffff, 0, (0, 0.095, -0.136), (0.38, 0, 0))
    elif style == 2:  # bonnet tricoté
        b = drop_faces(score(sphere(0.146, 36), [((0, 0.01, 0), (0, 1, 0))]), lambda c: c.y < 0.01)
        deform(b, lambda x, y, z: (x, y * 0.95 + 0.06, z * 1.02 + 0.005))
        b.normal_update()
        for v in b.verts:  # côtes du tricot
            a = math.atan2(v.co.x, v.co.z)
            v.co += v.normal * 0.0025 * math.sin(a * 40)
        A.add(solidify(b, 0.008), 0x2d2d33, 0)
        A.add(torus(0.136, 0.024, 36, 10), 0x24242a, 0, (0, 0.075, 0.008), (PI / 2, 0, 0), (1, 1, 1.04))
        A.add(sphere(0.035, 14), 0x3a3a44, 0, (0, 0.215, 0.01))
        A.add(hair_cap(0.133, 0.07, -0.07, -0.02, 0.003, top=0.08), hairC, HAIR)
    elif style == 3:  # casque tactique
        sh = drop_faces(score(sphere(0.158, 36), [((0, -0.02, 0), (0, 1, 0)), ((0, 0.06, 0), (0, 1, 0)), ((0, 0, -0.05), (0, 0, 1))]), lambda c: c.y < -0.02 or (c.z < -0.05 and c.y < 0.06))
        deform(sh, lambda x, y, z: (x, y * 0.88 + 0.055, z * 1.04 + 0.01))
        A.add(solidify(sh, 0.012), 0x4a4d3a, 0)
        for s in (-1, 1):  # rails latéraux, coussinets
            A.add(box(0.012, 0.025, 0.11, 0.003), 0x2b2d24, 0, (s * 0.158, 0.07, 0.005), (0, 0, -s * 0.15))
            A.add(cyl(0.035, 0.035, 0.03, 18, 0.006), 0x2a2a2a, 0, (s * 0.135, 0.0, 0.005), (0, 0, PI / 2))
        A.add(box(0.06, 0.04, 0.03, 0.006), 0x222222, 0, (0, 0.14, -0.13), (0.4, 0, 0))   # support de lunettes
        A.add(box(0.03, 0.03, 0.05, 0.005), 0x333333, 0, (0, 0.12, -0.16), (0.2, 0, 0))
        A.add(sweep([(-0.13, -0.02, -0.04), (-0.12, -0.09, -0.02), (0, -0.13, -0.05), (0.12, -0.09, -0.02), (0.13, -0.02, -0.04)], 0.005, 6), 0x1e1e1e, 0)  # jugulaire
        for i in range(5):
            A.add(box(0.025, 0.012, 0.004, 0.001), 0x3a3d2e, 0, (-0.05 + i * 0.025, 0.2065 - (i - 2) ** 2 * 0.0018, 0.01), (PI / 2, 0, 0))
    elif style == 4:  # crête
        A.add(hair_cap(0.134, 0.04, -0.05, 0.06, 0.002), hairC, HAIR, scale=(0.98, 0.98, 1))
        for i in range(7):
            z = -0.1 + i * 0.035
            ht = 0.1 - abs(i - 2.5) * 0.012
            A.add(sweep(bezier((0, 0.13, z), (0, 0.13 + ht * 0.6, z - 0.005), (0, 0.13 + ht, z + 0.02), 6), [0.028, 0.024, 0.02, 0.015, 0.01, 0.006, 0.002], 6), hairC, HAIR, scale=(0.5, 1, 1))
    elif style == 6:  # béret
        A.add(hair_cap(0.137, 0.03, -0.06, -0.01), hairC, HAIR)
        bt = sm(loft([(0.0, 0.135, 0.14), (0.02, 0.16, 0.16), (0.045, 0.17, 0.165), (0.06, 0.12, 0.12)], 24), 1)
        A.add(bt, 0x7a1f2b, 0, (0.015, 0.105, 0.01), (0, 0, -0.2))
        A.add(torus(0.135, 0.008, 32, 6), 0x3a0d14, 0, (0.0, 0.106, 0.01), (PI / 2, 0.0, -0.2), (1, 1.03, 1))
        A.add(sphere(0.018, 8), 0x5a141e, 0, (0.03, 0.175, 0.01))
        A.add(box(0.035, 0.04, 0.006, 0.002), 0xe5b72e, 0, (-0.09, 0.13, -0.09), (0, 0.6, 0.15))
    elif style == 7:  # bandana noué
        A.add(hair_cap(), hairC, HAIR)
        bd = drop_faces(score(sphere(0.143, 32), [((0, 0.025, 0), (0, 1, 0)), ((0, 0.14, 0), (0, 1, 0))]), lambda c: c.y < 0.025 or c.y > 0.14)
        deform(bd, lambda x, y, z: (x, y * 0.82 + 0.05, z * 1.03 + 0.01))
        A.add(solidify(bd, 0.005), 0xb3202a, 0)
        for i in range(10):
            a = i / 10 * 2 * PI
            A.add(sphere(0.006, 6), 0xf0f0f0, 0, (math.sin(a) * 0.144, 0.1, math.cos(a) * 0.148 + 0.01))
        A.add(sphere(0.022, 10), 0xb3202a, 0, (0, 0.09, 0.15))
        for k in (-1, 1):
            A.add(slab([(0, 0.0), (0.03, -0.01), (0.1, -0.03), (0.11, 0.0), (0.03, 0.015)], 0.008, 0.003), 0xb3202a, 0, (k * 0.012, 0.09, 0.155), (0.2, k * 0.3, k * 0.2))
    elif style == 8:  # couronne
        A.add(hair_cap(), hairC, HAIR)
        ring = lathe([(0.112, 0.0), (0.118, 0.0), (0.12, 0.06), (0.114, 0.06)], 32)
        A.add(ring, 0xe5b72e, 0, (0, 0.13, 0.01))
        for i in range(8):
            a = i / 8 * 2 * PI
            A.add(slab([(-0.025, 0), (0.025, 0), (0.0, 0.07)], 0.008, 0.002, axis='z'), 0xf2c94c, 0, (math.sin(a) * 0.117, 0.185, math.cos(a) * 0.117 + 0.01), (0, a, 0))
            A.add(sphere(0.008, 8), 0xf2c94c, 0, (math.sin(a) * 0.117, 0.258, math.cos(a) * 0.117 + 0.01))
            A.add(sphere(0.011, 10), [0xd7263d, 0x1f7ae0, 0x2ecc71][i % 3], 0, (math.sin(a) * 0.121, 0.16, math.cos(a) * 0.121 + 0.01))
        A.add(torus(0.117, 0.005, 32, 6), 0xc9a03a, 0, (0, 0.13, 0.01), (PI / 2, 0, 0))
    else:  # 5 : queue de cheval
        A.add(hair_cap(0.138, 0.045, -0.07), hairC, HAIR)
        A.add(torus(0.018, 0.007, 12, 6), 0x222222, 0, (0, 0.03, 0.145), (0.4, 0, 0))
        pts = [(0, 0.035, 0.15), (0, 0.0, 0.18), (0, -0.06, 0.19), (0, -0.13, 0.175), (0, -0.18, 0.15)]
        A.add(sweep(pts, [0.03, 0.04, 0.037, 0.028, 0.012], 10), hairC, HAIR, scale=(1, 1, 1))
        for i in range(6):
            a = i / 6 * 2 * PI
            A.add(sweep([(math.sin(a) * 0.02, -0.12, 0.18 + math.cos(a) * 0.01), (math.sin(a) * 0.03, -0.17, 0.16), (math.sin(a) * 0.02, -0.21, 0.14)], [0.01, 0.008, 0.002], 5), hairC, HAIR)

# ------------------------------------------------------------------ corps
def torso_shape():
    rings = [(0.0, 0.15, 0.1), (0.06, 0.152, 0.098), (0.16, 0.16, 0.104), (0.28, 0.185, 0.118, 0, -0.008), (0.38, 0.205, 0.122, 0, -0.008),
             (0.45, 0.205, 0.115), (0.5, 0.17, 0.095), (0.535, 0.1, 0.07), (0.55, 0.06, 0.05)]
    bm = sm(loft(rings, 20), 1)
    bump(bm, (0.0, 0.36, -0.12), 0.06, 0.01, sx=1.8)           # pectoraux
    for s in (-1, 1):
        bump(bm, (s * 0.08, 0.38, 0.11), 0.05, 0.006)           # omoplates
    return bm

def vest_parts(A, zombie=False):
    rings = [(0.1, 0.17, 0.118), (0.2, 0.18, 0.124, 0, -0.008), (0.3, 0.2, 0.134, 0, -0.01), (0.42, 0.216, 0.136, 0, -0.008), (0.47, 0.2, 0.126)]
    v = loft(rings, 20, caps=False)
    v = drop_faces(v, lambda c: c.y > 0.43 and abs(c.x) < 0.07)       # encolure
    A.add(solidify(sm(v, 1), 0.014), 0xff6b35, VEST)
    A.add(torus(0.17, 0.008, 28, 6), 0x803010, VESTD, (0, 0.105, -0.004), (PI / 2, 0, 0), (1.04, 0.72, 1))   # liseré bas
    # porte-chargeurs à rabat
    for x in (-0.085, 0.0, 0.085):
        A.add(box(0.072, 0.11, 0.045, 0.012), 0x803010, VESTD, (x, 0.2, -0.155))
        A.add(box(0.076, 0.035, 0.05, 0.01), 0x803010, VESTD, (x, 0.265, -0.158), (0.15, 0, 0))
        A.add(box(0.03, 0.012, 0.004, 0.002), 0x111111, 0, (x, 0.258, -0.186))
        A.add(box(0.05, 0.05, 0.03, 0.006), 0xc9a14a if not zombie else 0x553322, 0, (x, 0.29, -0.152))   # haut du chargeur
    # sangles MOLLE
    for i in range(3):
        A.add(box(0.3, 0.012, 0.006, 0.002), 0x803010, VESTDD, (0, 0.33 + i * 0.03, -0.141 + i * 0.001))
    A.add(box(0.11, 0.07, 0.04, 0.01), 0x803010, VESTD, (-0.11, 0.39, -0.148))     # poche radio
    A.add(box(0.05, 0.06, 0.03, 0.008), 0x222222, 0, (-0.11, 0.42, -0.155))
    A.add(sweep([(-0.135, 0.44, -0.15), (-0.14, 0.52, -0.15), (-0.145, 0.58, -0.14)], [0.006, 0.005, 0.003], 6), 0x111111, 0)
    A.add(box(0.07, 0.045, 0.006, 0.002), 0x803010, VESTDD, (0.1, 0.4, -0.138))   # écusson velcro
    A.add(box(0.05, 0.025, 0.002, 0.001), 0xe8e8e8, 0, (0.1, 0.402, -0.142))
    for s in (-1, 1):   # bretelles rembourrées
        A.add(box(0.065, 0.04, 0.3, 0.012), 0x803010, VESTD, (s * 0.12, 0.49, -0.005), (0, 0, s * 0.05))
        A.add(box(0.022, 0.12, 0.2, 0.008), 0x803010, VESTD, (s * 0.192, 0.27, 0.0))           # ceinture latérale
        A.add(box(0.03, 0.02, 0.006, 0.002), METAL, 0, (s * 0.07, 0.45, -0.137))
    A.add(sweep([(-0.04, 0.47, 0.135), (0, 0.5, 0.15), (0.04, 0.47, 0.135)], 0.008, 6), 0x111111, 0)   # poignée de traction

def torso(A, zombie=False):
    A.add(wrinkles(torso_shape(), 0.3, 0.0, 0.005, 30), 0x2f3640, SHIRT)
    A.add(torus(0.075, 0.022, 20, 8), 0x2f3640, SHIRT, (0, 0.535, 0), (PI / 2, 0, 0))
    A.add(loft([(0.53, 0.058, 0.055), (0.6, 0.054, 0.052), (0.66, 0.056, 0.054)], 14), 0xf3cfae, SKIN)    # cou
    bump_n = 1
    vest_parts(A)

def backpack(A):
    A.add(sm(box(0.3, 0.38, 0.15, 0.04), 1), 0x2a3038, PACK, (0, 0.29, 0.205))
    A.add(box(0.24, 0.15, 0.06, 0.02), 0x20252c, PACKD, (0, 0.19, 0.29))
    A.add(box(0.2, 0.012, 0.012, 0.004), 0x111111, 0, (0, 0.27, 0.32))   # fermeture éclair
    A.add(box(0.012, 0.03, 0.006, 0.002), METAL, 0, (0.08, 0.265, 0.326))
    for s in (-1, 1):
        A.add(box(0.05, 0.25, 0.07, 0.018), 0x20252c, PACKD, (s * 0.16, 0.27, 0.2))
        A.add(box(0.03, 0.2, 0.008, 0.003), 0x111111, 0, (s * 0.07, 0.3, 0.282))
    A.add(cyl(0.055, 0.055, 0.32, 20, 0.012), 0x3a3f2a, 0, (0, 0.51, 0.2), (0, 0, PI / 2))   # tapis de sol
    for s in (-1, 1):
        A.add(torus(0.058, 0.006, 20, 5), 0x111111, 0, (s * 0.09, 0.51, 0.2), (0, PI / 2, 0))
    A.add(sweep([(-0.03, 0.47, 0.13), (0, 0.5, 0.135), (0.03, 0.47, 0.13)], 0.007, 6), 0x111111, 0)

def hips(A):
    p = sm(loft([(-0.1, 0.17, 0.11), (-0.04, 0.18, 0.115), (0.04, 0.175, 0.11), (0.1, 0.155, 0.1)], 18), 1)
    A.add(p, 0x2c3440, PANTS)
    A.add(solidify(loft([(0.07, 0.181, 0.118), (0.105, 0.177, 0.114)], 24, caps=False), 0.008), STRAP, 0)
    A.add(box(0.06, 0.045, 0.012, 0.004), METAL, 0, (0, 0.087, -0.122))
    A.add(box(0.04, 0.025, 0.014, 0.002), 0x5a5f66, 0, (0, 0.087, -0.125))
    for x in (-0.12, -0.06, 0.06, 0.12):  # passants
        A.add(box(0.012, 0.05, 0.012, 0.003), 0x2c3440, PANTSD, (x, 0.085, -0.122 + abs(x) * 0.1))
    # étui de cuisse avec pistolet
    A.add(box(0.025, 0.14, 0.012, 0.004), STRAP, 0, (0.19, 0.02, 0.0))
    A.add(box(0.05, 0.17, 0.12, 0.015), 0x1d1f22, 0, (0.205, -0.1, 0.0))
    A.add(box(0.035, 0.05, 0.05, 0.008), 0x2a2d31, 0, (0.205, 0.0, 0.03))
    A.add(sweep([(0.18, -0.1, -0.07), (0.23, -0.1, 0.0), (0.18, -0.1, 0.07)], 0.006, 6), STRAP, 0)

def thigh(A, side):
    t = sm(loft([(0.02, 0.095, 0.1), (-0.05, 0.096, 0.1), (-0.15, 0.09, 0.094), (-0.27, 0.08, 0.083), (-0.37, 0.072, 0.076), (-0.43, 0.07, 0.074)], 16), 1)
    A.add(wrinkles(t, -0.3, -0.43, 0.005, 50, side), 0x2c3440, PANTS)
    A.add(box(0.03, 0.13, 0.11, 0.012), 0x2c3440, PANTSD, (side * 0.085, -0.2, -0.005))     # poche cargo
    A.add(box(0.034, 0.03, 0.115, 0.008), 0x2c3440, PANTSD, (side * 0.088, -0.13, -0.005))
    A.add(box(0.006, 0.012, 0.03, 0.002), 0x111111, 0, (side * 0.104, -0.13, -0.005))

def shin(A, zombie=False):
    s = sm(loft([(0.03, 0.074, 0.077), (-0.06, 0.075, 0.08), (-0.14, 0.074, 0.08, 0, 0.005), (-0.25, 0.064, 0.068), (-0.32, 0.062, 0.064)], 16), 1)
    A.add(wrinkles(s, 0.03, -0.08, 0.005, 50, 3), 0x2c3440, PANTS)
    # rangers : tige, avant arrondi, semelle crantée, lacets
    boot = slab([(0.07, -0.29), (0.07, -0.44), (0.06, -0.465), (-0.2, -0.465), (-0.215, -0.44), (-0.2, -0.4), (-0.12, -0.38), (-0.06, -0.33), (-0.06, -0.29)], 0.125, 0.03, 3)
    A.add(boot, BOOT, 0, (0, 0, 0.0))
    A.add(torus(0.072, 0.01, 18, 6), 0x2a2622, 0, (0, -0.29, 0.005), (PI / 2, 0, 0))
    sole = slab([(0.075, -0.46), (0.075, -0.49), (-0.215, -0.49), (-0.225, -0.465), (-0.21, -0.455), (0.065, -0.455)], 0.13, 0.006)
    A.add(sole, SOLE, 0)
    for i in range(7):
        A.add(box(0.12, 0.008, 0.012, 0.002), SOLE, 0, (0, -0.492, -0.19 + i * 0.04))
    for i in range(5):
        y, z = -0.31 - i * 0.022, -0.065 - i * 0.012
        A.add(sweep([(-0.03, y, z - 0.004), (0.0, y - 0.006, z - 0.012), (0.03, y, z - 0.004)], 0.0035, 5), 0x555555, 0)
        for x in (-0.034, 0.034):
            A.add(sphere(0.005, 6), METAL, 0, (x, y, z))
    A.add(box(0.11, 0.025, 0.06, 0.008), 0x2a2622, 0, (0, -0.44, -0.18))   # renfort de la pointe

def knee_pads(A):
    p = drop_faces(score(sphere(0.085, 20, (1.1, 1.2, 1)), [((0, 0, -0.02), (0, 0, 1))]), lambda c: c.z > -0.02)
    A.add(solidify(p, 0.014), 0x2b2e33, 0, (0, -0.02, 0.0))
    for y in (0.05, -0.08):
        A.add(torus(0.08, 0.007, 20, 5), STRAP, 0, (0, y, 0.0), (PI / 2, 0, 0), (1, 1, 1.0))

def upper_arm(A, side, patch=False):
    A.add(sm(loft([(0.06, 0.06, 0.06), (0.03, 0.085, 0.08), (-0.06, 0.075, 0.072), (-0.16, 0.066, 0.064), (-0.27, 0.06, 0.058), (-0.32, 0.056, 0.055)], 14), 1), 0x2f3640, SHIRT)
    sh = drop_faces(score(sphere(0.084, 20, (1.05, 0.62, 1.0)), [((0, -0.005, 0), (0, 1, 0))]), lambda c: c.y < -0.005)
    A.add(solidify(sh, 0.01), 0xff6b35, VEST, (0, 0.02, 0))
    if patch:
        A.add(box(0.012, 0.075, 0.065, 0.006), 0x803010, VESTD, (side * 0.072, -0.11, 0))
        A.add(box(0.004, 0.04, 0.04, 0.001), 0xd0d0d0, 0, (side * 0.079, -0.11, 0))

def forearm(A, side, zombie=False, sleeve=True):
    A.add(sm(loft([(0.04, 0.058, 0.056), (-0.04, 0.062, 0.06), (-0.12, 0.056, 0.054), (-0.2, 0.052, 0.05)], 14), 1), 0x2f3640, SHIRT if sleeve else SKIN)
    if sleeve:
        A.add(torus(0.056, 0.014, 18, 7), 0x2f3640, SHIRTD, (0, -0.2, 0), (PI / 2, 0, 0))   # manche retroussée
    A.add(loft([(-0.2, 0.045, 0.042), (-0.25, 0.04, 0.036)], 12), 0xf3cfae, SKIN)            # poignet
    glove_hand(A, side, zombie)

def glove_hand(A, side, zombie=False, y0=-0.25, col=GLOVE, role=0):
    # paume légèrement refermée sur une poignée
    A.add(box(0.09, 0.1, 0.045, 0.016), col, role, (0, y0 - 0.055, 0))
    if not zombie:
        A.add(box(0.07, 0.03, 0.012, 0.004), 0x3a3e45, 0, (0, y0 - 0.03, -0.022))   # protection dos de la main
    for i in range(4):
        x = -0.03 + i * 0.02
        L1 = 0.035 - abs(i - 1.3) * 0.004
        base = Vector((x, y0 - 0.1, 0.005))
        p1 = base + Vector((0, -L1 * 0.8, L1 * 0.6))
        p2 = p1 + Vector((0, -0.006, 0.026))
        p3 = p2 + Vector((0, 0.012, 0.012))
        A.add(sweep([tuple(base), tuple(p1), tuple(p2), tuple(p3)], [0.0105, 0.0098, 0.009, 0.0085], 7), col if not zombie else 0x5f6b48, role)
        if not zombie:
            A.add(sphere(0.008, 7), 0x3a3e45, 0, tuple(base + Vector((0, -0.002, -0.008))))
    th = [(side * -0.042, y0 - 0.04, 0.012), (side * -0.055, y0 - 0.07, 0.03), (side * -0.045, y0 - 0.095, 0.05), (side * -0.03, y0 - 0.105, 0.058)]
    A.add(sweep(th, [0.013, 0.011, 0.0095, 0.009], 7), col if not zombie else 0x5f6b48, role)

def on_torso(x, y, off=0.0):
    """profondeur (z avant) de la surface du torse au point (x, y)"""
    T = [(0.0, 0.147, 0.098), (0.16, 0.156, 0.103), (0.28, 0.178, 0.124), (0.38, 0.197, 0.129), (0.45, 0.197, 0.112), (0.5, 0.16, 0.09), (0.55, 0.06, 0.05)]
    y = max(0.0, min(0.549, y))
    for (a, ra, za), (b, rb, zb) in zip(T, T[1:]):
        if a <= y <= b:
            t = (y - a) / (b - a)
            rx, rz = ra + (rb - ra) * t, za + (zb - za) * t
            return -(rz + off) * math.sqrt(max(0.02, 1 - (x / rx) ** 2))

def splat(w, h, seed, surf, x=0.0, y=0.0, n=16):
    """tache aux bords irréguliers qui épouse une surface : surf(x, y) donne la profondeur"""
    rnd = random.Random(seed)
    bm = bmesh.new()
    rad = [0.72 + 0.4 * rnd.random() for _ in range(n)]
    rings = []
    for k in (0.5, 1.0):
        ring = []
        for i in range(n):
            a = i / n * 2 * PI
            r = k * (rad[i] if k == 1.0 else 1.0)
            px, py = x + math.cos(a) * r * w / 2, y + math.sin(a) * r * h / 2
            ring.append(bm.verts.new((px, py, surf(px, py) + (0.004 if k == 1.0 else 0.0))))
        rings.append(ring)
    c = bm.verts.new((x, y, surf(x, y)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((rings[0][j], rings[0][i], c))
        bm.faces.new((rings[1][j], rings[1][i], rings[0][i], rings[0][j]))
    return bm

# ------------------------------------------------------------------ zombies (rôles : 1 peau, 3 chemise, 4 pantalon, 2 cheveux)
def z_tear(bm, y_edge, amt=0.02, seed=1):
    """bord déchiré et irrégulier"""
    rnd = random.Random(seed)
    for v in bm.verts:
        if abs(v.co.y - y_edge) < 0.02:
            v.co.y += (noise.noise(Vector((v.co.x * 30 + seed, 0, v.co.z * 30))) * amt)
    return bm

def zombie_parts():
    A = Asset('z_hips', 0.25)
    A.add(sm(loft([(-0.1, 0.165, 0.108), (-0.04, 0.172, 0.112), (0.04, 0.17, 0.108), (0.1, 0.15, 0.098)], 18), 1), 0x3a3e48, PANTS)
    A.add(solidify(loft([(0.07, 0.176, 0.116), (0.1, 0.172, 0.112)], 24, caps=False), 0.006), 0x2a2018, 0)
    A.add(splat(0.12, 0.09, 5, lambda u, v: -0.117 * math.sqrt(max(0.02, 1 - (u / 0.178) ** 2)), 0.07, 0.0), BLOOD, 0)
    A = Asset('z_thigh', 0.25)
    t = sm(loft([(0.02, 0.092, 0.098), (-0.1, 0.088, 0.092), (-0.27, 0.078, 0.082), (-0.43, 0.068, 0.072)], 16), 1)
    A.add(displace_noise(t, 0.006, 0.03, 9), 0x3a3e48, PANTS)
    A.add(box(0.06, 0.07, 0.03, 0.01), DARKZ, 0, (0.03, -0.28, -0.07), (0, 0, 0.4))
    A.add(box(0.05, 0.04, 0.02, 0.008), 0x9aa489, SKIN, (0.03, -0.28, -0.078), (0, 0, 0.4))   # peau sous la déchirure
    A = Asset('z_shin', 0.25)
    s = sm(loft([(0.03, 0.072, 0.075), (-0.14, 0.072, 0.078, 0, 0.005), (-0.3, 0.062, 0.064), (-0.36, 0.064, 0.064)], 16), 1)
    A.add(z_tear(displace_noise(s, 0.005, 0.03, 11), -0.36, 0.03), 0x3a3e48, PANTS)
    shoe = slab([(0.06, -0.36), (0.06, -0.45), (-0.19, -0.45), (-0.2, -0.41), (-0.1, -0.37), (-0.05, -0.34)], 0.12, 0.03, 3)
    A.add(displace_noise(shoe, 0.004, 0.02, 12), 0x2a241e, 0)
    A.add(slab([(0.065, -0.445), (0.065, -0.47), (-0.2, -0.47), (-0.2, -0.445)], 0.125, 0.005), 0x16120e, 0)
    A = Asset('z_torso', 0.25)
    tb = torso_shape()
    deform(tb, lambda x, y, z: (x * 0.96, y, z * 0.98 + (0.01 if y > 0.3 else 0)))
    A.add(z_tear(displace_noise(tb, 0.006, 0.03, 13), 0.0, 0.04), 0x6b5d45, SHIRT)
    A.add(loft([(0.53, 0.055, 0.052), (0.6, 0.052, 0.05), (0.66, 0.054, 0.052)], 14), 0x86966a, SKIN, (0, -0.02, 0.01))
    for (x, y, w, h, r) in [(-0.07, 0.3, 0.14, 0.11, 0.3), (0.1, 0.12, 0.08, 0.16, 0.0), (0.05, 0.45, 0.06, 0.05, -0.4)]:
        A.add(splat(w * 1.2, h * 1.2, int(w * 1000), lambda u, v: on_torso(u, v, 0.008), x, y), BLOOD, 0)
    A.add(splat(0.16, 0.18, 12, lambda u, v: on_torso(u, v, 0.012), 0.075, 0.36), 0x86966a, SKIN)          # chair à nu
    for i in range(4):  # côtes
        A.add(sweep(bezier((0.03, 0.42 - i * 0.035, -0.128), (0.08, 0.425 - i * 0.035, -0.136), (0.13, 0.41 - i * 0.035, -0.126), 6), 0.006, 6), BONE, 0)
    A.add(splat(0.1, 0.08, 77, lambda u, v: on_torso(u, v, 0.009), -0.1, 0.06), DARKZ, 0)
    A = Asset('z_tie', 0.25)
    A.add(slab([(-0.012, 0.0), (0.012, 0.0), (0.025, -0.2), (0.0, -0.25), (-0.025, -0.2)], 0.008, 0.002, axis='z'), 0x7a1820, 0, (0.01, 0.5, -0.135), (0, 0, 0.1))
    A.add(box(0.03, 0.025, 0.015, 0.006), 0x5a1018, 0, (0.0, 0.505, -0.132))
    for s in (-1, 1):
        pts = [(0, 0), (s * 0.05, -0.02), (s * 0.045, -0.06), (0.0, -0.03)]
        A.add(slab(pts if s > 0 else list(reversed(pts)), 0.006, 0.002, axis='z'), 0xcfc9b6, SHIRT, (s * 0.01, 0.53, -0.1), (0, s * 0.3, 0))
    A = Asset('z_overalls', 0.25)
    ov = loft([(0.03, 0.18, 0.12), (0.15, 0.17, 0.118), (0.3, 0.18, 0.124)], 18, caps=False)
    A.add(solidify(sm(ov, 1), 0.01), 0x34557a, PANTS)
    A.add(box(0.14, 0.13, 0.02, 0.01), 0x34557a, PANTS, (0, 0.33, -0.12))
    A.add(box(0.07, 0.05, 0.022, 0.006), 0x2c4868, 0, (0, 0.34, -0.124))
    for x in (-0.1, 0.1):
        A.add(sweep([(x, 0.34, -0.125), (x * 1.1, 0.5, -0.06), (x * 1.1, 0.52, 0.06), (x, 0.3, 0.13)], 0.012, 6, cap=True), 0x34557a, PANTS, scale=(1, 1, 1))
        A.add(sphere(0.01, 8), METAL, 0, (x, 0.35, -0.135))
    A = Asset('z_head', 0.12)
    A.add(head_shape(zombie=True), 0x86966a, SKIN)
    for s in (-1, 1):
        A.add(sphere(0.022, 10, (1.1, 0.9, 0.6)), DARKZ, 0, (s * 0.046, 0.032, -0.098))
        ear = slab([(0.02, 0.03), (-0.015, 0.035), (-0.025, 0.0), (-0.012, -0.03), (0.01, -0.035), (0.025, -0.0)], 0.014, 0.006, 2)
        A.add(ear, 0x86966a, SKIN, (s * 0.126, 0.01, 0.005), (0, s * 0.25, 0))
    A.add(box(0.065, 0.04, 0.03, 0.01), 0x2a0606, 0, (0, -0.075, -0.1))
    for x in (-0.024, -0.008, 0.008, 0.024):
        A.add(box(0.011, 0.016, 0.01, 0.003), 0xd8d0b8, 0, (x, -0.058, -0.112), (0, 0, x * 3))
        A.add(box(0.011, 0.012, 0.01, 0.003), 0xc8c0a0, 0, (x * 0.9, -0.093, -0.108), (0, 0, -x * 3))
    A.add(splat(0.075, 0.06, 8, lambda u, v: -math.sqrt(max(0.001, 0.1345 ** 2 - u * u - ((v - 0.02) / 1.12) ** 2)) + 0.012, 0.035, 0.07, 12), BLOOD, 0)
    cap = hair_cap(0.132, 0.06, -0.05, 0.0, 0.008)
    drop_faces(cap, lambda c: noise.noise(Vector((c.x * 25, c.y * 25, c.z * 25))) > 0.25)
    A.add(cap, 0x2b2418, HAIR)
    A = Asset('z_upper', 0.25)
    A.add(sm(loft([(0.06, 0.058, 0.058), (0.02, 0.078, 0.074), (-0.1, 0.068, 0.066), (-0.25, 0.06, 0.058), (-0.31, 0.056, 0.054)], 14), 1), 0x6b5d45, SHIRT)
    A = Asset('z_fore', 0.25)
    f = sm(loft([(0.03, 0.054, 0.052), (-0.1, 0.054, 0.052), (-0.2, 0.046, 0.044), (-0.24, 0.04, 0.036)], 14), 1)
    A.add(displace_noise(f, 0.004, 0.02, 21), 0x86966a, SKIN)
    A.add(splat(0.07, 0.08, 6, lambda u, v: -0.053 * math.sqrt(max(0.02, 1 - (u / 0.055) ** 2)), 0, -0.14, 12), BLOOD, 0)
    A.add(box(0.08, 0.1, 0.04, 0.014), 0x86966a, SKIN, (0, -0.29, 0))
    for i in range(4):
        x = -0.03 + i * 0.02
        pts = [(x, -0.33, -0.005), (x, -0.37, -0.02), (x, -0.39, -0.045), (x, -0.385, -0.06)]
        A.add(sweep(pts, [0.009, 0.008, 0.007, 0.004], 6), 0x5f6b48, 0)
    A.add(sweep([(-0.04, -0.27, -0.01), (-0.055, -0.31, -0.03), (-0.045, -0.335, -0.05)], [0.011, 0.009, 0.006], 6), 0x5f6b48, 0)

# ------------------------------------------------------------------ bras à la première personne (le long de +Z, main à z = 0)

def view_arm():
    A = Asset('v_arm', 0.15)
    A.add(sm(loft([(0.47, 0.05, 0.052), (0.36, 0.056, 0.058), (0.2, 0.054, 0.056), (0.09, 0.05, 0.05)], 16), 1), 0x2f3640, SHIRT, (0, 0, 0), (PI / 2, 0, 0))
    A.add(torus(0.054, 0.014, 18, 7), 0x2f3640, SHIRTD, (0, 0, 0.085))
    A.add(loft([(0.09, 0.044, 0.042), (0.03, 0.04, 0.036)], 12), 0xd9a07a, 0, (0, 0, 0), (PI / 2, 0, 0))
    # main gantée : pièce du personnage (le long de -Y) tournée le long de -Z
    glove_hand(Xf(A, xform((0, 0, 0.035), (PI / 2, 0, 0))), 1, False, 0.0)

# ------------------------------------------------------------------ détails des personnages
def stitches(A, p0, p1, n, ln=0.007, col=0x9a9a9a, nz=(0, 0, -1)):
    """couture : petits points le long d'un segment"""
    a, b = Vector(p0), Vector(p1)
    for i in range(n):
        p = a.lerp(b, (i + 0.5) / n)
        A.add(box(0.0022, ln, 0.0022), col, 0, tuple(p), (0, 0, math.atan2(b.x - a.x, -(b.y - a.y))))

def buckle(A, pos, rot=(0, 0, 0), w=0.034, h=0.026):
    """boucle à clip en plastique"""
    X = Xf(A, xform(pos, rot))
    X.add(box(w, h, 0.007, 0.002), 0x15171a, 0)
    X.add(box(w * 0.5, h * 0.62, 0.004, 0.001), 0x34383e, 0, (0, 0, -0.0045))
    X.add(box(w * 1.12, h * 0.16, 0.009, 0.001), 0x15171a, 0, (0, h * 0.42, 0))

def det_head(A):
    for s in (-1, 1):
        A.add(sphere(0.0042, 7), 0x3a1a14, 0, (s * 0.0095, -0.0285, -0.137))                        # narines
        lid = drop_faces(sphere(0.0182, 12, (1, 0.8, 0.72)), lambda c: c.y > -0.0075)
        A.add(solidify(lid, 0.0018), 0xf3cfae, SKIN, (s * 0.046, 0.034, -0.0995))                   # paupière basse
        lash = bezier((s * 0.03, 0.0395, -0.1125), (s * 0.046, 0.0485, -0.1185), (s * 0.063, 0.039, -0.109), 6)
        A.add(sweep(lash, 0.0013, 4), 0x1a100a, BROW)                                               # cils
        A.add(sweep(bezier((s * 0.1345, 0.036, 0.0), (s * 0.141, 0.03, 0.02), (s * 0.1335, -0.004, 0.018), 6), 0.0035, 5), 0xf3cfae, SKIN)   # pli de l'oreille
    up = bezier((-0.023, -0.0605, -0.1165), (0, -0.054, -0.1245), (0.023, -0.0605, -0.1165), 8)
    A.add(sweep(up, [0.001, 0.0028, 0.0038, 0.0042, 0.0034, 0.0042, 0.0038, 0.0028, 0.001], 6), 0xb5685c, 0)
    lo = bezier((-0.02, -0.0655, -0.1165), (0, -0.0765, -0.1235), (0.02, -0.0655, -0.1165), 8)
    A.add(sweep(lo, [0.001, 0.003, 0.0042, 0.0048, 0.005, 0.0048, 0.0042, 0.003, 0.001], 6), 0xb5685c, 0)

def accessories():
    """accessoires de visage, choisis au hasard par le jeu (repère de la tête)"""
    A = Asset('c_acc0', 0.1)                                                                       # barbe fournie
    b = score(head_shape(0.1335), [((0, -0.028, 0), (0, 1, 0)), ((0.07, -0.028, 0), (-1.1, 1, 0)), ((-0.07, -0.028, 0), (1.1, 1, 0)), ((0, 0, -0.005), (0, 0, 1)), ((0.03, 0, 0), (1, 0, 0)), ((-0.03, 0, 0), (1, 0, 0)), ((0, -0.083, 0), (0, 1, 0))])
    drop_faces(b, lambda c: c.y > -0.028 - max(0, abs(c.x) - 0.07) * -1.1 or c.z > -0.005 or (abs(c.x) < 0.03 and c.y > -0.083 and c.z < -0.08))
    b = displace_noise(solidify(b, 0.01), 0.006, 0.012, 8)
    A.add(b, 0x2b1a0e, HAIR)
    A.add(sweep(bezier((-0.036, -0.062, -0.112), (0, -0.034, -0.142), (0.036, -0.062, -0.112), 10), [0.004, 0.006, 0.0075, 0.008, 0.0075, 0.006, 0.0075, 0.008, 0.0075, 0.006, 0.004], 7), 0x2b1a0e, HAIR)
    A = Asset('c_acc1', 0.1)                                                                       # lunettes de soleil
    for s in (-1, 1):
        ln = slab([(-0.028, 0.012), (0.026, 0.015), (0.03, 0.004), (0.02, -0.018), (-0.014, -0.02), (-0.028, -0.006)], 0.005, 0.002, axis='z')
        A.add(ln, 0x0c0e12, 0, (s * 0.042, 0.034, -0.136), (0, -s * 0.22, 0), (s, 1, 1) if s > 0 else (1, 1, 1))
        A.add(box(0.02, 0.0018, 0.001), 0x9fb6cc, 0, (s * 0.046, 0.041, -0.1405), (0, -s * 0.22, 0.25))
        A.add(sweep([(s * 0.068, 0.042, -0.13), (s * 0.118, 0.04, -0.075), (s * 0.143, 0.034, 0.0), (s * 0.142, 0.015, 0.028)], 0.0032, 5), 0x15171a, 0)
    A.add(sweep([(-0.016, 0.04, -0.142), (0, 0.044, -0.147), (0.016, 0.04, -0.142)], 0.003, 5), 0x15171a, 0)
    A = Asset('c_acc2', 0.1)                                                                       # casque radio à tour de nuque
    A.add(sweep([(-0.15, 0.015, 0.012), (-0.138, 0.0, 0.09), (-0.08, -0.012, 0.15), (0, -0.016, 0.168), (0.08, -0.012, 0.15), (0.138, 0.0, 0.09), (0.15, 0.015, 0.012)], 0.006, 7), 0x1c1e21, 0)
    for s in (-1, 1):
        A.add(cyl(0.036, 0.04, 0.03, 20, 0.006), 0x2f3338, 0, (s * 0.153, 0.012, 0.004), (0, 0, -s * PI / 2))
        A.add(cyl(0.022, 0.022, 0.006, 16, 0.002), 0xff6b35, VEST, (s * 0.169, 0.012, 0.004), (0, 0, PI / 2))
        A.add(torus(0.034, 0.01, 20, 6), 0x121314, 0, (s * 0.137, 0.012, 0.004), (0, PI / 2, 0))
    A.add(sweep(bezier((-0.16, -0.006, -0.018), (-0.15, -0.07, -0.11), (-0.035, -0.072, -0.148), 10), 0.003, 6), 0x1c1e21, 0)
    A.add(capsule(0.0085, 0.014, 10), 0x121314, 0, (-0.032, -0.072, -0.149), (0, 0, PI / 2))
    A = Asset('c_acc3', 0.12)                                                                      # foulard noué
    sc = sm(loft([(-0.165, 0.112, 0.118, 0, -0.012), (-0.135, 0.118, 0.13, 0, -0.018), (-0.1, 0.104, 0.12, 0, -0.012), (-0.075, 0.108, 0.122, 0, -0.008)], 24, caps=False), 1)
    A.add(solidify(displace_noise(sc, 0.008, 0.05, 4), 0.008), 0x8a7a55, VESTDD)
    for i in range(3):
        A.add(sweep([(math.sin(a / 12 * 2 * PI) * (0.119 - i * 0.004), -0.15 + i * 0.026 + 0.006 * math.sin(a * 1.3 + i), math.cos(a / 12 * 2 * PI) * 0.129 - 0.015) for a in range(12)], 0.009, 6, closed=True), 0x8a7a55, VESTDD)
    A.add(slab([(-0.06, 0.0), (0.06, 0.0), (0.035, -0.07), (0.0, -0.105), (-0.035, -0.07)], 0.014, 0.004, axis='z'), 0x8a7a55, VESTDD, (0, -0.13, -0.146), (-0.18, 0, 0))
    A = Asset('c_acc4', 0.1)                                                                       # demi-masque tactique
    m = score(head_shape(0.1345), [((0, 0.012, 0), (0.25, 1, 0)), ((0, 0.012, 0), (-0.25, 1, 0)), ((0, 0, 0), (0, 0, 1)), ((0, -0.12, 0), (0, 1, 0))])
    drop_faces(m, lambda c: c.y > 0.012 - abs(c.x) * 0.25 or c.z > 0.0 or c.y < -0.12)
    A.add(solidify(m, 0.006), 0x24272b, 0)
    for s in (-1, 1):
        A.add(cyl(0.017, 0.019, 0.014, 16, 0.003), 0x34383e, 0, (s * 0.052, -0.066, -0.117), (PI / 2, 0, s * 0.5))
        for i in range(3):
            A.add(box(0.02, 0.0024, 0.003), 0x0c0d0f, 0, (s * 0.056, -0.06 - i * 0.006, -0.1255), (0, -s * 0.5, 0))
        A.add(sweep([(s * 0.1, -0.02, -0.075), (s * 0.142, -0.012, 0.0), (s * 0.118, -0.005, 0.09), (0, 0.0, 0.158)], 0.005, 5), 0x15171a, 0)
    for i in range(4):
        A.add(box(0.026 - i * 0.003, 0.0026, 0.004), 0x0c0d0f, 0, (0, -0.05 - i * 0.009, -0.137 + i * 0.002))

def det_torso(A):
    # plaque d'identité et chaînette
    A.add(sweep([(-0.05, 0.505, -0.075), (-0.03, 0.45, -0.146), (0.0, 0.415, -0.156), (0.03, 0.45, -0.146), (0.05, 0.505, -0.075)], 0.0022, 5), 0xb9bec5, 0)
    for k in (-1, 1):
        A.add(box(0.018, 0.03, 0.0025, 0.001), 0xc9ced4, 0, (k * 0.005, 0.397, -0.158 - (k > 0) * 0.003), (0.05, 0, k * 0.16))
    # grenade, mousqueton et ciseaux accrochés à la sangle
    A.add(sphere(0.022, 12, (1, 1.2, 1)), 0x55663a, 0, (0.135, 0.315, -0.158))
    A.add(cyl(0.008, 0.009, 0.014, 8, 0.001), METAL, 0, (0.135, 0.345, -0.158))
    A.add(torus(0.008, 0.0015, 10, 4), 0xc9ced4, 0, (0.147, 0.35, -0.16))
    A.add(torus(0.012, 0.0022, 14, 5), METAL, 0, (0.045, 0.37, -0.15), (0, 0.4, 0), (0.7, 1.2, 1))
    # marquages : bande nominative, points de couture des poches
    for i in range(6):
        A.add(box(0.0045, 0.013 if i % 3 else 0.009, 0.001), 0x22252a, 0, (0.084 + i * 0.0068, 0.4025, -0.1435))
    for x in (-0.085, 0.0, 0.085):
        for s in (-1, 1):
            stitches(A, (x + s * 0.031, 0.235, -0.1782), (x + s * 0.031, 0.155, -0.1782), 6)
        A.add(box(0.006, 0.04, 0.003, 0.001), 0x111111, 0, (x, 0.288, -0.1695))
    # flancs : trousse de secours, talkie, porte-gourde
    A.add(box(0.03, 0.09, 0.1, 0.012), 0x7d2a2a, 0, (-0.198, 0.17, 0.015))
    A.add(box(0.003, 0.034, 0.011), 0xf0f0f0, 0, (-0.2135, 0.175, 0.015)); A.add(box(0.0036, 0.011, 0.034), 0xf0f0f0, 0, (-0.2135, 0.175, 0.015))
    A.add(box(0.03, 0.095, 0.09, 0.012), 0x803010, VESTD, (0.196, 0.17, 0.01))
    A.add(box(0.033, 0.03, 0.094, 0.006), 0x803010, VESTDD, (0.197, 0.212, 0.01))
    # radio : boutons et cordon spiralé
    for i in range(2):
        A.add(cyl(0.006, 0.006, 0.012, 8, 0.001), 0x111111, 0, (-0.1 - i * 0.018, 0.454, -0.155))
    pts = []
    for i in range(41):
        t = i / 40
        c = Vector((-0.09, 0.43, -0.168)).lerp(Vector((-0.135, 0.49, -0.1)), t)
        pts.append((c.x + 0.006 * math.sin(t * 50), c.y - 0.03 * math.sin(t * PI), c.z + 0.006 * math.cos(t * 50)))
    A.add(sweep(pts, 0.0018, 4), 0x111111, 0)
    # dos du gilet (visible sans sac) : plaque, sangles, poche
    A.add(box(0.25, 0.27, 0.02, 0.01), 0x803010, VESTD, (0, 0.3, 0.139))
    for i in range(4):
        A.add(box(0.22, 0.014, 0.006, 0.002), 0x803010, VESTDD, (0, 0.21 + i * 0.05, 0.1505))
        for x in (-0.075, -0.025, 0.025, 0.075):
            A.add(box(0.003, 0.012, 0.0018), 0x111111, 0, (x, 0.21 + i * 0.05, 0.1545))
    for s in (-1, 1):
        buckle(A, (s * 0.12, 0.475, -0.137), (0.25, 0, 0), 0.036, 0.024)
        A.add(sweep(bezier((s * 0.16, 0.47, 0.1), (s * 0.18, 0.5, 0.0), (s * 0.165, 0.46, -0.11), 8), 0.0035, 5), 0x111111, 0)   # liseré des bretelles

def det_pack(A):
    for s in (-1, 1):
        A.add(sweep([(s * 0.1, 0.475, 0.255), (s * 0.1, 0.44, 0.285), (s * 0.1, 0.3, 0.287)], 0.006, 5), 0x111111, 0)
        buckle(A, (s * 0.07, 0.345, 0.291), (0, PI, 0), 0.032, 0.026)
        A.add(box(0.012, 0.16, 0.05, 0.004), 0x20252c, PACKD, (s * 0.153, 0.43, 0.2))
        for i in range(3):
            A.add(box(0.004, 0.012, 0.06, 0.001), 0x111111, 0, (s * 0.186, 0.2 + i * 0.05, 0.2))
    # gourde, corde lovée, écusson, tirettes
    A.add(lathe([(0, -0.07), (0.03, -0.07), (0.032, -0.06), (0.032, 0.045), (0.02, 0.06), (0.018, 0.066), (0, 0.066)], 16), 0x3f7f9c, 0, (0.215, 0.3, 0.2))
    A.add(cyl(0.02, 0.02, 0.022, 14, 0.003), 0x15171a, 0, (0.215, 0.375, 0.2))
    A.add(torus(0.033, 0.004, 16, 5), 0x111111, 0, (0.215, 0.31, 0.2), (PI / 2, 0, 0))
    for i in range(4):
        A.add(torus(0.042 + (i % 2) * 0.005, 0.0065, 18, 5), 0xb89a5a if i % 2 else 0xa5854a, 0, (-0.205 - i * 0.004, 0.31, 0.2 + i * 0.002), (0, PI / 2 + 0.1 * (i - 1.5), 0), (0.8, 1.25, 1))
    A.add(box(0.022, 0.03, 0.045, 0.004), 0x111111, 0, (-0.2, 0.36, 0.2))
    A.add(box(0.075, 0.05, 0.004, 0.001), 0x111111, 0, (0, 0.38, 0.283))
    A.add(box(0.066, 0.041, 0.004, 0.001), 0xff6b35, VEST, (0, 0.38, 0.285))
    A.add(slab([(-0.014, -0.011), (0.014, -0.011), (0.0, 0.014)], 0.003, 0, axis='z'), 0xf0f0f0, 0, (0, 0.38, 0.2885))
    for i in range(3):
        A.add(box(0.008, 0.024, 0.004, 0.001), 0xff6b35, VEST, (-0.07 + i * 0.03, 0.252, 0.328), (0, 0, 0.1 * (i - 1)))
    A.add(sweep([(-0.13, 0.455, 0.282), (-0.06, 0.47, 0.287), (0.06, 0.47, 0.287), (0.13, 0.455, 0.282)], 0.0035, 5), 0x111111, 0)

def det_hips(A):
    for x, w in ((-0.075, 0.07), (0.075, 0.07)):   # sacoches arrière
        A.add(box(w, 0.085, 0.05, 0.012), 0x2a2d31, 0, (x, 0.055, 0.137))
        A.add(box(w + 0.004, 0.03, 0.054, 0.006), 0x1f2225, 0, (x, 0.087, 0.138))
        A.add(cyl(0.006, 0.006, 0.004, 10, 0.001), METAL, 0, (x, 0.077, 0.1665), (PI / 2, 0, 0))
    # couteau dans son étui, côté gauche
    A.add(box(0.016, 0.15, 0.036, 0.006), 0x1d1f22, 0, (-0.198, -0.01, -0.02), (0.08, 0, 0))
    A.add(capsule(0.012, 0.06, 10, (0.8, 1, 1)), 0x2f2a24, 0, (-0.198, 0.105, -0.029), (0.08, 0, 0))
    A.add(box(0.02, 0.006, 0.042, 0.002), METAL, 0, (-0.198, 0.068, -0.026), (0.08, 0, 0))
    for y in (0.045, -0.055):
        A.add(box(0.021, 0.01, 0.041, 0.002), STRAP, 0, (-0.198, y, -0.02), (0.08, 0, 0))
    # pistolet : poignée quadrillée, chien ; étui : rivets
    A.add(slab([(0.012, 0.0), (0.045, 0.012), (0.06, 0.055), (0.03, 0.065), (0.008, 0.03)], 0.028, 0.004), 0x33373c, 0, (0.205, -0.01, 0.0))
    for y, z in ((-0.045, -0.035), (-0.045, 0.035), (-0.155, -0.03), (-0.155, 0.03)):
        A.add(sphere(0.0048, 7), METAL, 0, (0.2305, y, z))
    # braguette, poches et coutures
    A.add(sweep([(0.0, 0.055, -0.1195), (0.004, -0.01, -0.124), (0.0, -0.06, -0.1195)], 0.0025, 4), 0x2c3440, PANTSD)
    for s in (-1, 1):
        A.add(sweep(bezier((s * 0.1, 0.06, -0.1), (s * 0.13, 0.03, -0.095), (s * 0.165, -0.02, -0.05), 6), 0.003, 5), 0x2c3440, PANTSD)
    A.add(torus(0.013, 0.002, 12, 5), METAL, 0, (-0.09, 0.052, -0.121), (0, 0.3, 0))
    for i in range(3):
        A.add(box(0.005, 0.024, 0.003, 0.001), [0xc9a14a, 0xb9bec5, 0xc9a14a][i], 0, (-0.096 + i * 0.006, 0.028, -0.1235 - i * 0.001), (0, 0, (i - 1) * 0.25))

def det_thigh(A, side):
    for s in (-1, 1):
        A.add(cyl(0.0055, 0.0055, 0.004, 9, 0.001), 0x15171a, 0, (side * 0.1065, -0.142, s * 0.035 - 0.005), (0, 0, PI / 2))
    A.add(box(0.003, 0.1, 0.004), 0x2c3440, PANTSD, (side * 0.1005, -0.21, -0.005))
    if side > 0:   # sangle de l'étui
        A.add(solidify(loft([(-0.115, 0.0965, 0.1), (-0.14, 0.0955, 0.0985)], 18, caps=False), 0.004), STRAP, 0)
        buckle(A, (0.0, -0.127, -0.103), (0.05, 0, 0), 0.032, 0.03)
    else:          # chiffon rouge dans la poche arrière gauche
        A.add(box(0.03, 0.05, 0.03, 0.008), 0x8f2f2b, 0, (-0.05, -0.02, 0.09), (0.2, 0.3, 0.2))

def det_shin(A):
    A.add(sweep([(0.0, -0.3, 0.073), (0.0, -0.33, 0.0775), (0.0, -0.36, 0.0765)], 0.005, 5), 0x2a2622, 0)       # tirette du talon
    for s in (-1, 1):   # coutures, talon renforcé, crochets
        A.add(sweep([(s * 0.0632, -0.31, -0.01), (s * 0.0636, -0.38, -0.02), (s * 0.0636, -0.42, -0.09), (s * 0.0615, -0.43, -0.16)], 0.0018, 4), 0x6b5a45, 0)
        A.add(box(0.004, 0.05, 0.05, 0.0015), 0x2a2622, 0, (s * 0.0625, -0.425, 0.035))
        for i in range(6):
            A.add(box(0.006, 0.014, 0.014, 0.001), SOLE, 0, (s * 0.0655, -0.476, -0.18 + i * 0.045))
    for i in range(4):   # lacets croisés
        y, z = -0.318 - i * 0.022, -0.074 - i * 0.012
        for s in (-1, 1):
            A.add(sweep([(s * 0.03, y + 0.008, z + 0.004), (0, y - 0.004, z - 0.004), (-s * 0.03, y - 0.014, z - 0.007)], 0.0024, 4), 0x6e6e6e, 0)
    for s in (-1, 1):
        A.add(sweep([(0, -0.313, -0.078), (s * 0.018, -0.306, -0.09), (s * 0.026, -0.318, -0.088), (s * 0.006, -0.319, -0.082)], 0.0022, 4), 0x6e6e6e, 0)   # nœud
        A.add(sweep([(0, -0.315, -0.08), (s * 0.012, -0.335, -0.094), (s * 0.014, -0.35, -0.096)], 0.0018, 4), 0x6e6e6e, 0)

def det_pads(A):
    for i in range(4):
        A.add(sweep(bezier((-0.05, 0.035 - i * 0.034, -0.085), (0, 0.035 - i * 0.034, -0.118), (0.05, 0.035 - i * 0.034, -0.085), 6), 0.0045, 5), 0x1d1f22, 0)
    for s in (-1, 1):
        for y in (0.05, -0.08):
            A.add(sphere(0.006, 7), METAL, 0, (s * 0.062, y, -0.055))

def det_upper(A, side):
    A.add(sweep([(side * 0.0, 0.055, -0.066), (side * 0.0, 0.02, -0.083), (0, -0.01, -0.081)], 0.0025, 4), 0x803010, VESTDD)
    for s in (-1, 1):
        A.add(sphere(0.005, 7), METAL, 0, (side * 0.082, 0.035, s * 0.035))
    A.add(torus(0.0655, 0.0035, 18, 5), 0x2f3640, SHIRTD, (0, -0.19, 0), (PI / 2, 0, 0))
    if side > 0:   # drapeau d'épaule, stylos
        A.add(box(0.004, 0.04, 0.056, 0.001), 0x15171a, 0, (0.0755, -0.09, 0))
        for i, c in enumerate((0x2f56a8, 0xf0f0f0, 0xc23b3b)):
            A.add(box(0.004, 0.032, 0.0155), c, 0, (0.077, -0.09, 0.0165 - i * 0.0165))
        A.add(box(0.014, 0.05, 0.05, 0.005), 0x2f3640, SHIRTD, (0.0685, -0.15, 0))
        for i in range(2):
            A.add(cyl(0.0035, 0.0035, 0.045, 7, 0.001), [0x15171a, 0x3a6ea5][i], 0, (0.079, -0.135, -0.008 + i * 0.014))
    else:          # bord cousu de l'écusson
        A.add(slab([(-0.013, -0.008), (0.013, -0.008), (0.0, 0.015)], 0.003, 0), 0xc23b3b, 0, (-0.0815, -0.112, 0))

def det_fore(A, side):
    pad = drop_faces(score(sphere(0.066, 16, (1.02, 1.05, 1)), [((0, 0, 0.018), (0, 0, 1))]), lambda c: c.z < 0.018)
    A.add(solidify(pad, 0.009), 0x2b2e33, 0, (0, -0.005, 0.0))                                      # coudière
    for y in (0.036, -0.048):
        A.add(torus(0.0625, 0.0045, 16, 5), STRAP, 0, (0, y, 0), (PI / 2, 0, 0))
    for i in range(3):
        A.add(box(0.045, 0.004, 0.006, 0.001), 0x1a1c1f, 0, (0, 0.018 - i * 0.02, 0.0745 - abs(i - 1) * 0.002))
    A.add(solidify(loft([(-0.226, 0.0445, 0.041), (-0.25, 0.043, 0.0395)], 16, caps=False), 0.005), 0x2f343b, 0)   # manchette du gant
    A.add(box(0.022, 0.018, 0.01, 0.002), 0x15171a, 0, (side * 0.02, -0.238, -0.043), (0, side * 0.35, 0))
    if side < 0:   # montre
        A.add(solidify(loft([(-0.206, 0.0465, 0.0435), (-0.222, 0.046, 0.043)], 16, caps=False), 0.004), 0x15171a, 0)
        A.add(cyl(0.0165, 0.0175, 0.01, 18, 0.002), 0x3a3f45, 0, (0, -0.213, -0.051), (PI / 2, 0, 0))
        A.add(cyl(0.013, 0.013, 0.003, 16), 0x7ee0b0, 0, (0, -0.213, -0.0565), (PI / 2, 0, 0))
        for a, l in ((0.5, 0.008), (2.2, 0.0055)):
            A.add(box(0.0013, l, 0.001), 0x101010, 0, (math.sin(a) * l / 2, -0.213 + math.cos(a) * l / 2, -0.0586), (0, 0, -a))
        A.add(cyl(0.003, 0.003, 0.005, 7), METAL, 0, (-0.0185, -0.213, -0.051), (0, 0, PI / 2))
    for i in range(4):   # coques des phalanges
        A.add(box(0.015, 0.02, 0.009, 0.003), 0x14161a, 0, (-0.03 + i * 0.02, -0.339, -0.0215))

# ------------------------------------------------------------------ détails des zombies
def flap(w, h, seed):
    """lambeau de tissu déchiré, un peu enroulé"""
    rnd = random.Random(seed)
    n = 6
    top = [(-w / 2 + w * i / n, 0.0) for i in range(n + 1)]
    bot = [(w / 2 - w * i / n, -h * (0.45 + 0.55 * rnd.random())) for i in range(n + 1)]
    bm = slab(top + bot, 0.004, 0, axis='z')
    return deform(bm, lambda x, y, z: (x, y, z + 0.25 * y * y / max(h, 0.01) * 1.2 * (1 if seed % 2 else -1)))

def wound(A, pos, r, rot=(0, 0, 0), bone=False):
    """plaie : bord gonflé, chair à vif, os éventuel"""
    X = Xf(A, xform(pos, rot))
    X.add(displace_noise(torus(r, r * 0.26, 18, 6), r * 0.35, 0.012, int(r * 1000)), 0x6b1a14, 0, scale=(1.25, 0.85, 0.7))
    X.add(displace_noise(sphere(r, 14, (1.2, 0.8, 0.22)), r * 0.25, 0.008, 3), 0x8f1d18, 0)
    X.add(sphere(r * 0.55, 10, (1.2, 0.8, 0.3)), 0x3a0606, 0, (r * 0.1, 0, -r * 0.09))
    if bone:
        X.add(sweep([(-r * 0.9, r * 0.1, -r * 0.12), (0, 0, -r * 0.3), (r * 0.9, -r * 0.1, -r * 0.12)], [r * 0.2, r * 0.15, r * 0.2], 7), BONE, 0)

def drip(A, x, y, z, ln, w=0.006):
    A.add(sweep([(x, y, z), (x + 0.002, y - ln * 0.6, z - 0.002), (x, y - ln, z - 0.001)], [w, w * 0.55, w * 0.8], 5), 0x4a0a0a, 0, scale=(1, 1, 1))

def det_zombie(P):
    H = P['z_head']
    # crâne à nu sur la tempe droite, points de suture, joue ouverte sur les dents, vaisseaux
    sk = head_shape(0.1325)
    drop_faces(sk, lambda c: (c.x - 0.085) ** 2 + (c.y - 0.105) ** 2 + (c.z + 0.02) ** 2 > 0.05 ** 2 * (1 + 0.8 * noise.noise(c * 40)))
    H.add(solidify(sk, 0.003), BONE, 0)
    for s in ((0.06, 0.13), (0.095, 0.085), (0.075, 0.1)):
        H.add(sweep([(s[0], s[1] + 0.012, -0.045), (s[0] + 0.006, s[1], -0.035), (s[0] + 0.002, s[1] - 0.012, -0.045)], 0.0018, 4), 0x4a3a2a, 0)
    H.add(sweep(bezier((-0.09, 0.09, -0.077), (-0.055, 0.098, -0.108), (-0.015, 0.1, -0.113), 8), 0.0035, 5), 0x5a1512, 0)
    for i in range(6):
        t = i / 5
        H.add(box(0.003, 0.02, 0.003), 0x1a1410, 0, (-0.082 + t * 0.06, 0.0925 + t * 0.007, -0.0885 - math.sin(t * PI * 0.55) * 0.029), (0, -0.4, 0.15))
    wound(H, (-0.072, -0.052, -0.09), 0.021, (0, 0.65, 0.3))
    for i in range(4):
        H.add(box(0.0075, 0.013, 0.007, 0.002), 0xd8d0b8, 0, (-0.086 + i * 0.0085, -0.05 - i * 0.002, -0.0955 - i * 0.0062), (0, 0.65, 0))
    for x, y, l in ((0.012, -0.095, 0.03), (-0.02, -0.095, 0.022), (0.055, 0.055, 0.045)):
        drip(H, x, y, -0.115, l)
    for s in (-1, 1):
        H.add(sweep(bezier((s * 0.072, 0.0, -0.092), (s * 0.09, -0.03, -0.07), (s * 0.08, -0.075, -0.05), 7), [0.002, 0.0026, 0.0022, 0.0026, 0.002, 0.0022, 0.0018, 0.001], 5), 0x55663f, 0)
        H.add(torus(0.024, 0.004, 14, 5), 0x55563a, 0, (s * 0.046, 0.032, -0.101), (0, -s * 0.2, 0), (1.05, 0.85, 1))
    for i in range(7):   # mèches éparses
        a = (i - 3) * 0.028
        H.add(sweep(bezier((a, 0.158 - abs(a) * 0.3, 0.02), (a * 1.4, 0.15, 0.1), (a * 1.6, 0.05 - (i % 3) * 0.03, 0.15), 6), [0.007, 0.008, 0.007, 0.006, 0.004, 0.003, 0.001], 5), 0x2b2418, HAIR)

    T = P['z_torso']
    # dos : colonne et plaie ; devant : lambeaux, boutons, poche ; ventre ouvert
    for i in range(8):
        T.add(box(0.03, 0.021, 0.02, 0.006), BONE, 0, (0.004 * math.sin(i), 0.2 + i * 0.03, 0.119 + 0.006 * math.sin(i * 0.45)))
        T.add(sphere(0.007, 7), 0xb8a888, 0, (0.004 * math.sin(i), 0.2 + i * 0.03, 0.135 + 0.006 * math.sin(i * 0.45)))
    T.add(displace_noise(box(0.085, 0.27, 0.02, 0.008), 0.008, 0.02, 31), 0x7a1a15, 0, (0, 0.305, 0.114))
    for s in (-1, 1):
        for i in range(3):
            T.add(sweep(bezier((s * 0.02, 0.38 - i * 0.045, 0.125), (s * 0.05, 0.385 - i * 0.045, 0.13), (s * 0.085, 0.37 - i * 0.045, 0.118), 5), 0.0055, 5), BONE, 0)
        T.add(flap(0.09, 0.12, 5 + s), 0x6b5d45, SHIRT, (s * 0.09, 0.2, 0.123), (0.15, 0, s * 0.2))
    T.add(flap(0.13, 0.13, 3), 0x6b5d45, SHIRT, (0.09, 0.3, -0.13), (0.12, 0, -0.1))
    for y in (0.46, 0.4, 0.27, 0.19):
        T.add(cyl(0.0065, 0.0065, 0.004, 9, 0.001), 0xd8d0b8, 0, (-0.012, y, -0.1255 if y > 0.3 else -0.117), (PI / 2, 0, 0))
    T.add(box(0.075, 0.075, 0.012, 0.005), 0x6b5d45, SHIRT, (-0.095, 0.385, -0.123), (0, 0, 0.08))
    wound(T, (-0.06, 0.13, -0.117), 0.034, (0, 0, 0.4))
    for i in range(3):
        drip(T, -0.085 + i * 0.024, 0.11, -0.122, 0.05 + 0.02 * (i % 2))
    wound(T, (0.09, 0.505, -0.045), 0.022, (-0.9, 0, 0.5), True)

    U = P['z_upper']
    wound(U, (0.0, -0.07, -0.066), 0.023, (0, 0, 0.7))
    for i in range(6):
        a = i / 6 * 2 * PI
        U.add(flap(0.055, 0.05 + 0.02 * (i % 3), 20 + i), 0x6b5d45, SHIRT, (math.sin(a) * 0.057, -0.285, math.cos(a) * 0.055), (0, a, 0))
    F = P['z_fore']
    # radius et cubitus à nu, ongles, veines
    F.add(displace_noise(box(0.045, 0.1, 0.02, 0.008), 0.006, 0.015, 41), 0x7a1a15, 0, (0.0, -0.09, 0.043))
    for x in (-0.009, 0.01):
        F.add(sweep([(x, -0.045, 0.047), (x * 0.8, -0.09, 0.056), (x, -0.135, 0.046)], [0.0075, 0.0055, 0.0075], 7), BONE, 0)
    for i in range(4):
        F.add(sphere(0.0062, 7, (0.9, 1.7, 0.5)), 0x2a2618, 0, (-0.03 + i * 0.02, -0.388, -0.0635), (0.9, 0, 0))
    for s in (-1, 1):
        F.add(sweep(bezier((s * 0.02, -0.05, -0.049), (s * 0.034, -0.12, -0.044), (s * 0.012, -0.24, -0.034), 8), 0.0022, 4), 0x55663f, 0)
    F.add(torus(0.043, 0.006, 14, 5), 0x8a8168, 0, (0, -0.215, 0), (PI / 2, 0.2, 0))                  # bandage sale
    F.add(torus(0.044, 0.006, 14, 5), 0x9a917a, 0, (0, -0.203, 0), (PI / 2, -0.15, 0))

    G = P['z_hips']
    G.add(box(0.045, 0.035, 0.01, 0.003), 0x7d7355, 0, (0.0, 0.086, -0.1185))
    G.add(flap(0.09, 0.1, 13), 0x3a3e48, PANTS, (-0.1, 0.0, -0.106), (0.1, 0.2, 0.1))
    G.add(sweep([(0.12, 0.08, -0.1), (0.15, 0.03, -0.11), (0.14, -0.05, -0.115)], [0.008, 0.007, 0.004], 5), 0x2a2018, 0)
    C = P['z_thigh']
    wound(C, (-0.02, -0.12, -0.09), 0.024, (0, 0, -0.5))
    for i in range(3):
        C.add(flap(0.05, 0.05, 30 + i), 0x3a3e48, PANTS, (0.005 + i * 0.025, -0.245, -0.083), (0.2, 0, (i - 1) * 0.3))
    S = P['z_shin']
    S.add(displace_noise(box(0.03, 0.1, 0.02, 0.008), 0.005, 0.015, 51), 0x7a1a15, 0, (0.0, -0.15, -0.071))
    S.add(sweep([(0, -0.105, -0.075), (0.002, -0.15, -0.085), (0, -0.195, -0.075)], [0.009, 0.0065, 0.009], 7), BONE, 0)
    for i in range(6):
        a = i / 6 * 2 * PI
        S.add(flap(0.06, 0.045 + 0.015 * (i % 3), 40 + i), 0x3a3e48, PANTS, (math.sin(a) * 0.063, -0.34, math.cos(a) * 0.063), (0, a, 0))
    for i in range(3):
        S.add(sweep([(-0.028, -0.375 - i * 0.012, -0.095 - i * 0.026), (0, -0.37 - i * 0.012, -0.105 - i * 0.026), (0.028, -0.377 - i * 0.012, -0.095 - i * 0.026)], 0.003, 4), 0x6b6050, 0)
def build_all():
    for side, sfx in ((-1, 'L'), (1, 'R')):
        A = Asset('c_thigh_' + sfx, 0.2); thigh(A, side); det_thigh(A, side)
        A = Asset('c_upper_' + sfx, 0.2); upper_arm(A, side, patch=side < 0); det_upper(A, side)
        A = Asset('c_fore_' + sfx, 0.15); forearm(A, side); det_fore(A, side)
    A = Asset('c_hips', 0.2); hips(A); det_hips(A)
    A = Asset('c_shin', 0.2); shin(A); det_shin(A)
    A = Asset('c_pads', 0.2); knee_pads(A); det_pads(A)
    A = Asset('c_torso', 0.25); torso(A); det_torso(A)
    A = Asset('c_pack', 0.25); backpack(A); det_pack(A)
    A = Asset('c_head', 0.1); add_head(A); det_head(A)
    for st in range(9):
        A = Asset('c_hair%d' % st, 0.1); hair(A, st)
    accessories()
    zombie_parts()
    det_zombie({a.name: a for a in lib.ALL})
    view_arm()

if __name__ == '__main__':
    import sys, os
    out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '.'
    reset()
    build_all()
    export(os.path.join(out, 'public/models/persos.glb'), os.path.join(out, 'blender/blend/persos.blend'))
