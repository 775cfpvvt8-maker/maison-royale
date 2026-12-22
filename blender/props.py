# Mobilier, décor et objets à ramasser de Maison Royale, modélisés dans Blender.
# Repère des meubles (comme src/props.js) : posé au sol (y = 0), centré, dos vers +Z, face avant vers -Z.
# Chaque meuble est modélisé à la taille par défaut du jeu ; le jeu l'étire à la place disponible.
# Rôle 1 = couleur principale choisie par le jeu (tissu, carrosserie…), rôle 2 = couleur d'accent.
import math, random
from lib import *
import bmesh
import characters as CH
import maison
from maison import Meuble as Asset   # arêtes patinées et veines du bois

PI = math.pi
OAK, WALNUT, WHITE, BLACK, STEEL, GOLD = 0xb3834f, 0x6b4a2e, 0xf1f0ec, 0x1b1c1f, 0xb9bec4, 0xc8a24a
CREAM, FELT = 0xf3ead7, 0x1f6b45
MAIN, ACCENT = 1, 2
BOOKS = [0xc0392b, 0x2980b9, 0x27ae60, 0xf39c12, 0x8e44ad, 0xecf0f1, 0x2c3e50, 0xd35400]

def grid(bm, cuts=6):
    """subdivise une forme simple pour que l'occlusion ambiante (cuite par sommet) varie sur les grandes faces"""
    bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > 0.12], cuts=cuts, use_grid_fill=True)
    return bm

def cushion(w, h, d, r=0.05):
    """coussin rebondi : boîte arrondie subdivisée avec un léger creux au centre"""
    b = subsurf(box(w, h, d, min(r, h / 2.2), 2), 1)
    b.normal_update()
    for v in b.verts:
        if v.co.y > h * 0.3:
            k = (1 - (2 * v.co.x / w) ** 2) * (1 - (2 * v.co.z / d) ** 2)
            v.co.y -= max(0, k) * h * 0.12
    return b

def leg_taper(A, x, z, h, r0=0.022, r1=0.014, col=BLACK, y=0.0):
    A.add(cyl(r1, r0, h, 10, 0.003), col, 0, (x, y + h / 2, z))

def sofa():
    A = Asset('p_sofa', 0.4)
    w, d = 2.3, 0.95
    A.add(box(w - 0.3, 0.2, d - 0.1, 0.04), 0x5a4d40, MAIN, (0, 0.2, 0.0))
    n = 3; cw = (w - 0.4) / n
    for i in range(n):
        x = -w / 2 + 0.2 + cw * (i + 0.5)
        A.add(cushion(cw - 0.015, 0.16, d - 0.32), 0x5a4d40, MAIN, (x, 0.38, -0.08))
        A.add(cushion(cw - 0.02, 0.44, 0.2, 0.07), 0x5a4d40, MAIN, (x, 0.62, d / 2 - 0.17), (-0.14, 0, 0))
        for k in range(2):  # boutons capitonnés
            A.add(sphere(0.012, 6), dk(0x5a4d40, 0.6), 0, (x + (k - 0.5) * 0.2, 0.66, d / 2 - 0.27))
    for s in (-1, 1):
        A.add(cushion(0.2, 0.56, d, 0.08), 0x5a4d40, MAIN, (s * (w / 2 - 0.1), 0.36, 0))
        A.add(sm_roll(d), 0x5a4d40, MAIN, (s * (w / 2 - 0.1), 0.64, 0))
    A.add(box(w - 0.1, 0.4, 0.14, 0.05), 0x5a4d40, MAIN, (0, 0.5, d / 2 - 0.07))
    for x in (-w / 2 + 0.12, w / 2 - 0.12):
        for z in (-d / 2 + 0.1, d / 2 - 0.1):
            leg_taper(A, x, z, 0.1, 0.025, 0.018, WALNUT)
    for s in (-1, 1):
        A.add(cushion(0.4, 0.36, 0.13, 0.08), 0xe9c46a, ACCENT, (s * (w / 2 - 0.45), 0.62, d / 2 - 0.33), (-0.3, s * 0.35, s * 0.08))
    A.add(box(0.6, 0.02, 0.5, 0.01), 0xd9d2c3, 0, (0.4, 0.465, -0.05), (0.05, 0.3, 0.02))   # plaid

def sm_roll(d):
    return tube(0.09, d, 16, 0.04)

def coffee_table():
    A = Asset('p_coffee', 0.3)
    w, d = 1.1, 0.65
    A.add(box(w, 0.05, d, 0.02), OAK, 0, (0, 0.4, 0))
    A.add(box(w - 0.12, 0.03, d - 0.12, 0.01), WALNUT, 0, (0, 0.12, 0))
    for x in (-w / 2 + 0.07, w / 2 - 0.07):
        for z in (-d / 2 + 0.07, d / 2 - 0.07):
            A.add(box(0.04, 0.38, 0.04, 0.008), BLACK, 0, (x, 0.2, z))
    A.add(box(0.22, 0.035, 0.16, 0.006), 0xc0392b, 0, (-w / 4, 0.443, 0.05), (0, 0.2, 0))
    A.add(box(0.2, 0.03, 0.15, 0.006), 0x2c3e50, 0, (-w / 4, 0.475, 0.05), (0, 0.05, 0))
    A.add(lathe([(0, 0.0), (0.03, 0.0), (0.035, 0.03), (0.04, 0.09), (0.034, 0.1), (0.0, 0.1)], 18), WHITE, 0, (w / 4, 0.425, -0.05))
    A.add(sphere(0.06, 10, (1, 0.8, 1)), 0x3e8e41, 0, (w / 4 - 0.15, 0.48, 0.08))
    A.add(box(0.14, 0.012, 0.05, 0.004), 0x222222, 0, (0.05, 0.431, -0.15), (0, -0.4, 0))   # télécommande

def tv_unit():
    A = Asset('p_tv', 0.3)
    w, d = 1.9, 0.45
    A.add(box(w, 0.42, d, 0.015), WALNUT, 0, (0, 0.27, 0))
    for i in range(3):
        x = -w / 3 + i * w / 3
        A.add(box(w / 3 - 0.03, 0.34, 0.02, 0.006), OAK, 0, (x, 0.27, -d / 2 - 0.006))
        A.add(box(0.12, 0.012, 0.02, 0.004), BLACK, 0, (x, 0.4, -d / 2 - 0.02))
    for x in (-w / 2 + 0.08, w / 2 - 0.08):
        A.add(box(0.03, 0.06, d - 0.1, 0.005), BLACK, 0, (x, 0.03, 0))
    tw = 1.5; th = tw * 0.56
    A.add(box(tw, th, 0.035, 0.008), BLACK, 0, (0, 0.58 + th / 2, 0.05))
    A.add(box(tw - 0.03, th - 0.03, 0.005), 0x0f2238, 0, (0, 0.58 + th / 2, 0.031))
    A.add(box(tw - 0.4, th - 0.25, 0.002), 0x1b4f7a, 0, (0.1, 0.62 + th / 2, 0.028), (0, 0, 0.05))   # reflet / image
    A.add(box(0.35, 0.015, 0.18, 0.005), BLACK, 0, (0, 0.488, 0.04))
    A.add(box(0.05, 0.1, 0.03, 0.006), BLACK, 0, (0, 0.53, 0.05))
    A.add(box(0.5, 0.07, 0.09, 0.03), 0x2a2a2a, 0, (0, 0.52, -0.1))   # barre de son
    for i in range(12):
        A.add(sphere(0.006, 5), 0x111111, 0, (-0.2 + i * 0.036, 0.52, -0.146))
    A.add(box(0.3, 0.06, 0.25, 0.01), 0xf1f0ec, 0, (0.7, 0.51, 0.0))   # console

