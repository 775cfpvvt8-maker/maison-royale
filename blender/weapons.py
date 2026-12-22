# Armes de Maison Royale modélisées dans Blender (49 armes).
# Repère : poignée à l'origine, canon vers -Z, Y vers le haut. Rôle 1 = teinte de la carcasse (W.body),
# rôle 2 = couleur de rareté. Les bandes de rareté restent ajoutées par le jeu.
import math
from lib import *

PI = math.pi
BLACK, DESERT, OLIVE, WHITE, WOOD, STEEL, NAVY, RED = 0x1c1e21, 0xb39467, 0x4a5530, 0xd9dde1, 0x6b4226, 0x8a9099, 0x283a57, 0x7a1f22
DARK, STL, RUB, GLASS, LENS, REDDOT = 0x1f2226, 0x7d838c, 0x141414, 0x4fa3ff, 0x7ec8ff, 0xff3030
BRASS, BORE = 0xc9a14a, 0x050505
MID = 1   # rôle : teinte de l'arme
ACC = 2   # rôle : couleur de rareté

# key, type, options (mêmes valeurs que DEFS dans src/weapons.js)
DEFS = [
    ('pistol', 'pistol', {}), ('compact', 'pistol', dict(body=BLACK, len=0.85)), ('deagle', 'pistol', dict(body=DESERT, len=1.3)),
    ('revolver', 'pistol', dict(body=STEEL, len=1.35, cyl=True)), ('silencer', 'pistol', dict(body=BLACK, sup=True)),
    ('machpistol', 'pistol', dict(body=NAVY)), ('blaster', 'pistol', dict(body=WHITE, len=1.1)),
    ('smg', 'smg', {}), ('uzi', 'smg', dict(body=BLACK, len=0.8)), ('vector', 'smg', dict(body=WHITE)), ('p90', 'smg', dict(body=OLIVE, len=0.95)),
    ('tacsmg', 'smg', dict(body=BLACK, sup=True)), ('heavysmg', 'smg', dict(body=RED, len=1.25)),
    ('shotgun', 'shotgun', {}), ('doublebarrel', 'shotgun', dict(body=WOOD, len=0.9)), ('tacshotgun', 'shotgun', dict(body=BLACK)),
    ('autoshotgun', 'shotgun', dict(body=OLIVE, drum=True)), ('sawedoff', 'shotgun', dict(body=WOOD, len=0.7)), ('slug', 'shotgun', dict(body=NAVY, len=1.1)),
    ('rifle', 'rifle', {}), ('ak', 'rifle', dict(body=WOOD)), ('m4', 'rifle', dict(body=BLACK, len=0.92)), ('burst', 'rifle', dict(body=DESERT)),
    ('stealthar', 'rifle', dict(body=BLACK, sup=True)), ('bullpup', 'rifle', dict(body=OLIVE, len=0.88)), ('battle', 'rifle', dict(body=STEEL, len=1.15)),
    ('marksman', 'rifle', dict(body=NAVY, len=1.1, scope=True)),
    ('lmg', 'lmg', dict(drum=True, bipod=True)), ('minigun', 'lmg', dict(body=0x3a3a3a, len=1.05, drum=True, bipod=True)),
    ('lightmg', 'lmg', dict(body=DESERT, drum=True, bipod=False)),
    ('sniper', 'sniper', {}), ('heavysniper', 'sniper', dict(body=BLACK, len=1.15)), ('dmr', 'sniper', dict(body=OLIVE, len=0.85)),
    ('semisniper', 'sniper', dict(body=STEEL)), ('silentsniper', 'sniper', dict(body=DESERT, sup=True)), ('hunting', 'sniper', dict(body=WOOD, len=0.95)),
    ('knife', 'melee', dict(shape='knife')), ('bat', 'melee', dict(shape='bat')), ('machete', 'melee', dict(shape='machete')),
    ('katana', 'melee', dict(shape='katana')), ('axe', 'melee', dict(shape='axe')), ('hammer', 'melee', dict(shape='hammer')),
    ('pan', 'melee', dict(shape='pan')), ('crowbar', 'melee', dict(shape='crowbar')),
    ('railgun', 'sniper', dict(body=WHITE, len=1.1)),
]
MODEL = {'pistol': 'pistol', 'smg': 'smg', 'shotgun': 'shotgun', 'rifle': 'rifle', 'lmg': 'rifle', 'sniper': 'sniper', 'melee': 'melee'}
MUZZLE_Z = {'melee': -0.45, 'pistol': -0.25, 'smg': -0.44, 'shotgun': -0.7, 'rifle': -0.74, 'sniper': -1.04}
BARREL_Y = {'melee': 0.0, 'pistol': 0.075, 'smg': 0.055, 'shotgun': 0.085, 'rifle': 0.07, 'sniper': 0.07}

# ------------------------------------------------------------------ pièces communes
def rail(A, z0, z1, y, w=0.026, col=DARK):
    """rail Picatinny : base + dents"""
    L = abs(z1 - z0); zc = (z0 + z1) / 2
    A.add(box(w, 0.008, L, 0.002), col, 0, (0, y + 0.004, zc))
    n = max(2, int(L / 0.012))
    for i in range(n):
        z = min(z0, z1) + (i + 0.5) * L / n
        A.add(box(w + 0.004, 0.006, L / n * 0.55), col, 0, (0, y + 0.011, z))

def holo(A, z, y):
    """viseur holographique"""
    A.add(box(0.044, 0.016, 0.075, 0.004), DARK, 0, (0, y + 0.008, z))
    hood = slab([(-0.03, 0), (0.03, 0), (0.03, 0.05), (0.015, 0.058), (-0.015, 0.058), (-0.03, 0.05)], 0.046, 0.004)
    win = box(0.034, 0.034, 0.1)
    A.add(cut(hood, tr(win, xform((0, 0.03, 0)))), DARK, 0, (0, y + 0.012, z))
    A.add(box(0.033, 0.033, 0.002), LENS, 0, (0, y + 0.043, z - 0.02))
    A.add(sphere(0.003, 8), REDDOT, 0, (0, y + 0.043, z - 0.018))
    A.add(cyl(0.006, 0.006, 0.012, 10, 0.001), STL, 0, (0.027, y + 0.035, z + 0.005), (0, 0, PI / 2))

def scope(A, z, y, L=0.3, r=0.034, mount=True, lens=GLASS):
    """lunette : tube profilé (révolution), tourelles, anneaux de montage"""
    prof = [(r * 0.78, -L / 2 - 0.0), (r * 1.25, -L / 2 + 0.002), (r * 1.3, -L / 2 + 0.05), (r * 0.82, -L / 2 + 0.085),
            (r * 0.8, L / 2 - 0.07), (r * 1.08, L / 2 - 0.04), (r * 1.08, L / 2 - 0.005), (r * 0.8, L / 2)]
    t = lathe(prof, 24)
    A.add(t, DARK, 0, (0, y, z), (PI / 2, 0, 0))
    A.add(cyl(r * 1.15, r * 1.15, 0.004, 24), lens, 0, (0, y, z - L / 2 + 0.006), (PI / 2, 0, 0))
    A.add(cyl(r * 0.95, r * 0.95, 0.004, 20), 0x2a3b4a, 0, (0, y, z + L / 2 - 0.004), (PI / 2, 0, 0))
    A.add(cyl(r * 0.6, r * 0.6, 0.06, 16, 0.003), DARK, 0, (0, y, z - 0.01))           # tourelles
    A.add(cyl(r * 0.55, r * 0.55, 0.012, 16, 0.002), ACC_C, ACC, (0, y + r * 0.6 + 0.03, z - 0.01))
    A.add(cyl(r * 0.55, r * 0.55, 0.05, 16, 0.003), DARK, 0, (r * 0.6 + 0.02, y, z - 0.01), (0, 0, PI / 2))
    for i in range(10):
        a = i / 10 * 2 * PI
        A.add(box(0.004, 0.006, 0.006), STL, 0, (math.cos(a) * r * 0.62, y + r * 0.6 + 0.025, z - 0.01 + math.sin(a) * r * 0.62))
    if mount:
        for dz in (-L * 0.25, L * 0.22):
            A.add(torus(r * 1.02, 0.006, 24, 6), DARK, 0, (0, y, z + dz))
            A.add(box(0.02, y - 0.12, 0.022, 0.003), DARK, 0, (0, (y + 0.12) / 2 - 0.002, z + dz))