def bookshelf(var):
    A = Asset('p_shelf%d' % var, 0.35)
    rnd = random.Random(11 + var)
    w, d, h = 1.4, 0.36, 1.95
    for s in (-1, 1):
        A.add(box(0.03, h, d, 0.006), OAK, 0, (s * (w / 2 - 0.015), h / 2, 0))
    A.add(box(w, h, 0.02), dk(OAK, 0.8), 0, (0, h / 2, d / 2 - 0.01))
    A.add(box(w, 0.06, d, 0.006), OAK, 0, (0, h - 0.03, 0))
    for k in range(5):
        y = 0.02 + k * 0.47
        A.add(box(w - 0.04, 0.025, d - 0.01, 0.004), OAK, 0, (0, y, 0))
        if k == 4:
            break
        x = -w / 2 + 0.05
        while x < w / 2 - 0.12:
            if rnd.random() < 0.1:
                A.add(lathe([(0, 0), (0.04, 0), (0.05, 0.08), (0.03, 0.16), (0.035, 0.18), (0, 0.18)], 14), rnd.choice(BOOKS), 0, (x + 0.06, y + 0.012, 0))
                x += 0.16; continue
            if rnd.random() < 0.08:   # pile couchée
                for j in range(3):
                    A.add(box(0.22, 0.035, d * 0.7, 0.004), rnd.choice(BOOKS), 0, (x + 0.12, y + 0.03 + j * 0.036, 0))
                x += 0.26; continue
            bw, bh = 0.03 + rnd.random() * 0.04, 0.22 + rnd.random() * 0.16
            c = rnd.choice(BOOKS)
            tilt = 0.22 if rnd.random() < 0.07 else 0
            A.add(box(bw, bh, d * 0.78, 0.004), c, 0, (x + bw / 2, y + 0.0125 + bh / 2, -0.01), (0, 0, tilt))
            A.add(box(bw + 0.001, 0.012, 0.002), dk(c, 0.6) if c != 0xecf0f1 else GOLD, 0, (x + bw / 2, y + bh * 0.7, -d * 0.39 - 0.011), (0, 0, tilt))
            x += bw + 0.004 + (0.06 if tilt else 0)

def bed():
    A = Asset('p_bed', 0.4)
    w, d = 1.6, 2.05
    A.add(box(w + 0.08, 0.26, d + 0.04, 0.03), WALNUT, 0, (0, 0.19, 0))
    A.add(cushion(w, 0.22, d - 0.06, 0.07), WHITE, 0, (0, 0.42, -0.02))
    blanket = cushion(w + 0.06, 0.1, d * 0.64, 0.05)
    A.add(CH.wrinkles(blanket, -0.05, 0.05, 0.01, 12), 0x3b6ea5, MAIN, (0, 0.53, -d * 0.17))
    A.add(cushion(w + 0.08, 0.06, d * 0.2, 0.03), 0x3b6ea5, ACCENT, (0, 0.575, -d * 0.4))
    for x in (-w / 4, w / 4):
        A.add(cushion(w / 2 - 0.12, 0.15, 0.36, 0.06), CREAM, 0, (x, 0.6, d / 2 - 0.3), (-0.3, 0, 0))
    hb = box(w + 0.14, 1.0, 0.1, 0.04)
    A.add(hb, 0x3b6ea5, ACCENT, (0, 0.66, d / 2 + 0.02))
    for i in range(4):
        for j in range(3):
            A.add(sphere(0.014, 8), dk(0x3b6ea5, 0.5), 0, (-w / 2 + (i + 1) * w / 5, 0.5 + j * 0.2, d / 2 - 0.033))
    for x in (-w / 2, w / 2):
        for z in (-d / 2, d / 2):
            A.add(box(0.06, 0.08, 0.06, 0.01), BLACK, 0, (x, 0.04, z))

def nightstand():
    A = Asset('p_night', 0.3)
    A.add(box(0.45, 0.5, 0.4, 0.015), OAK, 0, (0, 0.31, 0))
    for y in (0.22, 0.42):
        A.add(box(0.4, 0.17, 0.02, 0.006), WALNUT, 0, (0, y, -0.205))
        A.add(lathe([(0, 0), (0.012, 0), (0.014, 0.02), (0, 0.022)], 10), GOLD, 0, (0, y, -0.215), (PI / 2, 0, 0))
    for x in (-0.18, 0.18):
        for z in (-0.15, 0.15):
            leg_taper(A, x, z, 0.06, 0.016, 0.012, BLACK)
    A.add(lathe([(0, 0), (0.07, 0), (0.075, 0.02), (0.05, 0.04), (0.04, 0.12), (0.06, 0.2), (0.015, 0.26), (0, 0.26)], 18), GOLD, 0, (0, 0.56, 0.05))
    A.add(lathe([(0.075, 0.0), (0.12, 0.0), (0.085, 0.17), (0.075, 0.17)], 24), CREAM, 0, (0, 0.76, 0.05))
    A.add(box(0.12, 0.03, 0.16, 0.004), 0x8e2c2c, 0, (-0.1, 0.575, -0.06), (0, 0.4, 0))

def wardrobe():
    A = Asset('p_wardrobe', 0.4)
    w, d = 1.4, 0.62
    A.add(grid(box(w, 2.0, d - 0.02, 0.012), 5), WHITE, 0, (0, 1.06, 0.01))
    for s in (-1, 1):
        door = box(w / 2 - 0.01, 1.92, 0.025, 0.006)
        A.add(door, WHITE, 0, (s * (w / 4), 1.06, -d / 2 + 0.002))
        for (yy, hh) in ((1.5, 0.75), (0.65, 0.75)):   # moulures
            A.add(torus_rect(w / 2 - 0.12, hh, 0.008), 0xe0e0dc, 0, (s * (w / 4), yy, -d / 2 - 0.012))
        A.add(box(0.016, 0.3, 0.025, 0.006), BLACK, 0, (s * 0.05, 1.1, -d / 2 - 0.022))
    A.add(box(w + 0.03, 0.05, d + 0.02, 0.01), 0xe8e8e4, 0, (0, 2.08, 0))
    A.add(box(w, 0.06, d - 0.04, 0.005), BLACK, 0, (0, 0.03, 0))

def torus_rect(w, h, r):
    """cadre (moulure) rectangulaire dans le plan XY"""
    pts = [(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)]
    return sweep(pts, r, 4, closed=True)

def kitchen():
    A = Asset('p_kitchen', 0.35)
    w, d = 2.4, 0.65
    front = 0x2f3b45
    A.add(grid(box(w, 0.8, d - 0.06, 0.008), 5), front, MAIN, (0, 0.48, 0.03))
    A.add(box(w - 0.02, 0.09, d - 0.12, 0.004), BLACK, 0, (0, 0.045, 0.06))
    n = 4
    for i in range(n):
        x = -w / 2 + (i + 0.5) * w / n
        A.add(box(w / n - 0.012, 0.72, 0.018, 0.005), front, MAIN, (x, 0.48, -d / 2 + 0.03))
        A.add(box(w / n * 0.5, 0.014, 0.025, 0.006), STEEL, 0, (x, 0.79, -d / 2 + 0.005))
        A.add(box(w / n - 0.06, 0.004, 0.003), dk(front, 0.85), MAIN, (x, 0.7, -d / 2 + 0.02))
    A.add(box(w + 0.02, 0.04, d + 0.02, 0.006), 0x2b2b2e, 0, (0, 0.9, 0))
    sx = -w / 4
    sink = box(0.5, 0.012, 0.4, 0.004)
    A.add(cut(sink, tr(box(0.44, 0.1, 0.34, 0.03), xform((0, 0.0, 0)))), STEEL, 0, (sx, 0.925, -0.02))
    A.add(box(0.44, 0.15, 0.34, 0.03), 0x6b7076, 0, (sx, 0.85, -0.02))
    A.add(sweep([(sx, 0.92, 0.17), (sx, 1.18, 0.17), (sx, 1.22, 0.12), (sx, 1.16, 0.05)], 0.013, 10), STEEL, 0)
    A.add(cyl(0.025, 0.025, 0.04, 12, 0.005), STEEL, 0, (sx, 0.94, 0.17))
    A.add(box(0.03, 0.012, 0.08, 0.004), STEEL, 0, (sx + 0.05, 1.0, 0.16), (0.4, 0, 0))
    cx = w / 4
    A.add(box(0.6, 0.012, 0.52, 0.006), 0x111214, 0, (cx, 0.925, -0.02))
    for (ox, oz, r) in [(-0.15, -0.13, 0.08), (0.15, -0.13, 0.06), (-0.15, 0.11, 0.06), (0.15, 0.11, 0.08)]:
        A.add(torus(r, 0.005, 24, 4), 0x553333, 0, (cx + ox, 0.933, -0.02 + oz), (PI / 2, 0, 0))
        A.add(torus(r * 0.55, 0.004, 18, 4), 0x442828, 0, (cx + ox, 0.933, -0.02 + oz), (PI / 2, 0, 0))
    for i in range(4):
        A.add(cyl(0.018, 0.018, 0.025, 12, 0.004), BLACK, 0, (cx - 0.15 + i * 0.1, 0.75, -d / 2 + 0.035), (PI / 2, 0, 0))
    # objets posés
    A.add(lathe([(0, 0), (0.08, 0), (0.085, 0.12), (0.09, 0.13), (0, 0.13)], 18), 0xb03a2e, 0, (w / 2 - 0.25, 0.92, 0.05))
    A.add(sweep([(w / 2 - 0.17, 1.0, 0.05), (w / 2 - 0.12, 1.02, 0.05)], 0.008, 6), BLACK, 0)
    A.add(cyl(0.05, 0.05, 0.2, 14, 0.008), STEEL, 0, (w / 2 - 0.45, 1.02, 0.12))
    A.add(box(0.3, 0.02, 0.2, 0.004), 0xc9a26b, 0, (-w / 2 + 0.4, 0.93, -0.05), (0, 0.2, 0))   # planche à découper
    for i in range(3):
        A.add(lathe([(0, 0), (0.035, 0), (0.035, 0.1), (0.015, 0.14), (0.015, 0.17), (0, 0.17)], 10), [0x2e7d32, 0x8d6e63, 0xd84315][i], 0, (-w / 2 + 0.15 + i * 0.08, 0.92, 0.2))

def fridge():
    A = Asset('p_fridge', 0.35)
    w, d = 0.8, 0.72
    A.add(box(w, 1.9, d - 0.04, 0.03), STEEL, 0, (0, 0.95, 0.02))
    A.add(box(w - 0.004, 0.62, 0.05, 0.02), 0xc8ccd1, 0, (0, 1.58, -d / 2 + 0.01))
    A.add(box(w - 0.004, 1.2, 0.05, 0.02), 0xc8ccd1, 0, (0, 0.62, -d / 2 + 0.01))
    for (y, h) in ((1.55, 0.4), (0.85, 0.55)):
        A.add(sweep([(-w / 2 + 0.06, y - h / 2, -d / 2 - 0.015), (-w / 2 + 0.06, y - h / 2, -d / 2 - 0.05), (-w / 2 + 0.06, y + h / 2, -d / 2 - 0.05), (-w / 2 + 0.06, y + h / 2, -d / 2 - 0.015)], 0.012, 10), 0x2b2b2b, 0)
    A.add(box(0.14, 0.2, 0.006, 0.004), 0x1b2733, 0, (w / 4, 1.48, -d / 2 - 0.016))
    A.add(box(0.1, 0.03, 0.002), 0x4fc3f7, 0, (w / 4, 1.53, -d / 2 - 0.02))
    for i, c in enumerate([0xffd54a, 0xe53935, 0x43a047]):
        A.add(box(0.06, 0.06, 0.008, 0.003), c, 0, (-0.1 + i * 0.09, 1.1 + (i % 2) * 0.07, -d / 2 - 0.017), (0, 0, 0.1 * (i - 1)))
    A.add(box(w - 0.06, 0.06, 0.02, 0.004), 0x333333, 0, (0, 0.04, -d / 2 + 0.03))

def dining_table():
    A = Asset('p_dining', 0.35)
    w, d = 1.8, 0.95
    A.add(box(w, 0.05, d, 0.02), OAK, 0, (0, 0.745, 0))
    A.add(box(w - 0.2, 0.08, d - 0.2, 0.006), dk(OAK, 0.85), 0, (0, 0.68, 0))
    for x in (-w / 2 + 0.12, w / 2 - 0.12):
        for z in (-d / 2 + 0.12, d / 2 - 0.12):
            leg_taper(A, x, z, 0.72, 0.03, 0.022, BLACK)
    A.add(lathe([(0, 0), (0.08, 0), (0.1, 0.06), (0.07, 0.12), (0.05, 0.13), (0, 0.13)], 18), WHITE, 0, (0, 0.77, 0))
    for i in range(7):
        a = i / 7 * 2 * PI
        A.add(sphere(0.035, 8), [0xff6f91, 0xffd166, 0xffffff][i % 3], 0, (math.cos(a) * 0.05, 0.93, math.sin(a) * 0.05))
    A.add(sphere(0.07, 10, (1, 0.6, 1)), 0x6ab04c, 0, (0, 0.9, 0))
    for x in (-w / 4, w / 4):
        for z in (-d / 4, d / 4):
            A.add(lathe([(0, 0), (0.1, 0), (0.12, 0.012), (0.115, 0.014), (0, 0.006)], 20), WHITE, 0, (x, 0.771, z))
            A.add(box(0.012, 0.004, 0.16, 0.001), STEEL, 0, (x + 0.14, 0.772, z))
            A.add(lathe([(0, 0), (0.03, 0), (0.005, 0.02), (0.005, 0.08), (0.035, 0.1), (0.04, 0.16), (0.036, 0.16), (0.0, 0.11)], 14), 0xdfe8ee, 0, (x - 0.06, 0.772, z - 0.12 * (1 if z > 0 else -1)))