def flash_hider(A, z, y, r=0.016, L=0.06):
    t = tube(r, L, 16, 0.002)
    cuts = [tr(box(0.006, r * 3, L * 0.6), xform((0, 0, -L * 0.2), (0, 0, a))) for a in (0, PI / 4, PI / 2, 3 * PI / 4)]
    A.add(cut(t, *cuts), DARK, 0, (0, y, z - L / 2))
    A.add(tube(r * 0.55, 0.004, 12), BORE, 0, (0, y, z - L + 0.001))

def brake(A, z, y, w=0.05, h=0.034, L=0.08):
    b = box(w, h, L, 0.006)
    ports = [tr(box(w * 1.2, h * 0.55, 0.012), xform((0, 0, -L / 2 + 0.02 + i * 0.02))) for i in range(3)]
    A.add(cut(b, *ports), DARK, 0, (0, y, z - L / 2))
    A.add(tube(0.008, 0.004, 12), BORE, 0, (0, y, z - L + 0.001))

def suppressor(A, z, y, L=0.15, r=0.024):
    A.add(lathe([(0.0, -L / 2), (r * 0.8, -L / 2), (r, -L / 2 + 0.008), (r, L / 2 - 0.01), (r * 0.7, L / 2)], 20), RUB, 0, (0, y, z - L / 2), (-PI / 2, 0, 0))
    for i in range(4):
        A.add(torus(r * 1.0, 0.0025, 24, 5), DARK, 0, (0, y, z - 0.03 - i * (L - 0.05) / 3))
    A.add(tube(r * 1.04, 0.012, 20, 0.002), ACC_C, ACC, (0, y, z - L + 0.008))
    A.add(tube(r * 0.3, 0.003, 10), BORE, 0, (0, y, z - L - 0.0005))

def trigger(A, z, y, guard=True, gw=0.012):
    A.add(sweep(bezier((0, y, z + 0.004), (0, y - 0.022, z + 0.006), (0, y - 0.03, z + 0.016), 6), 0.0035, 6), DARK, 0)
    if guard:
        path = [(0, y + 0.002, z - 0.022), (0, y - 0.032, z - 0.024), (0, y - 0.042, z - 0.004), (0, y - 0.04, z + 0.02), (0, y - 0.03, z + 0.034)]
        A.add(sweep(path, 0.004, 8), DARK, 0, scale=(gw / 0.008, 1, 1))

def pistol_grip(A, z, y, ang=0.25, w=0.034, col=DARK, role=0, h=0.12, stip=True):
    """poignée profilée avec appuis des doigts et rainures"""
    pts = [(0.0, 0.0), (0.03, 0.0), (0.034, -0.03), (0.03, -0.05), (0.034, -0.07), (0.03, -0.09), (0.034, -h + 0.005), (0.03, -h), (-0.02, -h), (-0.026, -h + 0.03), (-0.022, -0.03), (-0.012, 0.0)]
    g = slab(pts, w, 0.005)
    if stip:
        g = cut(g, *[tr(box(0.004, 0.004, 0.09), xform((s * w / 2, -0.025 - i * 0.016, 0.005))) for i in range(5) for s in (-1, 1)])
    A.add(g, col, role, (0, y, z), (-ang, 0, 0))   # le bas de la poignée part vers l'arrière

def mag_box(A, z, y, w=0.034, h=0.16, d=0.05, ang=0.0, curve=0.0, col=DARK, role=0, ribs=True):
    """chargeur (droit ou courbe), rainures et semelle"""
    if curve:
        n = 8
        line = bezier((0, 0), (curve * 0.15, -h * 0.5), (curve, -h), n)   # (z, y) de l'arête avant
        poly = [(lz - d / 2, ly) for lz, ly in line] + [(lz + d / 2 + 0.01 * i / n, ly) for i, (lz, ly) in reversed(list(enumerate(line)))]
        m = slab(poly, w, 0.004)
    else:
        m = box(w, h, d, 0.004)
        tr(m, xform((0, -h / 2, 0)))
    A.add(m, col, role, (0, y, z), (ang, 0, 0))
    bz = curve
    by_, bz_ = -h + 0.004, bz
    A.add(box(w + 0.006, 0.012, d + 0.012, 0.004), RUB, 0, (0, y + by_ * math.cos(ang) - bz_ * math.sin(ang), z + by_ * math.sin(ang) + bz_ * math.cos(ang)), (ang, 0, 0))
    if ribs and not curve:
        for s in (-1, 1):
            A.add(box(0.003, h * 0.7, 0.008, 0.001), dk(col if isinstance(col, int) else DARK, 0.7), 0, (s * w / 2, y - h * 0.45, z - d * 0.15), (ang, 0, 0))

def sights(A, zf, zr, y):
    A.add(slab([(-0.006, 0), (0.006, 0), (0.004, 0.012), (-0.004, 0.012)], 0.005, 0.001), DARK, 0, (0, y, zf))
    A.add(sphere(0.0018, 6), 0xffffff, 0, (0, y + 0.009, zf + 0.0045))
    rs = box(0.024, 0.012, 0.012, 0.002)
    A.add(cut(rs, tr(box(0.006, 0.02, 0.03), xform((0, 0.008, 0)))), DARK, 0, (0, y + 0.006, zr))
    for s in (-1, 1):
        A.add(sphere(0.0018, 6), 0xffffff, 0, (s * 0.0075, y + 0.008, zr - 0.0065))

ACC_C = 0xa4abb3

# ------------------------------------------------------------------ pistolets
def build_pistol(A, k, o):
    mid = o.get('body', 0x34383e)
    L = o.get('len', 1)
    if k == 'revolver':
        return build_revolver(A, o)
    if k == 'blaster':
        return build_blaster(A, o)
    s0, s1 = 0.03, -0.17 * L - 0.0  # culasse de z=0.03 à -0.17
    if k == 'deagle':
        s1 = -0.19 * L / 1.3 * 1.25
    # culasse profilée : avant chanfreiné, fenêtre d'éjection
    sl = slab([(s0, 0.0), (s1 + 0.012, 0.0), (s1, 0.012), (s1, 0.04), (s1 + 0.01, 0.05), (s0 - 0.004, 0.05), (s0, 0.042)], 0.045 if k != 'deagle' else 0.05, 0.004)
    port = tr(box(0.03, 0.02, 0.045), xform((0.02, 0.045, -0.05)))
    serr = [tr(box(0.008, 0.03, 0.0035), xform((sd * 0.024, 0.03, s0 - 0.01 - i * 0.008))) for i in range(6) for sd in (-1, 1)]
    serr_f = [tr(box(0.008, 0.03, 0.0035), xform((sd * 0.024, 0.03, s1 + 0.022 + i * 0.008))) for i in range(3) for sd in (-1, 1)]
    A.add(cut(sl, port, *serr, *serr_f), mid, MID, (0, 0.05, 0))
    if k == 'deagle':  # canon triangulé
        A.add(slab([(-0.025, 0), (0.025, 0), (0.0, 0.018)], abs(s1) - 0.02, 0.002, axis='z'), mid, MID, (0, 0.1, s1 / 2 - 0.01))
    A.add(box(0.016, 0.008, 0.03, 0.001), STL, 0, (0.016, 0.098, -0.05))          # canon visible dans la fenêtre
    A.add(tube(0.011, 0.012, 16, 0.002), STL, 0, (0, 0.075, s1 - 0.004))
    A.add(tube(0.0055, 0.004, 12), BORE, 0, (0, 0.075, s1 - 0.0095))
    # carcasse + rail sous le canon + pontet
    fr = slab([(0.02, 0.0), (0.0, 0.0), (-0.02, -0.006), (-0.06, -0.006), (-0.065, 0.0), (s1 + 0.02, 0.0), (s1 + 0.02, 0.03), (0.03, 0.03)], 0.04, 0.004)
    A.add(fr, DARK, 0, (0, 0.022, 0))
    for i in range(3):
        A.add(box(0.042, 0.004, 0.006, 0.001), DARK, 0, (0, 0.019, s1 + 0.04 + i * 0.014))
    trigger(A, -0.035, 0.022, True, 0.012)
    pistol_grip(A, 0.012, 0.024, 0.22, 0.036, ACC_C, ACC, 0.115)
    A.add(box(0.034, 0.01, 0.05, 0.003), DARK, 0, (0, -0.088, 0.03), (-0.22, 0, 0))   # semelle du chargeur
    A.add(box(0.036, 0.02, 0.012, 0.004), DARK, 0, (0, 0.04, 0.036))                # queue de castor
    A.add(cyl(0.008, 0.008, 0.012, 10, 0.002), DARK, 0, (0, 0.072, 0.038), (0, 0, PI / 2))  # chien
    A.add(box(0.006, 0.006, 0.022, 0.002), DARK, 0, (0.022, 0.043, -0.03))         # arrêtoir de culasse
    A.add(cyl(0.004, 0.004, 0.008, 8), DARK, 0, (0.022, 0.035, -0.01), (0, 0, PI / 2))
    sights(A, s1 + 0.012, s0 - 0.008, 0.1)
    if k == 'machpistol':  # chargeur long + poignée avant repliable
        mag_box(A, 0.03, -0.09, 0.03, 0.12, 0.04, 0.22, 0, DARK)
        A.add(box(0.016, 0.06, 0.02, 0.004), DARK, 0, (0, -0.02, s1 + 0.04), (0.5, 0, 0))
        A.add(box(0.03, 0.03, 0.03, 0.004), DARK, 0, (0, 0.06, s1 - 0.012))  # compensateur
    if k == 'compact':
        A.add(box(0.03, 0.012, 0.012, 0.003), ACC_C, ACC, (0, 0.012, s1 + 0.03))     # lampe
    if o.get('sup'):
        suppressor(A, s1 - 0.012, 0.075, 0.15, 0.022)

def build_revolver(A, o):
    mid = o.get('body', STEEL)
    L = 1.35
    # carcasse
    fr = slab([(0.03, 0.04), (0.04, 0.075), (0.02, 0.092), (-0.07, 0.092), (-0.075, 0.03), (-0.04, 0.02), (0.0, 0.02), (0.02, 0.025)], 0.036, 0.004)
    win = tr(box(0.05, 0.06, 0.07), xform((0, 0.06, -0.035)))
    A.add(cut(fr, win), mid, MID, (0, 0, 0))
    # barillet cannelé
    c = tube(0.032, 0.05, 24, 0.004)
    flutes = [tr(tube(0.008, 0.04), xform((math.cos(a) * 0.033, math.sin(a) * 0.033, 0))) for a in [i * PI / 3 + PI / 6 for i in range(6)]]
    c = cut(c, *flutes)
    A.add(c, STL, 0, (0, 0.06, -0.035))
    for i in range(6):
        a = i * PI / 3
        A.add(tube(0.0065, 0.004, 10), BORE, 0, (math.cos(a) * 0.019, 0.06 + math.sin(a) * 0.019, -0.062))
        A.add(tube(0.0065, 0.004, 10), BRASS, 0, (math.cos(a) * 0.019, 0.06 + math.sin(a) * 0.019, -0.009))
    A.add(tube(0.006, 0.01, 10), STL, 0, (0, 0.06, -0.066))
    # canon avec bande ventilée et logement de l'éjecteur
    bl = 0.25 * L * 0.6
    A.add(tube(0.013, bl, 20, 0.002), mid, MID, (0, 0.075, -0.07 - bl / 2))
    A.add(box(0.012, 0.012, bl, 0.003), mid, MID, (0, 0.088, -0.07 - bl / 2))
    A.add(box(0.016, 0.014, bl * 0.8, 0.004), mid, MID, (0, 0.058, -0.07 - bl * 0.4))
    A.add(tube(0.006, 0.004, 10), BORE, 0, (0, 0.075, -0.07 - bl - 0.001))
    A.add(slab([(-0.006, 0), (0.008, 0), (0.004, 0.014), (-0.004, 0.014)], 0.005, 0.001), DARK, 0, (0, 0.094, -0.07 - bl + 0.01))
    A.add(cyl(0.006, 0.006, 0.02, 10, 0.002), DARK, 0, (0, 0.085, 0.035), (0.6, 0, 0))   # chien
    A.add(box(0.008, 0.012, 0.016, 0.002), DARK, 0, (0, 0.096, 0.044), (0.6, 0, 0))
    trigger(A, -0.02, 0.025, True, 0.011)
    # crosse en bois avec médaillon
    g = slab([(0.035, 0.03), (0.06, -0.05), (0.06, -0.085), (0.03, -0.095), (0.0, -0.09), (-0.005, -0.05), (0.0, 0.02)], 0.04, 0.008)
    A.add(g, 0x5a3520, 0, (0, 0.0, 0.0))
    for s in (-1, 1):
        A.add(cyl(0.008, 0.008, 0.003, 12), ACC_C, ACC, (s * 0.021, -0.035, 0.03), (0, 0, PI / 2))

def build_blaster(A, o):
    mid = WHITE
    body = slab([(0.035, 0.03), (0.04, 0.07), (0.0, 0.095), (-0.12, 0.095), (-0.16, 0.08), (-0.17, 0.05), (-0.12, 0.035), (-0.04, 0.03)], 0.05, 0.012)
    A.add(subsurf(body, 1), mid, MID, (0, 0, 0))
    for i in range(3):  # bobines lumineuses
        A.add(torus(0.024, 0.006, 24, 8), ACC_C, ACC, (0, 0.062, -0.09 - i * 0.025))
    A.add(tube(0.016, 0.07, 20, 0.003), 0x2a2d33, 0, (0, 0.062, -0.12))
    A.add(cone_z(0.02, 0.012, 0.03, 20, 0.003), 0x2a2d33, 0, (0, 0.062, -0.175))
    A.add(tube(0.008, 0.004, 12), 0x66e0ff, 0, (0, 0.062, -0.19))
    A.add(box(0.052, 0.012, 0.09, 0.004), 0x2a2d33, 0, (0, 0.099, -0.05))
    A.add(box(0.03, 0.006, 0.05, 0.002), 0x66e0ff, 0, (0.026, 0.07, -0.03))
    A.add(box(0.03, 0.006, 0.05, 0.002), 0x66e0ff, 0, (-0.026, 0.07, -0.03))
    trigger(A, -0.03, 0.03, True, 0.012)
    pistol_grip(A, 0.015, 0.035, 0.28, 0.04, 0x2a2d33, 0, 0.12, False)
    A.add(box(0.03, 0.06, 0.004, 0.001), ACC_C, ACC, (0, -0.02, 0.048), (0.28, 0, 0))

# ------------------------------------------------------------------ mitraillettes
def build_smg(A, k, o):
    mid = o.get('body', 0x34383e)
    if k == 'p90':
        return build_p90(A, o)
    if k == 'vector':
        return build_vector(A, o)
    if k == 'uzi':
        return build_uzi(A, o)
    L = o.get('len', 1)
    z0, z1 = 0.05, -0.25 * L
    rc = slab([(z0, 0.02), (z0, 0.085), (z0 - 0.01, 0.095), (z1 + 0.02, 0.095), (z1, 0.085), (z1, 0.025), (z1 + 0.06, 0.015), (-0.04, 0.015)], 0.055, 0.006)
    port = tr(box(0.03, 0.02, 0.05), xform((0.028, 0.07, -0.06)))
    A.add(cut(rc, port), mid, MID)
    A.add(box(0.002, 0.016, 0.04, 0.001), 0x4a4e55, 0, (0.0285, 0.07, -0.06))
    for i in range(6):  # évents du garde-main
        A.add(box(0.057, 0.006, 0.016, 0.002), BORE, 0, (0, 0.05, z1 + 0.03 + i * 0.022))
    rail(A, 0.03, z1 + 0.03, 0.095, 0.03)
    holo(A, -0.08, 0.106)
    A.add(cyl(0.006, 0.006, 0.03, 10, 0.002), DARK, 0, (-0.03, 0.08, 0.03), (0, 0, PI / 2))   # levier d'armement
    A.add(sphere(0.008, 10), DARK, 0, (-0.046, 0.08, 0.03))
    trigger(A, -0.015, 0.018, True, 0.012)
    pistol_grip(A, 0.025, 0.02, 0.22, 0.038, ACC_C, ACC, 0.12)
    mag_box(A, -0.13 * L, 0.02, 0.034, 0.17 if k != 'heavysmg' else 0.2, 0.042, -0.08, 0, DARK)
    A.add(tube(0.012, 0.08, 16, 0.002), DARK, 0, (0, 0.055, z1 - 0.035))
    flash_hider(A, z1 - 0.07, 0.055, 0.015, 0.05)
    # crosse en fil d'acier repliable
    for s in (-1, 1):
        A.add(sweep([(s * 0.018, 0.075, 0.05), (s * 0.018, 0.07, 0.2), (s * 0.018, 0.02, 0.27)], 0.005, 8), STL, 0)
    A.add(box(0.05, 0.075, 0.018, 0.006), RUB, 0, (0, 0.04, 0.27))
    if k == 'heavysmg':
        A.add(box(0.03, 0.08, 0.035, 0.006), RUB, 0, (0, 0.0, z1 + 0.08), (-0.1, 0, 0))
        brake(A, z1 - 0.09, 0.055, 0.04, 0.03, 0.05)
    if o.get('sup'):
        suppressor(A, z1 - 0.08, 0.055, 0.16, 0.024)