def chair():
    A = Asset('p_chair', 0.3)
    A.add(cushion(0.44, 0.06, 0.44, 0.02), OAK, MAIN, (0, 0.46, 0))
    back = box(0.42, 0.36, 0.035, 0.015)
    A.add(cut(back, *[tr(box(0.06, 0.24, 0.1), xform((-0.12 + i * 0.12, -0.02, 0))) for i in range(3)]), OAK, MAIN, (0, 0.73, 0.2), (-0.1, 0, 0))
    for x in (-0.19, 0.19):
        for z in (-0.19, 0.19):
            leg_taper(A, x, z, 0.44, 0.018, 0.014, BLACK)
        A.add(box(0.025, 0.025, 0.36, 0.005), BLACK, 0, (x, 0.15, 0))

def bathtub():
    A = Asset('p_bath', 0.4)
    w, d = 1.75, 0.82
    outer = box(w, 0.58, d, 0.08)
    inner = tr(box(w - 0.14, 0.5, d - 0.14, 0.12), xform((0, 0.16, 0)))
    A.add(cut(outer, inner), WHITE, 0, (0, 0.29, 0))
    A.add(box(w - 0.18, 0.02, d - 0.18, 0.06), 0x9ac7d8, 0, (0, 0.48, 0))
    for i in range(5):  # bulles
        A.add(sphere(0.03 + (i % 2) * 0.015, 8, (1, 0.6, 1)), 0xffffff, 0, (-0.4 + i * 0.12, 0.49, 0.1 * ((i * 7) % 3 - 1)))
    A.add(sweep([(w / 2 - 0.12, 0.58, d / 2 - 0.05), (w / 2 - 0.12, 0.82, d / 2 - 0.05), (w / 2 - 0.12, 0.85, d / 2 - 0.15), (w / 2 - 0.12, 0.8, d / 2 - 0.2)], 0.014, 10), STEEL, 0)
    for s in (-1, 1):
        A.add(cyl(0.025, 0.025, 0.03, 12, 0.006), STEEL, 0, (w / 2 - 0.12 + s * 0.08, 0.6, d / 2 - 0.05))
    A.add(box(0.12, 0.06, 0.08, 0.02), 0xffd54a, 0, (-w / 2 + 0.2, 0.61, d / 2 - 0.1))   # canard / savon
    A.add(sphere(0.03, 8), 0xffd54a, 0, (-w / 2 + 0.2, 0.67, d / 2 - 0.12))

def toilet():
    A = Asset('p_toilet', 0.3)
    A.add(lathe([(0.0, 0.0), (0.13, 0.0), (0.12, 0.08), (0.1, 0.2), (0.15, 0.34), (0.19, 0.4), (0.0, 0.4)], 24), WHITE, 0, (0, 0.0, -0.06), scale=(1, 1, 1.25))
    A.add(torus(0.15, 0.025, 28, 8), WHITE, 0, (0, 0.43, -0.08), (PI / 2, 0, 0), (1, 1.25, 1))
    A.add(box(0.36, 0.02, 0.44, 0.01), 0xf8f8f8, 0, (0, 0.46, -0.06), (0, 0, 0), )
    A.add(box(0.42, 0.4, 0.18, 0.04), WHITE, 0, (0, 0.62, 0.17))
    A.add(box(0.44, 0.04, 0.2, 0.015), WHITE, 0, (0, 0.84, 0.17))
    A.add(cyl(0.025, 0.025, 0.015, 14, 0.003), STEEL, 0, (0, 0.865, 0.17))
    A.add(lathe([(0, 0), (0.05, 0), (0.05, 0.1), (0.0, 0.1)], 14), 0xffffff, 0, (0.3, 0.6, 0.2), (0, 0, PI / 2))   # rouleau

def vanity():
    A = Asset('p_vanity', 0.3)
    w = 0.9
    A.add(box(w, 0.55, 0.46, 0.012), WALNUT, 0, (0, 0.55, 0))
    for s in (-1, 1):
        A.add(box(w / 2 - 0.02, 0.48, 0.02, 0.006), dk(WALNUT, 1.2) if False else 0x7a5838, 0, (s * w / 4, 0.55, -0.235))
        A.add(box(0.012, 0.12, 0.02, 0.004), STEEL, 0, (s * 0.04, 0.6, -0.25))
    A.add(box(w + 0.02, 0.05, 0.48, 0.01), WHITE, 0, (0, 0.85, 0))
    bowl = lathe([(0.0, 0.0), (0.12, 0.0), (0.18, 0.06), (0.19, 0.11), (0.17, 0.11), (0.16, 0.07), (0.1, 0.03), (0.0, 0.03)], 28)
    A.add(bowl, WHITE, 0, (0, 0.875, -0.02))
    A.add(sweep([(0, 0.88, 0.16), (0, 1.08, 0.16), (0, 1.1, 0.1), (0, 1.06, 0.06)], 0.012, 10), STEEL, 0)
    A.add(box(w * 0.8, 0.8, 0.02, 0.01), 0xc9dbe3, 0, (0, 1.65, 0.21))
    A.add(sweep([(-w * 0.41, 1.24, 0.225), (w * 0.41, 1.24, 0.225), (w * 0.41, 2.06, 0.225), (-w * 0.41, 2.06, 0.225)], 0.015, 6, closed=True), BLACK, 0)
    A.add(lathe([(0, 0), (0.03, 0), (0.03, 0.12), (0.01, 0.15), (0, 0.15)], 12), 0x26a69a, 0, (0.3, 0.875, 0.12))
    A.add(cyl(0.03, 0.03, 0.12, 10, 0.005), 0xffffff, 0, (-0.32, 0.935, 0.13))