def build_uzi(A, o):
    mid = BLACK; L = 0.8
    z1 = -0.25 * 1.1
    rc = box(0.05, 0.075, 0.3, 0.006)
    ribs = [tr(box(0.06, 0.004, 0.24), xform((0, 0.025 + i * 0.012, 0))) for i in range(3)]
    A.add(cut(rc, *ribs), mid, MID, (0, 0.055, -0.1))
    A.add(box(0.03, 0.012, 0.12, 0.003), DARK, 0, (0, 0.097, -0.07))
    A.add(cyl(0.007, 0.007, 0.02, 10, 0.002), DARK, 0, (0, 0.105, -0.04))
    sights(A, -0.24, 0.03, 0.093)
    A.add(tube(0.012, 0.06, 16, 0.002), DARK, 0, (0, 0.055, -0.28))
    for i in range(5):
        A.add(torus(0.012, 0.002, 16, 5), STL, 0, (0, 0.055, -0.26 - i * 0.008))
    # chargeur dans la poignée
    pistol_grip(A, -0.03, 0.02, 0.05, 0.04, ACC_C, ACC, 0.13, False)
    mag_box(A, -0.03, -0.1, 0.03, 0.08, 0.035, 0.05, 0, DARK)
    trigger(A, -0.07, 0.018, True, 0.012)
    A.add(box(0.04, 0.03, 0.06, 0.006), DARK, 0, (0, 0.0, -0.17))
    for s in (-1, 1):  # crosse repliée
        A.add(box(0.006, 0.02, 0.2, 0.002), STL, 0, (s * 0.028, 0.04, -0.02))
    A.add(box(0.06, 0.02, 0.03, 0.005), DARK, 0, (0, 0.04, 0.08))

def build_vector(A, o):
    mid = WHITE
    rc = slab([(0.05, 0.03), (0.05, 0.1), (-0.22, 0.1), (-0.25, 0.08), (-0.25, 0.04), (-0.12, -0.03), (-0.06, -0.03), (-0.03, 0.03)], 0.055, 0.008)
    A.add(rc, mid, MID)
    A.add(box(0.057, 0.01, 0.12, 0.003), 0x2a2d33, 0, (0, 0.03, -0.16))
    rail(A, 0.03, -0.22, 0.1, 0.03)
    holo(A, -0.06, 0.111)
    mag_box(A, -0.09, -0.02, 0.032, 0.15, 0.04, -0.05, 0, 0x2a2d33)
    trigger(A, -0.01, 0.02, True, 0.012)
    pistol_grip(A, 0.02, 0.03, 0.3, 0.036, ACC_C, ACC, 0.11)
    A.add(tube(0.012, 0.05, 16, 0.002), 0x2a2d33, 0, (0, 0.07, -0.27))
    flash_hider(A, -0.29, 0.07, 0.014, 0.05)
    A.add(box(0.05, 0.08, 0.2, 0.01), 0x2a2d33, 0, (0, 0.065, 0.15))
    A.add(box(0.056, 0.1, 0.025, 0.008), RUB, 0, (0, 0.05, 0.26))

def build_p90(A, o):
    mid = OLIVE
    shell = slab([(0.2, 0.0), (0.2, 0.08), (0.16, 0.1), (-0.12, 0.1), (-0.2, 0.08), (-0.22, 0.04), (-0.2, 0.0), (-0.09, -0.02), (-0.09, -0.1), (-0.03, -0.1), (-0.03, -0.02), (0.02, -0.02), (0.06, -0.09), (0.12, -0.09), (0.14, -0.02)], 0.06, 0.012)
    trou = tr(box(0.08, 0.06, 0.06), xform((0, -0.05, -0.06)))
    A.add(cut(subsurf(shell, 1), trou), mid, MID)
    A.add(box(0.05, 0.022, 0.32, 0.008), 0x3a3f45, 0, (0, 0.112, 0.0))           # chargeur supérieur translucide
    A.add(box(0.045, 0.012, 0.3, 0.004), BRASS, 0, (0, 0.11, 0.0))
    A.add(box(0.04, 0.03, 0.08, 0.006), DARK, 0, (0, 0.135, -0.05))
    A.add(cyl(0.012, 0.012, 0.01, 16), LENS, 0, (0, 0.135, -0.091), (PI / 2, 0, 0))
    A.add(tube(0.012, 0.05, 16, 0.002), DARK, 0, (0, 0.05, -0.24))
    flash_hider(A, -0.265, 0.05, 0.014, 0.04)
    A.add(box(0.062, 0.03, 0.02, 0.006), ACC_C, ACC, (0, 0.05, -0.19))
    trigger(A, -0.05, -0.02, False)

# ------------------------------------------------------------------ fusils à pompe
def build_shotgun(A, k, o):
    mid = o.get('body', 0x34383e)
    wood = 0x5a3520 if o.get('body') == WOOD else 0x6b4226
    if k in ('doublebarrel', 'sawedoff'):
        return build_double(A, k, o)
    L = o.get('len', 1)
    bz = -0.7 * L
    rc = slab([(0.11, 0.015), (0.11, 0.09), (0.09, 0.1), (-0.13, 0.1), (-0.13, 0.015)], 0.066, 0.008)
    port = tr(box(0.04, 0.03, 0.08), xform((0.035, 0.07, -0.02)))
    A.add(cut(rc, port), mid, MID)
    A.add(box(0.068, 0.012, 0.2, 0.003), ACC_C, ACC, (0, 0.1, -0.01))
    A.add(tube(0.026, abs(bz) - 0.12, 20, 0.003), STL, 0, (0, 0.085, (bz - 0.12) / 2 - 0.01))
    A.add(tube(0.017, 0.004, 14), BORE, 0, (0, 0.085, bz - 0.012))
    A.add(sphere(0.007, 8), ACC_C, ACC, (0, 0.115, bz + 0.02))                       # guidon
    A.add(box(0.012, 0.006, abs(bz) - 0.2, 0.002), DARK, 0, (0, 0.113, (bz - 0.12) / 2))  # bande de visée
    A.add(tube(0.02, abs(bz) * 0.72, 16, 0.003), DARK, 0, (0, 0.037, -0.13 - abs(bz) * 0.36))
    A.add(tube(0.022, 0.02, 16, 0.003), DARK, 0, (0, 0.037, -0.13 - abs(bz) * 0.72))
    A.add(box(0.012, 0.05, 0.02, 0.003), DARK, 0, (0, 0.06, -0.13 - abs(bz) * 0.7))
    # pompe striée
    pump = lathe([(0.0, -0.08), (0.03, -0.08), (0.034, -0.07), (0.034, 0.07), (0.03, 0.08), (0.0, 0.08)], 20)
    grooves = [tr(torus(0.035, 0.004, 20, 5), xform((0, -0.05 + i * 0.016, 0), (PI / 2, 0, 0))) for i in range(7)]
    pump = cut(pump, *grooves)
    pcol = wood if k == 'shotgun' else DARK
    A.add(pump, pcol, 0, (0, 0.04, -0.33 * L), (PI / 2, 0, 0), (1.1, 1, 1))
    trigger(A, 0.06, 0.015, True, 0.014)
    if k in ('tacshotgun', 'autoshotgun'):
        pistol_grip(A, 0.11, 0.02, 0.3, 0.04, RUB, 0, 0.12)
        A.add(box(0.05, 0.05, 0.26, 0.008), DARK, 0, (0, 0.06, 0.26))
        A.add(box(0.045, 0.08, 0.04, 0.008), DARK, 0, (0, 0.025, 0.37))
        A.add(box(0.056, 0.13, 0.03, 0.01), RUB, 0, (0, 0.035, 0.4))
        for s in (-1, 1):  # bouclier thermique perforé
            hs = box(0.004, 0.035, abs(bz) * 0.6, 0.001)
            holes = [tr(tube(0.006, 0.04), xform((0, 0, -abs(bz) * 0.25 + i * 0.04), (0, PI / 2, 0))) for i in range(int(abs(bz) * 0.5 / 0.04))]
            A.add(cut(hs, *holes), DARK, 0, (s * 0.026, 0.1, -0.13 - abs(bz) * 0.3))
        rail(A, 0.08, -0.1, 0.1, 0.03)
    else:
        # crosse en bois façonnée, plaque de couche
        st = slab([(0.11, 0.09), (0.11, 0.015), (0.16, -0.05), (0.43, -0.07), (0.43, 0.07), (0.25, 0.07)], 0.054, 0.012)
        A.add(st, wood, 0, (0, 0.0, 0.0))
        A.add(box(0.058, 0.15, 0.025, 0.008), RUB, 0, (0, 0.0, 0.445))
        for i in range(4):
            A.add(box(0.06, 0.004, 0.026, 0.001), BORE, 0, (0, -0.05 + i * 0.03, 0.445))
    if o.get('drum'):
        d = tube(0.075, 0.07, 32, 0.008)
        A.add(d, DARK, 0, (0, -0.03, -0.12), (0, PI / 2, 0))
        A.add(tube(0.05, 0.075, 32, 0.004), ACC_C, ACC, (0, -0.03, -0.12), (0, PI / 2, 0))
        for i in range(8):
            a = i / 8 * 2 * PI
            A.add(box(0.074, 0.008, 0.008, 0.002), STL, 0, (0, -0.03 + math.sin(a) * 0.062, -0.12 + math.cos(a) * 0.062))
    if k == 'slug':
        scope(A, -0.03, 0.15, 0.22, 0.026)
        A.add(box(0.03, 0.04, 0.1, 0.004), DARK, 0, (0, 0.115, -0.03))

def build_double(A, k, o):
    L = o.get('len', 1)
    wood = 0x5a3520
    bz = -0.7 * L
    A.add(box(0.07, 0.06, 0.1, 0.008), STL, 0, (0, 0.06, -0.06))                     # bascule
    A.add(box(0.072, 0.03, 0.08, 0.006), ACC_C, ACC, (0, 0.05, -0.06))
    for s in (-1, 1):
        A.add(tube(0.022, abs(bz) - 0.1, 20, 0.003), STL, 0, (s * 0.021, 0.085, -0.11 + (bz + 0.11) / 2))
        A.add(tube(0.015, 0.004, 14), BORE, 0, (s * 0.021, 0.085, bz - 0.001))
    A.add(box(0.012, 0.01, abs(bz) - 0.12, 0.002), STL, 0, (0, 0.108, -0.11 + (bz + 0.11) / 2))
    A.add(sphere(0.006, 8), BRASS, 0, (0, 0.116, bz + 0.015))
    A.add(box(0.05, 0.04, abs(bz) * 0.45, 0.012), wood, 0, (0, 0.05, -0.12 - abs(bz) * 0.22))  # devant
    A.add(cyl(0.012, 0.012, 0.012, 10, 0.003), STL, 0, (0, 0.098, -0.02), (PI / 2, 0, 0))
    A.add(box(0.012, 0.01, 0.05, 0.003), STL, 0, (0, 0.105, 0.01), (0.25, 0, 0))   # clé d'ouverture
    for s in (-1, 1):
        A.add(cyl(0.006, 0.006, 0.02, 8, 0.002), STL, 0, (s * 0.012, 0.09, 0.0), (0.7, 0, 0))  # chiens
    trigger(A, 0.0, 0.03, True, 0.013)
    if k == 'sawedoff':
        g = slab([(-0.0, 0.08), (0.02, 0.03), (0.07, -0.06), (0.12, -0.09), (0.15, -0.06), (0.1, 0.02), (0.06, 0.08)], 0.045, 0.012)
        A.add(g, wood, 0, (0, 0, 0))
        A.add(box(0.05, 0.03, 0.04, 0.008), DARK, 0, (0, -0.075, 0.13), (0.6, 0, 0))
    else:
        st = slab([(0.0, 0.085), (0.0, 0.025), (0.08, -0.03), (0.42, -0.07), (0.42, 0.07), (0.2, 0.065)], 0.052, 0.012)
        A.add(st, wood, 0, (0, 0.0, 0.0))
        A.add(box(0.056, 0.145, 0.022, 0.008), RUB, 0, (0, 0.0, 0.43))
        for i in range(6):  # quadrillage gravé
            A.add(box(0.054, 0.003, 0.05, 0.001), dk(wood, 0.7), 0, (0, 0.035 - i * 0.008, 0.07), (0.5, 0, 0))