def desk():
    A = Asset('p_desk', 0.3)
    w, d = 1.5, 0.72
    A.add(box(w, 0.04, d, 0.01), WHITE, 0, (0, 0.74, 0))
    for x in (-w / 2 + 0.05, w / 2 - 0.05):
        frame = [(x, 0.0, -d / 2 + 0.06), (x, 0.72, -d / 2 + 0.06), (x, 0.72, d / 2 - 0.06), (x, 0.0, d / 2 - 0.06)]
        A.add(sweep(frame, 0.02, 4), BLACK, 0)
    for x in (-0.3, 0.3):
        A.add(box(0.55, 0.33, 0.025, 0.008), BLACK, 0, (x, 1.07, d / 2 - 0.2), (0, -math.copysign(0.25, x), 0))
        A.add(box(0.52, 0.29, 0.004), 0x1b3a5c, 0, (x - math.copysign(0.002, x), 1.07, d / 2 - 0.214), (0, -math.copysign(0.25, x), 0))
        A.add(box(0.035, 0.18, 0.035, 0.006), BLACK, 0, (x, 0.85, d / 2 - 0.17))
        A.add(box(0.18, 0.012, 0.14, 0.004), BLACK, 0, (x, 0.765, d / 2 - 0.17))
    A.add(box(0.44, 0.02, 0.15, 0.006), 0x2b2b2b, 0, (0, 0.77, -0.05))
    for i in range(14):
        for j in range(4):
            A.add(box(0.024, 0.008, 0.024, 0.002), 0x444444, 0, (-0.2 + i * 0.03, 0.784, -0.1 + j * 0.03))
    A.add(sm_mouse(), 0x2b2b2b, 0, (0.32, 0.77, -0.05))
    A.add(box(0.22, 0.003, 0.2, 0.001), 0x303a4a, 0, (0.32, 0.761, -0.05))
    A.add(box(0.2, 0.44, 0.44, 0.015), 0x15161a, 0, (-w / 2 + 0.2, 0.24, 0.0))
    A.add(box(0.004, 0.3, 0.004), 0x00e5ff, 0, (-w / 2 + 0.31, 0.26, -0.222))
    for i in range(3):
        A.add(cyl(0.025, 0.025, 0.01, 14), 0x333333, 0, (-w / 2 + 0.2, 0.35 - i * 0.07, -0.223), (PI / 2, 0, 0))
    A.add(lathe([(0, 0), (0.04, 0), (0.04, 0.1), (0.036, 0.1), (0.0, 0.006)], 14), 0xe76f51, 0, (0.55, 0.76, 0.05))

def sm_mouse():
    return subsurf(box(0.06, 0.03, 0.1, 0.012), 1)

def office_chair():
    A = Asset('p_ochair', 0.3)
    A.add(cushion(0.5, 0.08, 0.48, 0.035), 0x3d5a6c, MAIN, (0, 0.5, 0))
    A.add(cushion(0.46, 0.62, 0.08, 0.04), 0x3d5a6c, MAIN, (0, 0.9, 0.25), (-0.12, 0, 0))
    A.add(box(0.2, 0.08, 0.05, 0.02), 0x3d5a6c, MAIN, (0, 1.24, 0.29), (-0.12, 0, 0))
    A.add(cyl(0.025, 0.03, 0.34, 12, 0.004), STEEL, 0, (0, 0.3, 0))
    A.add(cyl(0.045, 0.045, 0.12, 12, 0.006), BLACK, 0, (0, 0.18, 0))
    for i in range(5):
        a = i / 5 * 2 * PI
        A.add(sweep([(0, 0.1, 0), (math.sin(a) * 0.3, 0.07, math.cos(a) * 0.3)], 0.018, 6), BLACK, 0)
        A.add(sphere(0.03, 10), BLACK, 0, (math.sin(a) * 0.3, 0.03, math.cos(a) * 0.3))
    for s in (-1, 1):
        A.add(sweep([(s * 0.22, 0.52, 0.12), (s * 0.27, 0.66, 0.1), (s * 0.27, 0.66, -0.12)], 0.016, 6), BLACK, 0)
        A.add(box(0.06, 0.03, 0.24, 0.012), 0x2b2b2b, 0, (s * 0.27, 0.68, -0.02))