# ------------------------------------------------------------------ fusils d'assaut / mitrailleuses
def build_rifle(A, k, o):
    mid = o.get('body', 0x34383e)
    L = o.get('len', 1)
    if k == 'minigun':
        return build_minigun(A, o)
    if k == 'bullpup':
        return build_bullpup(A, o)
    ak = k == 'ak'
    wood = 0x6b4226
    mz = -0.74 * L
    # boîte de culasse supérieure et inférieure
    up = slab([(0.09, 0.06), (0.09, 0.1), (0.07, 0.11), (-0.28, 0.11), (-0.3, 0.1), (-0.3, 0.06)], 0.058, 0.006)
    port = tr(box(0.04, 0.025, 0.07), xform((0.028, 0.08, -0.06)))
    A.add(cut(up, port), mid, MID)
    A.add(box(0.003, 0.02, 0.062, 0.001), 0x4a4e55, 0, (0.03, 0.08, -0.06))           # volet anti-poussière
    lo = slab([(0.09, 0.06), (0.06, 0.005), (-0.04, 0.005), (-0.06, -0.01), (-0.2, -0.01), (-0.22, 0.06)], 0.054, 0.006)
    A.add(lo, mid if not ak else DARK, MID if not ak else 0)
    A.add(cyl(0.006, 0.006, 0.062, 10, 0.002), STL, 0, (0, 0.04, -0.15), (0, 0, PI / 2))
    A.add(box(0.008, 0.014, 0.02, 0.003), DARK, 0, (0.03, 0.05, 0.02))                # sélecteur
    # garde-main
    hz0, hz1 = -0.3, -0.56 * L
    if ak:
        A.add(box(0.064, 0.06, abs(hz1 - hz0), 0.018), wood, 0, (0, 0.06, (hz0 + hz1) / 2))
        A.add(tube(0.012, abs(hz1 - hz0) + 0.04, 14, 0.002), STL, 0, (0, 0.105, (hz0 + hz1) / 2))  # tube emprunt de gaz
        for i in range(3):
            A.add(box(0.066, 0.004, 0.08, 0.001), dk(wood, 0.6), 0, (0, 0.045 + i * 0.012, (hz0 + hz1) / 2))
    else:
        hg = tube(0.034, abs(hz1 - hz0), 8, 0.004)
        vents = [tr(box(0.1, 0.012, 0.028, 0.004), xform((0, 0, -abs(hz1 - hz0) / 2 + 0.035 + i * 0.045), (0, 0, a))) for i in range(int(abs(hz1 - hz0) / 0.045) - 1) for a in (0.0, PI / 2)]
        A.add(cut(hg, *vents), DARK, 0, (0, 0.07, (hz0 + hz1) / 2), (0, 0, PI / 8))
        A.add(tube(0.012, abs(hz1 - hz0), 12), STL, 0, (0, 0.07, (hz0 + hz1) / 2))
        rail(A, 0.07, hz1 + 0.01, 0.105, 0.028)
        A.add(box(0.03, 0.08, 0.035, 0.006), DARK, 0, (0, 0.005, hz0 - 0.06), (0.1, 0, 0))   # poignée avant
        for i in range(3):
            A.add(box(0.032, 0.004, 0.036, 0.001), RUB, 0, (0, -0.005 - i * 0.015, hz0 - 0.06), (0.1, 0, 0))
    # canon, bloc de gaz, guidon
    A.add(tube(0.012, abs(mz - hz1) + 0.02, 14, 0.002), STL, 0, (0, 0.07, (mz + hz1) / 2))
    A.add(box(0.03, 0.03, 0.03, 0.005), DARK, 0, (0, 0.085, hz1 - 0.03))
    A.add(slab([(-0.008, 0), (0.008, 0), (0.004, 0.04), (-0.004, 0.04)], 0.01, 0.002), DARK, 0, (0, 0.098, hz1 - 0.03))
    if k == 'battle' or k == 'lightmg':
        brake(A, mz + 0.05, 0.07, 0.04, 0.03, 0.07)
    elif not o.get('sup'):
        flash_hider(A, mz + 0.03, 0.07, 0.016, 0.06)
    if o.get('sup'):
        suppressor(A, mz + 0.03, 0.07, 0.17, 0.025)
    # viseur / lunette
    if o.get('scope') or k == 'marksman':
        scope(A, -0.11, 0.175, 0.26, 0.028)
        rail(A, 0.08, -0.28, 0.11, 0.028)
    elif ak:
        A.add(box(0.03, 0.018, 0.05, 0.004), DARK, 0, (0, 0.12, -0.24))
        A.add(slab([(-0.02, 0), (0.02, 0), (0.0, 0.012)], 0.02, 0.002), DARK, 0, (0, 0.122, -0.24))
        A.add(box(0.06, 0.006, 0.3, 0.003), mid, MID, (0, 0.112, -0.11))          # couvercle de culasse
    elif k == 'm4':
        rail(A, 0.08, -0.28, 0.11, 0.028)
        A.add(box(0.034, 0.05, 0.1, 0.006), DARK, 0, (0, 0.14, 0.0))
        A.add(cut(box(0.03, 0.04, 0.03, 0.004), tr(box(0.008, 0.06, 0.06), xform((0, 0.01, 0)))), DARK, 0, (0, 0.175, 0.03))
        holo(A, -0.12, 0.122)
    else:
        rail(A, 0.08, -0.28, 0.11, 0.028)
        holo(A, -0.1, 0.122)
    # chargeur (courbe pour l'AK, droit cannelé sinon) ou tambour
    if o.get('drum'):
        d = tube(0.075, 0.07, 32, 0.01)
        A.add(d, DARK, 0, (0, -0.06, -0.17), (0, PI / 2, 0))
        A.add(tube(0.052, 0.075, 32, 0.004), ACC_C, ACC, (0, -0.06, -0.17), (0, PI / 2, 0))
        A.add(cyl(0.012, 0.012, 0.08, 12, 0.003), STL, 0, (0, -0.06, -0.17), (0, 0, PI / 2))
        A.add(box(0.04, 0.05, 0.05, 0.006), DARK, 0, (0, 0.0, -0.17))
    else:
        mag_box(A, -0.17, 0.01, 0.036, 0.19, 0.06, 0.06 if not ak else 0.0, -0.08 if ak else 0.0, ACC_C, ACC)
    if o.get('bipod'):
        for s in (-1, 1):
            A.add(sweep([(s * 0.012, 0.05, mz * 0.78), (s * 0.04, -0.02, mz * 0.78 + 0.02), (s * 0.06, -0.1, mz * 0.78 + 0.04)], 0.006, 8), DARK, 0)
            A.add(sphere(0.01, 8), RUB, 0, (s * 0.06, -0.1, mz * 0.78 + 0.04))
        A.add(box(0.03, 0.02, 0.03, 0.004), DARK, 0, (0, 0.05, mz * 0.78))
    trigger(A, 0.015, 0.005, True, 0.013)
    pistol_grip(A, 0.06, 0.008, 0.3, 0.038, wood if ak else DARK, 0, 0.12)
    # crosse
    if ak:
        st = slab([(0.09, 0.09), (0.09, 0.04), (0.4, -0.04), (0.4, 0.07), (0.25, 0.08)], 0.05, 0.012)
        A.add(st, wood, 0)
        A.add(box(0.054, 0.12, 0.02, 0.006), RUB, 0, (0, 0.015, 0.405))
    elif k in ('m4', 'rifle', 'burst', 'stealthar'):
        A.add(tube(0.016, 0.22, 16, 0.003), DARK, 0, (0, 0.085, 0.19))
        st = slab([(0.15, 0.1), (0.15, 0.06), (0.32, 0.0), (0.36, 0.0), (0.36, 0.11), (0.2, 0.115)], 0.05, 0.01)
        A.add(st, mid, MID)
        A.add(box(0.054, 0.12, 0.02, 0.008), RUB, 0, (0, 0.055, 0.37))
        A.add(box(0.03, 0.014, 0.1, 0.004), DARK, 0, (0, 0.122, 0.24))  # appui-joue
    else:
        st = slab([(0.09, 0.1), (0.09, 0.03), (0.36, 0.0), (0.36, 0.12)], 0.054, 0.012)
        A.add(st, mid, MID)
        A.add(box(0.058, 0.13, 0.022, 0.008), RUB, 0, (0, 0.06, 0.37))
    if k == 'lmg' or k == 'lightmg':
        A.add(box(0.045, 0.02, 0.18, 0.005), DARK, 0, (0, 0.13, -0.08))        # capot d'alimentation
        A.add(sweep([(0.0, 0.13, -0.2), (0.0, 0.18, -0.25), (0.0, 0.13, -0.3)], 0.007, 8), DARK, 0)  # poignée de transport
        A.add(sweep(bezier((0.03, 0.06, -0.12), (0.06, 0.02, -0.15), (0.03, -0.03, -0.17), 8), 0.008, 6), BRASS, 0)  # bande de cartouches

def build_bullpup(A, o):
    mid = OLIVE
    body = slab([(0.38, 0.0), (0.38, 0.1), (0.3, 0.11), (-0.1, 0.11), (-0.26, 0.09), (-0.3, 0.05), (-0.28, 0.0), (-0.12, -0.01), (0.12, -0.01)], 0.062, 0.014)
    A.add(body, mid, MID, (0, 0, -0.04))
    rail(A, 0.24, -0.24, 0.11, 0.028)
    holo(A, -0.05, 0.122)
    mag_box(A, 0.18, 0.0, 0.034, 0.16, 0.06, -0.1, 0, ACC_C, ACC)
    pistol_grip(A, -0.08, 0.0, 0.25, 0.038, DARK, 0, 0.12)
    trigger(A, -0.13, -0.002, True, 0.014)
    A.add(tube(0.012, 0.22, 14, 0.002), STL, 0, (0, 0.06, -0.42))
    flash_hider(A, -0.53, 0.06, 0.016, 0.06)
    A.add(box(0.066, 0.13, 0.025, 0.01), RUB, 0, (0, 0.05, 0.35))
    for i in range(5):
        A.add(box(0.064, 0.008, 0.025, 0.002), BORE, 0, (0, 0.06, -0.12 - i * 0.03))

def build_minigun(A, o):
    mz = -0.74 * 1.05
    A.add(box(0.12, 0.12, 0.26, 0.02), 0x3a3a3a, MID, (0, 0.06, -0.05))               # moteur
    for i in range(4):
        A.add(box(0.124, 0.004, 0.2, 0.001), BORE, 0, (0, 0.03 + i * 0.02, -0.05))
    A.add(tube(0.065, 0.03, 24, 0.004), DARK, 0, (0, 0.07, -0.2))
    A.add(tube(0.065, 0.02, 24, 0.004), DARK, 0, (0, 0.07, mz + 0.12))
    A.add(tube(0.06, 0.012, 24, 0.003), ACC_C, ACC, (0, 0.07, mz + 0.06))
    for i in range(6):
        a = i / 6 * 2 * PI
        x, y = math.cos(a) * 0.04, 0.07 + math.sin(a) * 0.04
        A.add(tube(0.012, abs(mz) - 0.18, 14, 0.002), STL, 0, (x, y, (mz - 0.2) / 2))
        A.add(tube(0.006, 0.004, 10), BORE, 0, (x, y, mz - 0.019))
    A.add(tube(0.016, abs(mz) - 0.18, 14), DARK, 0, (0, 0.07, (mz - 0.2) / 2))
    for s in (-1, 1):  # poignées
        A.add(sweep([(s * 0.06, 0.13, 0.0), (s * 0.06, 0.18, -0.05), (s * 0.06, 0.13, -0.12)], 0.009, 8), RUB, 0)
    pistol_grip(A, 0.07, 0.0, 0.2, 0.04, RUB, 0, 0.12)
    trigger(A, 0.03, 0.0, True, 0.014)
    A.add(box(0.1, 0.12, 0.14, 0.012), DARK, 0, (0.11, -0.01, -0.02))                # caisse de munitions
    A.add(sweep(bezier((0.06, 0.03, -0.06), (0.09, 0.08, -0.09), (0.11, 0.05, -0.03), 8), 0.012, 8), BRASS, 0)

# ------------------------------------------------------------------ tireurs d'élite
def build_sniper(A, k, o):
    mid = o.get('body', 0x34383e)
    L = o.get('len', 1)
    if k == 'railgun':
        return build_railgun(A, o)
    wood = 0x5a3520 if o.get('body') == WOOD else 0x6b4226
    stock_c = wood if k in ('sniper', 'hunting') else mid
    stock_r = 0 if k in ('sniper', 'hunting') else MID
    mz = -1.04 * L
    # crosse et fût d'une pièce, avec poignée pistolet creusée
    st = slab([(-0.36 * L, 0.06), (-0.36 * L, 0.02), (-0.1, 0.0), (0.02, 0.0), (0.06, -0.05), (0.11, -0.06), (0.1, 0.0), (0.18, 0.0), (0.38, -0.07), (0.38, 0.07), (0.2, 0.06), (0.1, 0.075), (-0.06, 0.08)], 0.058, 0.012)
    trou = slab([(0.025, 0.005), (0.07, 0.005), (0.08, -0.02), (0.035, -0.02)], 0.1, 0.004)
    A.add(cut(st, trou), stock_c, stock_r, (0, 0.0, 0))
    A.add(box(0.064, 0.15, 0.028, 0.01), RUB, 0, (0, 0.0, 0.39))
    if k in ('heavysniper', 'semisniper', 'dmr'):
        A.add(box(0.03, 0.02, 0.12, 0.005), DARK, 0, (0, 0.085, 0.26))   # appui-joue réglable
        for s in (-1, 1):
            A.add(cyl(0.004, 0.004, 0.03, 8), STL, 0, (s * 0.01, 0.07, 0.26))
    # boîte de culasse ronde + culasse à levier
    A.add(tube(0.026, 0.2, 20, 0.004), mid if stock_r == 0 else DARK, MID if stock_r == 0 else 0, (0, 0.085, -0.04))
    A.add(cut(box(0.03, 0.03, 0.07), box(0.001, 0.001, 0.001)), STL, 0, (0.012, 0.09, -0.04))
    A.add(cyl(0.007, 0.007, 0.065, 10, 0.002), STL, 0, (0.045, 0.085, 0.03), (0, 0, PI / 2 - 0.35))
    A.add(sphere(0.014, 12), DARK, 0, (0.075, 0.075, 0.03))
    # canon cannelé
    bl = abs(mz) - 0.2
    b = cone_z(0.014, 0.019, bl, 18, 0.002)
    fl = [tr(box(0.006, 0.006, bl * 0.6), xform((math.cos(a) * 0.017, math.sin(a) * 0.017, 0))) for a in [i * PI / 3 for i in range(6)]]
    A.add(cut(b, *fl), STL, 0, (0, 0.075, -0.14 - bl / 2))
    if o.get('sup'):
        suppressor(A, mz + 0.06, 0.075, 0.2, 0.028)
    elif k == 'heavysniper':
        brake(A, mz + 0.06, 0.075, 0.06, 0.04, 0.1)
    elif k != 'hunting':
        brake(A, mz + 0.04, 0.075, 0.045, 0.032, 0.07)
    # lunette
    big = k == 'heavysniper'
    scope(A, -0.11, 0.17, 0.32 if not big else 0.36, 0.034 if not big else 0.04)
    A.add(box(0.03, 0.02, 0.28, 0.004), DARK, 0, (0, 0.118, -0.1))
    mag = k in ('heavysniper', 'semisniper', 'dmr', 'silentsniper')
    if mag:
        mag_box(A, -0.07, 0.0, 0.04, 0.08, 0.07, 0.0, 0, ACC_C, ACC)
    else:
        A.add(box(0.05, 0.012, 0.09, 0.003), ACC_C, ACC, (0, 0.0, -0.07))
    trigger(A, 0.0, 0.0, True, 0.014)
    if k != 'hunting':  # bipied replié
        for s in (-1, 1):
            A.add(box(0.008, 0.008, 0.22, 0.002), DARK, 0, (s * 0.016, 0.046, -0.5 * L))
            A.add(sphere(0.008, 8), RUB, 0, (s * 0.016, 0.046, -0.61 * L))
        A.add(box(0.044, 0.02, 0.03, 0.005), DARK, 0, (0, 0.05, -0.38 * L))
    else:
        for i in range(5):
            A.add(box(0.06, 0.003, 0.05, 0.001), dk(wood, 0.7), 0, (0, 0.04 - i * 0.006, -0.22), (0.4, 0, 0))
        A.add(torus(0.012, 0.003, 12, 5), STL, 0, (0, 0.0, 0.3), (0, PI / 2, 0))   # anneau de bretelle

def build_railgun(A, o):
    mz = -1.04 * 1.1
    body = slab([(0.38, 0.0), (0.38, 0.12), (0.1, 0.12), (-0.25, 0.1), (-0.35, 0.06), (-0.33, 0.0), (-0.05, -0.01)], 0.07, 0.02)
    A.add(subsurf(body, 1), WHITE, MID)
    for s in (-1, 1):  # rails conducteurs
        A.add(box(0.012, 0.02, abs(mz) - 0.3, 0.004), 0x2a2d33, 0, (s * 0.022, 0.06, -0.32 + (mz + 0.32) / 2))
    for i in range(8):
        A.add(torus(0.04, 0.008, 24, 8), ACC_C, ACC, (0, 0.06, -0.38 - i * 0.07))
    A.add(tube(0.01, abs(mz) - 0.3, 12), 0x66e0ff, 0, (0, 0.06, -0.32 + (mz + 0.32) / 2))
    A.add(box(0.06, 0.03, 0.06, 0.008), 0x2a2d33, 0, (0, 0.06, mz + 0.02))
    scope(A, -0.08, 0.175, 0.24, 0.03, True, 0x66e0ff)
    A.add(box(0.05, 0.06, 0.12, 0.01), 0x2a2d33, 0, (0, 0.03, -0.2))
    A.add(box(0.046, 0.04, 0.08, 0.004), 0x66e0ff, 0, (0, 0.02, -0.2))
    pistol_grip(A, 0.02, 0.0, 0.3, 0.04, 0x2a2d33, 0, 0.12, False)
    trigger(A, -0.03, 0.0, True, 0.014)
    A.add(box(0.075, 0.13, 0.03, 0.01), 0x2a2d33, 0, (0, 0.06, 0.39))

# ------------------------------------------------------------------ armes blanches
def handle(A, z0, len_, r=0.018, col=RUB, wraps=4):
    A.add(lathe([(0, len_ / 2), (r * 0.9, len_ / 2), (r * 1.1, len_ / 2 - 0.01), (r, 0.0), (r * 1.1, -len_ / 2 + 0.01), (r * 0.9, -len_ / 2), (0, -len_ / 2)], 16), col, 0, (0, 0, z0), (PI / 2, 0, 0))
    for i in range(wraps):
        A.add(torus(r * 1.03, 0.003, 16, 5), DARK, 0, (0, 0, z0 - len_ / 2 + (i + 0.5) * len_ / wraps))