def pool_table():
    A = Asset('p_pool', 0.4)
    w, d = 2.5, 1.4
    A.add(box(w, 0.18, d, 0.04), WALNUT, 0, (0, 0.72, 0))
    A.add(box(w - 0.18, 0.02, d - 0.18), FELT, 0, (0, 0.815, 0))
    for s in (-1, 1):   # bandes
        A.add(box(w - 0.3, 0.05, 0.06, 0.02), dk(FELT, 0.8), 0, (0, 0.835, s * (d / 2 - 0.12)))
        A.add(box(0.06, 0.05, d - 0.3, 0.02), dk(FELT, 0.8), 0, (s * (w / 2 - 0.12), 0.835, 0))
    for x in (-w / 2 + 0.1, 0, w / 2 - 0.1):
        for z in (-d / 2 + 0.1, d / 2 - 0.1):
            A.add(cyl(0.05, 0.05, 0.03, 14), 0x050505, 0, (x, 0.815, z))
    for x in (-w / 2 + 0.15, w / 2 - 0.15):
        for z in (-d / 2 + 0.15, d / 2 - 0.15):
            A.add(lathe([(0, 0), (0.09, 0), (0.09, 0.05), (0.06, 0.12), (0.08, 0.35), (0.06, 0.6), (0.07, 0.64), (0, 0.64)], 14), WALNUT, 0, (x, 0.0, z))
    cols = [0xffffff, 0xf1c40f, 0x2980b9, 0xc0392b, 0x8e44ad, 0xe67e22, 0x27ae60, 0x111111]
    for i, c in enumerate(cols):
        A.add(sphere(0.028, 12), c, 0, (-0.25 + (i % 4) * 0.06 + (i // 4) * 0.03, 0.855, -0.1 + (i // 4) * 0.055))
    A.add(sweep([(-0.3, 0.86, 0.3), (0.95, 0.84, 0.15)], [0.006, 0.013], 8), 0xd2a86c, 0)
    A.add(box(0.03, 0.03, 0.03, 0.005), 0x2a6fb0, 0, (0.6, 0.835, -0.4))

def arcade():
    A = Asset('p_arcade', 0.35)
    side = slab([(0.38, 0.0), (0.38, 1.8), (0.05, 1.8), (-0.12, 1.6), (-0.12, 1.5), (0.02, 1.05), (-0.38, 1.0), (-0.38, 0.0)], 0.04, 0.012)
    for s in (-1, 1):
        A.add(side.copy(), 0x1b1c1f, 0, (s * 0.35, 0, 0))
    side.free()
    A.add(box(0.66, 1.0, 0.7, 0.01), BLACK, 0, (0, 0.5, 0.02))
    A.add(box(0.66, 0.8, 0.3, 0.01), BLACK, 0, (0, 1.4, 0.22))
    A.add(box(0.7, 0.14, 0.2, 0.01), 0xe74c3c, MAIN, (0, 1.72, -0.02))
    A.add(box(0.6, 0.1, 0.004), 0xfff3c4, 0, (0, 1.72, -0.123))
    A.add(box(0.58, 0.46, 0.02, 0.01), 0x0b2a4a, 0, (0, 1.3, -0.08), (0.35, 0, 0))
    A.add(box(0.5, 0.38, 0.004), 0x2a7bd8, 0, (0, 1.3, -0.092), (0.35, 0, 0))
    A.add(box(0.66, 0.05, 0.32, 0.01), 0x2b2b2b, 0, (0, 1.0, -0.22), (-0.1, 0, 0))
    for i in range(4):
        A.add(cyl(0.025, 0.025, 0.02, 14, 0.005), [0xe74c3c, 0xf1c40f, 0x2ecc71, 0x3498db][i], 0, (0.02 + i * 0.07, 1.04, -0.26))
    A.add(cyl(0.008, 0.008, 0.06, 8), BLACK, 0, (-0.18, 1.06, -0.26))
    A.add(sphere(0.028, 12), 0xe74c3c, 0, (-0.18, 1.1, -0.26))
    A.add(box(0.68, 0.5, 0.01), 0xe74c3c, MAIN, (0, 0.45, -0.34))
    for k in range(2):
        A.add(box(0.06, 0.08, 0.01, 0.004), 0x777777, 0, (-0.1 + k * 0.2, 0.75, -0.345))
        A.add(box(0.03, 0.004, 0.012), 0xffcc00, 0, (-0.1 + k * 0.2, 0.77, -0.35))

def crate():
    A = Asset('p_crate', 0.35)
    s = 1.0
    wood, dark = 0xa47a48, 0x6e4f2c
    body = box(s - 0.02, s - 0.02, s - 0.02, 0.01)
    A.add(grid(body, 7), wood, 0, (0, s / 2, 0))
    for i in range(6):   # planches
        y = 0.08 + i * 0.165
        for (axis, sg) in (('x', -1), ('x', 1), ('z', -1), ('z', 1)):
            if axis == 'x':
                A.add(box(0.01, 0.004, s - 0.12), dk(wood, 0.8), 0, (sg * (s / 2 - 0.008), y, 0))
            else:
                A.add(box(s - 0.12, 0.004, 0.01), dk(wood, 0.8), 0, (0, y, sg * (s / 2 - 0.008)))
    for sgn in (-1, 1):
        for ax in ('x', 'z'):
            def P(u, y, t=0.0):
                return (sgn * (s / 2 + t), y, u) if ax == 'x' else (u, y, sgn * (s / 2 + t))
            frame = [P(-s / 2 + 0.045, 0.045), P(s / 2 - 0.045, 0.045), P(s / 2 - 0.045, s - 0.045), P(-s / 2 + 0.045, s - 0.045)]
            for a, b in zip(frame, frame[1:] + frame[:1]):
                mid = tuple((p + q) / 2 for p, q in zip(a, b))
                L = math.dist(a, b) + 0.09
                horiz = abs(a[1] - b[1]) < 1e-6
                if ax == 'x':
                    A.add(box(0.03, 0.09 if horiz else L, L if horiz else 0.09, 0.008), dark, 0, (mid[0] + sgn * 0.004, mid[1], mid[2]))
                else:
                    A.add(box(L if horiz else 0.09, 0.09 if horiz else L, 0.03, 0.008), dark, 0, (mid[0], mid[1], mid[2] + sgn * 0.004))
            diag_len = math.hypot(s - 0.18, s - 0.18)
            if ax == 'x':
                A.add(box(0.024, diag_len, 0.08, 0.006), dark, 0, (sgn * (s / 2 + 0.002), s / 2, 0), (sgn * 0.785, 0, 0))
            else:
                A.add(box(0.08, diag_len, 0.024, 0.006), dark, 0, (0, s / 2, sgn * (s / 2 + 0.002)), (0, 0, sgn * 0.785))
            for (u, y) in ((-s / 2 + 0.045, 0.045), (s / 2 - 0.045, 0.045), (s / 2 - 0.045, s - 0.045), (-s / 2 + 0.045, s - 0.045)):
                A.add(sphere(0.012, 6), 0x555555, 0, P(u, y, 0.022))
    A.add(box(s - 0.04, 0.02, s - 0.04, 0.006), dark, 0, (0, s + 0.0, 0))

def barrel():
    A = Asset('p_barrel', 0.35)
    prof = [(0, 0.0), (0.27, 0.0), (0.29, 0.01), (0.3, 0.05), (0.3, 0.12), (0.31, 0.15), (0.3, 0.18), (0.305, 0.45), (0.315, 0.45), (0.305, 0.47), (0.305, 0.72), (0.31, 0.75), (0.3, 0.78), (0.3, 0.86), (0.29, 0.9), (0.27, 0.905), (0.0, 0.89)]
    A.add(lathe(prof, 28), 0x2e6da4, MAIN)
    A.add(torus(0.275, 0.012, 28, 6), 0x1f4a70, 0, (0, 0.9, 0), (PI / 2, 0, 0))
    A.add(cyl(0.035, 0.035, 0.02, 12, 0.004), 0x9aa0a8, 0, (0.15, 0.9, 0.05))
    A.add(cyl(0.025, 0.025, 0.02, 10, 0.004), 0x9aa0a8, 0, (-0.16, 0.9, -0.04))
    A.add(box(0.2, 0.2, 0.01), 0xf1c40f, 0, (0, 0.55, -0.304), (0, 0, PI / 4))
    A.add(box(0.12, 0.12, 0.012), 0x111111, 0, (0, 0.55, -0.305), (0, 0, PI / 4))

def plant(big):
    A = Asset('p_plant_' + ('b' if big else 's'), 0.3)
    rnd = random.Random(5 if big else 9)
    h = 0.5 if big else 0.36
    A.add(lathe([(0, 0.0), (0.15, 0.0), (0.16, 0.02), (0.2, h - 0.04), (0.215, h - 0.03), (0.215, h), (0.19, h), (0.0, h - 0.04)], 24), 0xb5563a, MAIN)
    A.add(cyl(0.18, 0.18, 0.02, 20), 0x3b2a1a, 0, (0, h - 0.025, 0))
    n = 14 if big else 10
    for i in range(n):
        a = i / n * 2 * PI + rnd.random()
        L = 0.35 + rnd.random() * (0.6 if big else 0.3)
        tilt = 0.25 + rnd.random() * 0.5
        base = (math.sin(a) * 0.05, h - 0.02, math.cos(a) * 0.05)
        mid = (math.sin(a) * L * 0.4 * tilt * 2, h + L * 0.7, math.cos(a) * L * 0.4 * tilt * 2)
        tip = (math.sin(a) * L * tilt * 1.4, h + L * 0.85, math.cos(a) * L * tilt * 1.4)
        stem = bezier(base, mid, tip, 6)
        w = [0.006, 0.03, 0.045, 0.05, 0.045, 0.03, 0.004]
        leaf = sweep(stem, w, 4)
        for v in leaf.verts:   # feuille aplatie
            v.co.x = base[0] + (v.co.x - base[0]) * (1 if abs(math.cos(a)) > 0.7 else 0.35)
            v.co.z = base[2] + (v.co.z - base[2]) * (1 if abs(math.cos(a)) <= 0.7 else 0.35)
        A.add(leaf, [0x3e8e41, 0x2f7d32, 0x4caf50][i % 3], 0)

def floor_lamp():
    A = Asset('p_lamp', 0.3)
    A.add(lathe([(0, 0), (0.17, 0), (0.18, 0.01), (0.16, 0.03), (0.03, 0.04), (0, 0.04)], 24), BLACK, 0)
    A.add(cyl(0.012, 0.012, 1.45, 10), BLACK, 0, (0, 0.77, 0))
    A.add(lathe([(0.14, 0.3), (0.22, 0.0), (0.215, 0.0), (0.135, 0.3)], 28), CREAM, 0, (0, 1.45, 0))
    A.add(sweep([(0.0, 1.5, 0), (0.0, 1.62, 0.0)], 0.004, 6), BLACK, 0)
    A.add(sphere(0.05, 12), 0xfff6d0, 0, (0, 1.55, 0))
    A.add(sweep([(0.012, 1.2, 0), (0.03, 1.15, 0.0)], 0.004, 4), BLACK, 0)

def car():
    A = Asset('p_car', 0.5)
    glass, tire, rim, chrome = 0x1d2a36, 0x141414, 0xc9ced4, 0xd8dde2
    # carrosserie : profil latéral arrondi
    body = slab([(-2.15, 0.35), (-2.18, 0.55), (-2.1, 0.82), (-1.0, 0.92), (-0.75, 0.95), (1.4, 0.95), (2.05, 0.88), (2.17, 0.65), (2.15, 0.35)], 1.8, 0.12, 3)
    wells = [tr(tube(0.4, 2.2, 24), xform((0, 0.34, z), (0, PI / 2, 0))) for z in (-1.35, 1.35)]
    A.add(cut(body, *wells), 0xc0392b, MAIN)
    cabin = slab([(-0.9, 0.9), (-0.25, 1.4), (1.05, 1.42), (1.45, 0.92)], 1.6, 0.1, 3)
    A.add(cabin, 0xc0392b, MAIN)
    # vitres légèrement en retrait
    A.add(slab([(-0.803, 0.99), (-0.336, 1.35), (-0.3, 1.31), (-0.767, 0.95)], 1.38, 0.004, 1), glass, 0)
    A.add(slab([(1.392, 1.008), (1.122, 1.345), (1.08, 1.31), (1.35, 0.973)], 1.38, 0.004, 1), glass, 0)
    for s in (-1, 1):
        A.add(slab([(-0.65, 0.98), (-0.2, 1.33), (0.35, 1.33), (0.35, 0.98)], 0.02, 0.005), glass, 0, (s * 0.795, 0, 0))
        A.add(slab([(0.42, 0.98), (0.42, 1.33), (0.98, 1.33), (1.25, 0.98)], 0.02, 0.005), glass, 0, (s * 0.795, 0, 0))
        A.add(box(0.03, 0.4, 0.06, 0.01), BLACK, 0, (s * 0.8, 1.15, 0.385))
        for z in (-0.1, 0.85):   # poignées
            A.add(box(0.03, 0.03, 0.14, 0.01), chrome, 0, (s * 0.905, 0.85, z))
        A.add(box(0.012, 0.6, 0.004), dk(0xc0392b, 0.6), MAIN, (s * 0.903, 0.62, 0.38), (PI / 2, 0, PI / 2))
        A.add(box(0.16, 0.1, 0.18, 0.03), 0xc0392b, MAIN, (s * 0.95, 1.0, -0.7))
        A.add(box(0.01, 0.07, 0.14, 0.01), 0x9ab0c0, 0, (s * 1.03, 1.0, -0.7))
        for z in (-1.35, 1.35):   # roues
            A.add(torus(0.25, 0.1, 28, 10), tire, 0, (s * 0.8, 0.34, z), (0, PI / 2, 0))
            A.add(tube(0.25, 0.2, 24), tire, 0, (s * 0.8, 0.34, z), (0, PI / 2, 0))
            A.add(cyl(0.2, 0.2, 0.03, 24, 0.01), rim, 0, (s * 0.905, 0.34, z), (0, 0, PI / 2))
            for k in range(5):
                a = k / 5 * 2 * PI
                A.add(box(0.012, 0.15, 0.04, 0.006), 0x8a9096, 0, (s * 0.922, 0.34 + math.cos(a) * 0.1, z + math.sin(a) * 0.1), (a, 0, 0))
            A.add(cyl(0.05, 0.05, 0.03, 12, 0.008), chrome, 0, (s * 0.93, 0.34, z), (0, 0, PI / 2))
    for x in (-0.6, 0.6):
        A.add(box(0.36, 0.12, 0.04, 0.03), 0xfff6d5, 0, (x, 0.75, -2.15))
        A.add(box(0.36, 0.1, 0.04, 0.02), 0xd62424, 0, (x, 0.78, 2.13))
    A.add(box(0.9, 0.18, 0.04, 0.02), 0x1b1b1b, 0, (0, 0.55, -2.18))
    for i in range(5):
        A.add(box(0.86, 0.012, 0.01), 0x333333, 0, (0, 0.48 + i * 0.035, -2.2))
    A.add(box(0.5, 0.12, 0.02, 0.005), 0xf0f0f0, 0, (0, 0.45, 2.17))
    A.add(box(0.12, 0.1, 0.022), 0x1e4fa8, 0, (-0.19, 0.45, 2.172))
    A.add(box(1.86, 0.14, 0.3, 0.05), 0x1b1b1b, 0, (0, 0.38, -2.06))
    A.add(box(1.86, 0.14, 0.3, 0.05), 0x1b1b1b, 0, (0, 0.38, 2.04))
    A.add(box(1.4, 0.03, 0.03, 0.01), chrome, 0, (0, 0.92, -2.12))
    A.add(sweep([(0.5, 0.25, 2.1), (0.5, 0.24, 2.25)], 0.035, 10), 0x555555, 0)   # pot d'échappement
    # intérieur sombre visible à travers les vitres
    A.add(box(1.5, 0.3, 1.8, 0.05), 0x111111, 0, (0, 1.0, 0.25))
    for s in (-1, 1):
        A.add(box(0.5, 0.5, 0.12, 0.05), 0x2a2a2a, 0, (s * 0.38, 1.1, 0.35), (-0.2, 0, 0))
    A.add(torus(0.17, 0.02, 20, 6), 0x111111, 0, (0.38, 1.12, -0.35), (0.5, 0, 0))

# ------------------------------------------------------------------ objets à ramasser (src/weapons.js)
def pickups():
    A = Asset('i_med', 0.15)
    A.add(box(0.36, 0.22, 0.26, 0.04), 0xf2f2f2, 0, (0, 0.3, 0))
    A.add(box(0.31, 0.05, 0.27, 0.01), 0xe53935, 0, (0, 0.3, 0))
    A.add(box(0.09, 0.03, 0.272, 0.006), 0xffffff, 0, (0, 0.3, 0))
    A.add(box(0.03, 0.09, 0.272, 0.006), 0xffffff, 0, (0, 0.3, 0))
    A.add(sweep([(-0.07, 0.41, 0), (-0.06, 0.46, 0), (0.06, 0.46, 0), (0.07, 0.41, 0)], 0.012, 8), 0x333333, 0)
    for s in (-1, 1):
        A.add(box(0.03, 0.04, 0.02, 0.005), 0x999999, 0, (s * 0.12, 0.41, -0.13))
    A = Asset('i_ammo', 0.15)
    A.add(box(0.38, 0.2, 0.24, 0.015), 0x4b5a2a, 0, (0, 0.27, 0))
    A.add(box(0.39, 0.05, 0.25, 0.01), 0x3a4720, 0, (0, 0.37, 0))
    A.add(sweep([(-0.06, 0.4, 0), (-0.05, 0.44, 0), (0.05, 0.44, 0), (0.06, 0.4, 0)], 0.01, 8), 0x222222, 0)
    A.add(box(0.2, 0.08, 0.004), 0xd4af37, 0, (0, 0.26, -0.122))
    for i in range(5):
        x = -0.12 + i * 0.06
        A.add(cyl(0.012, 0.012, 0.05, 10), 0xd4af37, 0, (x, 0.42, 0.07))
        A.add(lathe([(0.012, 0), (0.008, 0.02), (0, 0.03)], 10), 0xb87333, 0, (x, 0.445, 0.07))
    for s in (-1, 1):
        A.add(box(0.04, 0.06, 0.02, 0.005), 0x2a2a2a, 0, (s * 0.19, 0.34, 0))
    A = Asset('i_bandage', 0.1)
    A.add(lathe([(0.03, -0.06), (0.075, -0.06), (0.078, -0.055), (0.078, 0.055), (0.075, 0.06), (0.03, 0.06)], 24), 0xf5f0e6, 0, (-0.07, 0.11, 0), (0, 0, PI / 2))
    A.add(tube(0.03, 0.122, 14), 0xd8d0c0, 0, (-0.07, 0.11, 0), (0, PI / 2, 0))
    A.add(CH.wrinkles(box(0.16, 0.012, 0.11, 0.004), -0.01, 0.01, 0.002, 80), 0xf5f0e6, 0, (0.06, 0.04, 0))
    A.add(box(0.04, 0.004, 0.012), 0xe53935, 0, (0.08, 0.048, 0))
    A.add(box(0.012, 0.004, 0.04), 0xe53935, 0, (0.08, 0.048, 0))
    A = Asset('i_bigmed', 0.2)
    A.add(subsurf(box(0.56, 0.3, 0.32, 0.07), 1), 0xc62828, 0, (0, 0.27, 0))
    A.add(box(0.16, 0.05, 0.33, 0.01), 0xffffff, 0, (0, 0.29, 0))
    A.add(box(0.05, 0.16, 0.33, 0.01), 0xffffff, 0, (0, 0.29, 0))
    A.add(box(0.58, 0.02, 0.03, 0.005), 0x222222, 0, (0, 0.4, 0))
    A.add(box(0.03, 0.05, 0.02, 0.006), 0x888888, 0, (0.22, 0.41, -0.02))
    A.add(sweep([(-0.12, 0.42, 0), (-0.1, 0.52, 0), (0.1, 0.52, 0), (0.12, 0.42, 0)], 0.018, 8), 0x222222, 0)
    A = Asset('i_armor', 0.2)
    v = CH.loft([(0.12, 0.2, 0.08), (0.35, 0.22, 0.085), (0.56, 0.2, 0.08)], 18, caps=False)
    A.add(CH.solidify(subsurf(v, 1), 0.02), 0x3b4231, 0)
    A.add(box(0.3, 0.3, 0.025, 0.01), 0x2c3224, 0, (0, 0.36, -0.09))
    for i in range(3):
        A.add(box(0.34, 0.025, 0.012, 0.004), 0x262a20, 0, (0, 0.2 + i * 0.07, -0.1))
    for x in (-0.07, 0.07):
        A.add(box(0.06, 0.1, 0.035, 0.01), 0x2c3224, 0, (x, 0.22, -0.11))
    for s in (-1, 1):
        A.add(subsurf(box(0.1, 0.06, 0.2, 0.025), 1), 0x3b4231, 0, (s * 0.12, 0.6, 0))
    A.add(torus(0.1, 0.02, 20, 6), 0x15171a, 0, (0, 0.6, 0), (PI / 2, 0, 0), (1.2, 0.8, 1))
    # caisse d'armes : corps et couvercle (charnière à l'arrière, en z = +0.31, y = 0.49)
    A = Asset('i_wcrate', 0.25)
    OL, OLD, MET, Y = 0x4d5b2c, 0x3a4521, 0x2b2f2a, 0xf2b51d
    shell = box(1.0, 0.42, 0.6, 0.03)
    A.add(cut(shell, tr(box(0.94, 0.4, 0.54), xform((0, 0.06, 0)))), OL, 0, (0, 0.28, 0))
    for i in range(4):
        A.add(box(1.004, 0.012, 0.004), OLD, 0, (0, 0.14 + i * 0.09, -0.301))
    for x in (-0.3, 0.3):
        A.add(box(0.08, 0.06, 0.64, 0.01), MET, 0, (x, 0.03, 0))
    for x in (-0.49, 0.49):
        for z in (-0.29, 0.29):
            A.add(box(0.05, 0.46, 0.05, 0.008), MET, 0, (x, 0.27, z))
    A.add(box(0.72, 0.07, 0.006), Y, 0, (0, 0.27, -0.303))
    for i in range(6):
        A.add(box(0.05, 0.075, 0.007), 0x1d1d1d, 0, (-0.3 + i * 0.12, 0.27, -0.305), (0, 0, 0.6))
    A.add(box(0.2, 0.08, 0.005), 0xe9e4d4, 0, (0.3, 0.38, -0.303))
    for x in (-0.3, 0.3):
        A.add(box(0.07, 0.07, 0.03, 0.008), 0x8a8f94, 0, (x, 0.46, -0.31))
        A.add(cyl(0.012, 0.012, 0.05, 10), 0x6a6f74, 0, (x, 0.46, -0.33), (PI / 2, 0, 0))
    for x in (-0.51, 0.51):
        A.add(sweep([(x, 0.3, -0.1), (x * 1.04, 0.33, -0.08), (x * 1.04, 0.33, 0.08), (x, 0.3, 0.1)], 0.012, 8), MET, 0)
    A.add(box(0.94, 0.02, 0.54), 0x1e2416, 0, (0, 0.1, 0))
    for x in (-0.25, 0.25):  # mousse prédécoupée
        A.add(box(0.4, 0.06, 0.48, 0.02), 0x222222, 0, (x, 0.13, 0))
    A = Asset('i_wcrate_lid', 0.25)
    A.add(box(1.02, 0.08, 0.62, 0.02), OLD, 0, (0, 0.04, -0.31))
    for i in range(5):
        A.add(box(0.9, 0.012, 0.03, 0.004), dk(OLD, 0.85), 0, (0, 0.085, -0.55 + i * 0.12))
    A.add(box(0.3, 0.012, 0.3), 0xe9e4d4, 0, (0, 0.087, -0.31))
    A.add(box(0.2, 0.01, 0.04), 0x222222, 0, (0, 0.094, -0.36))
    for x in (-0.35, 0.35):
        A.add(box(0.04, 0.02, 0.6, 0.005), MET, 0, (x, 0.085, -0.31))
        A.add(cyl(0.015, 0.015, 0.1, 10), MET, 0, (x, 0.0, 0.0), (0, 0, PI / 2))

def build_all():
    sofa(); coffee_table(); tv_unit(); bookshelf(0); bookshelf(1); bed(); nightstand(); wardrobe(); kitchen(); fridge()
    dining_table(); chair(); bathtub(); toilet(); vanity(); desk(); office_chair(); pool_table(); arcade(); crate(); barrel()
    plant(False); plant(True); floor_lamp(); car(); pickups()
    maison.furnish()       # détails ajoutés au mobilier
    maison.build_house()   # maison, carte, stations zombies

if __name__ == '__main__':
    import sys, os
    out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '.'
    reset()
    build_all()
    export(os.path.join(out, 'public/models/decor.glb'), os.path.join(out, 'blender/blend/decor.blend'))