def build_melee(A, k, o):
    sh = o['shape']
    blade, edge, steel = 0xc9ced4, 0xeef2f6, STL
    wood = 0x6b4226
    if sh == 'knife':
        handle(A, 0.03, 0.13, 0.017, RUB)
        A.add(box(0.07, 0.018, 0.016, 0.004), steel, 0, (0, 0, -0.035))
        A.add(slab([(0, 0.016), (-0.17, 0.016), (-0.215, 0.006), (-0.24, -0.008), (-0.2, -0.02), (0, -0.02)], 0.007, 0.0015), blade, 0, (0, 0.005, -0.04))
        A.add(slab([(0, -0.017), (-0.2, -0.017), (-0.238, -0.008), (-0.2, -0.021), (0, -0.021)], 0.0075, 0.0005), edge, 0, (0, 0.005, -0.04))
        for i in range(6):  # dos cranté
            A.add(box(0.008, 0.006, 0.006, 0.001), blade, 0, (0, 0.024, -0.06 - i * 0.012), (0.6, 0, 0))
    elif sh == 'machete':
        handle(A, 0.03, 0.14, 0.018, wood)
        for z in (0.0, 0.06):
            A.add(cyl(0.005, 0.005, 0.04, 8), BRASS, 0, (0, 0, z), (0, 0, PI / 2))
        A.add(box(0.05, 0.02, 0.02, 0.004), steel, 0, (0, 0, -0.04))
        A.add(slab([(0, 0.02), (-0.36, 0.035), (-0.44, 0.03), (-0.47, 0.0), (-0.44, -0.035), (0, -0.03)], 0.006, 0.0015), blade, 0, (0, 0.012, -0.05))
        A.add(slab([(0, -0.027), (-0.44, -0.032), (-0.47, -0.0), (-0.44, -0.038), (0, -0.034)], 0.0066, 0.0005), edge, 0, (0, 0.012, -0.05))
    elif sh == 'katana':
        handle(A, 0.04, 0.24, 0.018, 0x1b1b2a, 0)
        for i in range(7):
            A.add(box(0.04, 0.04, 0.008, 0.004), 0xe9e1c8, 0, (0, 0, 0.14 - i * 0.034), (0, 0, 0.785))
        A.add(cyl(0.02, 0.02, 0.02, 12, 0.003), BRASS, 0, (0, 0, 0.165), (PI / 2, 0, 0))
        A.add(slab([(0.05, 0), (0.035, 0.035), (-0.035, 0.035), (-0.05, 0), (-0.035, -0.035), (0.035, -0.035)], 0.012, 0.003, axis='z'), 0xc9a43a, 0, (0, 0, -0.09))
        pts_t, pts_b = [], []
        for i in range(13):
            t = i / 12
            z = -0.1 - t * 0.64
            yb = 0.012 + 0.03 * t * t
            pts_t.append((z, yb + 0.016))
            pts_b.append((z, yb - 0.014))
        poly = pts_t + [(-0.76, 0.055)] + list(reversed(pts_b))
        A.add(slab(poly, 0.008, 0.0015), blade, 0)
        A.add(slab([(z, y + 0.001) for z, y in pts_b] + [(-0.76, 0.052)] + [(z, y - 0.004) for z, y in reversed(pts_b)], 0.0085, 0.0004), edge, 0)
    elif sh == 'bat':
        A.add(lathe([(0, 0.12), (0.03, 0.12), (0.03, 0.1), (0.02, 0.09), (0.019, -0.05), (0.024, -0.2), (0.04, -0.38), (0.043, -0.55), (0.04, -0.6), (0.0, -0.61)], 24), wood, 0, (0, 0, 0), (PI / 2, 0, 0))
        for i in range(8):
            A.add(torus(0.0205, 0.003, 16, 5), RUB, 0, (0, 0, 0.08 - i * 0.017))
        A.add(lathe([(0.0, 0.0), (0.0435, 0.0), (0.0435, 0.06), (0.0, 0.06)], 24), ACC_C, ACC, (0, 0, -0.42), (PI / 2, 0, 0))
    elif sh == 'axe':
        A.add(sweep(bezier((0, 0, 0.12), (0, -0.01, -0.2), (0, 0.0, -0.5), 10), [0.02] * 5 + [0.022] * 6, 10), wood, 0)
        handle(A, 0.07, 0.1, 0.022, RUB, 3)
        head = slab([(0.03, 0.03), (0.03, -0.03), (-0.03, -0.03), (-0.03, 0.02), (-0.06, 0.12), (-0.035, 0.18), (0.06, 0.18), (0.08, 0.12), (0.035, 0.03)], 0.02, 0.004)
        A.add(head, steel, 0, (0, -0.01, -0.46), (0, 0, 0))
        A.add(slab([(-0.06, 0.12), (-0.035, 0.18), (0.06, 0.18), (0.08, 0.12), (0.075, 0.17), (-0.04, 0.17)], 0.021, 0.001), 0xeef2f6, 0, (0, -0.01, -0.46))
        A.add(box(0.024, 0.06, 0.06, 0.006), DARK, 0, (0, 0.0, -0.46))
    elif sh == 'hammer':
        A.add(cone_z(0.02, 0.024, 0.62, 14, 0.003), DARK, 0, (0, 0, -0.22))
        handle(A, 0.05, 0.16, 0.025, RUB, 5)
        h = box(0.09, 0.09, 0.2, 0.012)
        A.add(h, steel, 0, (0, 0.0, -0.53))
        for z in (-0.44, -0.62):
            A.add(box(0.1, 0.1, 0.02, 0.006), DARK, 0, (0, 0, z))
        for i in range(3):
            for j in range(3):
                A.add(slab([(-0.012, 0), (0.012, 0), (0, 0.012)], 0.012, 0.001, axis='y'), steel, 0, (-0.025 + i * 0.025, 0.05, -0.53 - 0.06 + j * 0.06), scale=(1, 1, 1))
        A.add(box(0.03, 0.03, 0.03, 0.006), ACC_C, ACC, (0, 0, -0.44))
    elif sh == 'pan':
        handle(A, 0.03, 0.16, 0.017, RUB, 0)
        A.add(sweep([(0, 0.0, -0.05), (0, 0.004, -0.12), (0, 0.01, -0.14)], 0.01, 10), steel, 0)
        pan = lathe([(0.0, -0.018), (0.11, -0.018), (0.125, -0.01), (0.135, 0.018), (0.13, 0.02), (0.118, -0.006), (0.105, -0.012), (0.0, -0.012)], 32)
        A.add(pan, 0x2a2a2a, 0, (0, 0.0, -0.27))
        A.add(cyl(0.104, 0.104, 0.002, 32), 0x3a3a3a, 0, (0, -0.011, -0.27))
        for i in range(3):
            A.add(torus(0.03 + i * 0.03, 0.0015, 32, 4), 0x333333, 0, (0, -0.0105, -0.27), (PI / 2, 0, 0))
    elif sh == 'crowbar':
        path = [(0, -0.03, 0.14), (0, -0.04, 0.12), (0, -0.0, 0.09), (0, 0, -0.42), (0, 0.02, -0.47), (0, 0.05, -0.49), (0, 0.075, -0.48)]
        A.add(sweep(path, 0.014, 6), 0xb3262a, 0)
        A.add(box(0.03, 0.006, 0.03, 0.002), steel, 0, (0, 0.082, -0.48), (0.4, 0, 0))
        A.add(box(0.028, 0.006, 0.03, 0.002), steel, 0, (0, -0.035, 0.15), (-0.9, 0, 0))
        handle(A, 0.03, 0.16, 0.018, RUB, 4)

BUILD = {'pistol': build_pistol, 'smg': build_smg, 'shotgun': build_shotgun, 'rifle': build_rifle, 'lmg': build_rifle, 'sniper': build_sniper, 'melee': build_melee}

def nade(A, t):
    col = {'frag': 0x5f7a3a, 'impact': 0xff6a2b, 'smoke': 0x9aa3ad}[t]
    if t == 'frag':
        b = sphere(0.06, 20, (1, 1.15, 1))
        grid = [tr(box(0.2, 0.004, 0.2), xform((0, -0.05 + i * 0.025, 0))) for i in range(5)] + [tr(box(0.004, 0.2, 0.2), xform((0, 0, 0), (0, a, 0))) for a in (0, PI / 4, PI / 2, 3 * PI / 4)]
        A.add(cut(b, *grid), col, 0)
    else:
        A.add(cyl(0.045, 0.045, 0.13, 20, 0.006), col, 0)
        A.add(cyl(0.046, 0.046, 0.025, 20, 0.002), 0xffffff if t == 'smoke' else 0xffd54a, 0, (0, 0.02, 0))
        for i in range(6):
            a = i / 6 * 2 * PI
            A.add(cyl(0.005, 0.005, 0.004, 8), DARK, 0, (math.cos(a) * 0.03, 0.066, math.sin(a) * 0.03))
    A.add(cyl(0.022, 0.025, 0.035, 16, 0.003), 0x9aa0a8, 0, (0, 0.075, 0))
    A.add(sweep(bezier((0, 0.09, 0.005), (0, 0.1, 0.04), (0, 0.02, 0.06), 8), 0.005, 4), 0x2a2d30, 0, scale=(3, 1, 1))
    A.add(torus(0.016, 0.003, 16, 6), 0x9aa0a8, 0, (0.032, 0.09, 0), (0, PI / 2, 0))
    A.add(cyl(0.003, 0.003, 0.02, 6), 0x9aa0a8, 0, (0.018, 0.09, 0), (0, 0, PI / 2))

def build_all():
    for k, t, o in DEFS:
        A = Asset('w_' + k, ao_dist=0.06)
        BUILD[t](A, k, o)
    for t in ('frag', 'impact', 'smoke'):
        nade(Asset('n_' + t, ao_dist=0.05), t)

if __name__ == '__main__':
    import sys, os
    out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '.'
    reset()
    build_all()
    export(os.path.join(out, 'public/models/armes.glb'), os.path.join(out, 'blender/blend/armes.blend'))
