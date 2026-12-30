"""Voxel models for the site. Every model is a dict {(x, y, z): '#colour'}.
x runs from heel to toe, y across the shoe, z up. One voxel is one unit."""
import math

INK, WHITE, CREAM = '#17181c', '#fbfaf5', '#f3e9d2'
RED, BLUE, SKY, YELLOW, ORANGE, PINK = '#ee3524', '#2f6bff', '#8fd0ff', '#ffc62b', '#ff7a1a', '#ff7fd0'
L, HALF = 32, 6.2


def lerp(points, u):
    for (a, b), (c, d) in zip(points, points[1:]):
        if u <= c:
            return b + (d - b) * (u - a) / (c - a or 1)
    return points[-1][1]


FOOT = [(0, .5), (.04, .7), (.12, .82), (.3, .8), (.45, .82), (.62, .98), (.78, 1), (.88, .88), (.95, .66), (1, .36)]


def half(x, grow=0.0):
    """half the width of the footprint at x"""
    return lerp(FOOT, min(1, max(0, (x + .5) / L))) * HALF + grow


def cells(grow=0.0):
    for x in range(L):
        h = half(x, grow)
        for y in range(-8, 9):
            if abs(y) <= h:
                yield x, y


def edge(x, y, grow=0.0):
    """is this on the rim of the footprint"""
    return abs(y) + 1 > half(x, grow) or x == 0 or x == L - 1 or abs(y) > half(x - 1, grow) or abs(y) > half(x + 1, grow)


def sole(v, layers, grow=.6):
    for z, c in enumerate(layers):
        for x, y in cells(grow):
            v[x, y, z] = c(x, y, z) if callable(c) else c


def upper(v, base, top, mouth, paint, lining, deep=3):
    """top: height of the upper along the shoe. mouth: (from, to) where the foot goes in."""
    for x in range(L):
        u, h = (x + .5) / L, half(x)
        t = lerp(top, u)
        for y in range(-8, 9):
            for z in range(int(t) + 1):
                if u < mouth[1]:  # around the ankle: straight walls, a hole in the middle
                    w = h * (1 - .16 * z / max(t, 1))
                    if abs(y) > w:
                        continue
                    if mouth[0] < u and z > t - deep - 6 and abs(y) < w - 1.35:
                        continue
                    inside = mouth[0] - .05 < u and abs(y) < w - .9 and z > t - deep - 7
                else:  # over the toes: rounded
                    if (abs(y) / (h + .35)) ** 2.6 + (z / (t + .6)) ** 2.8 > 1:
                        continue
                    inside = False
                v[x, y, base + z] = lining if inside and z <= t - deep - 6 else paint(x, y, z, t)


def laces(v, base, top, a, b, colour, gap=3, wide=2):
    for x in range(a, b, gap):
        z = base + int(lerp(top, (x + .5) / L)) + 1
        for y in range(-wide, wide + 1):
            v[x, y, z] = colour


def tongue(v, base, x, z0, z1, colour, wide=3):
    for z in range(z0, z1):
        for y in range(-wide, wide + 1):
            for d in (0, 1):
                v[x + d - (z - z0) // 4, y, base + z] = colour


HIGH = [(0, 15), (.06, 17), (.14, 17), (.3, 16), (.4, 16), (.5, 12.5), (.62, 9), (.76, 7), (.9, 5.5), (1, 3)]
LOW = [(0, 9), (.06, 11), (.16, 8.5), (.3, 8), (.4, 10.5), (.5, 10), (.64, 7.5), (.78, 6), (.9, 5), (1, 3)]


def side_art(rows, x0, z0, colours):
    """a small picture on the side of the shoe: rows of characters, top row first"""
    art = {}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch in colours:
                art[x0 + c, z0 + len(rows) - 1 - r] = colours[ch]
    return art


PURPLE = '#7a2bd6'


def hightop():
    """the good pair. OF is for OnlyFooters"""
    v = {}
    sole(v, [ORANGE, WHITE, WHITE])
    mark = side_art(['.OOO..OOOO', 'OO.OO.OO..', 'OO.OO.OO..', 'OO.OO.OOOO', 'OO.OO.OO..', 'OO.OO.OO..', '.OOO..OO..'], 7, 3, {'O': PURPLE})

    def paint(x, y, z, t):
        u = x / L
        if y < 0 and abs(y) > half(x) - 2.6 and (x, z) in mark and z < t - 1:
            return mark[x, z]
        if u > .86 or (u > .62 and z < 3):
            return ORANGE
        if u > .62:
            return INK if (x % 2 == 0 and y % 2 == 0 and z > t - 1.2 and abs(y) < 4) else WHITE
        if z > 13 and u < .42:
            return PURPLE
        if u < .17:
            return ORANGE
        if .42 < u <= .62 and z > t - 2.6:
            return ORANGE
        return WHITE
    upper(v, 3, HIGH, (.1, .4), paint, INK)
    tongue(v, 3, 13, 10, 20, ORANGE)
    laces(v, 3, HIGH, 15, 24, PURPLE, 2)
    return v


def flipflop():
    """a rubber chappal: white top, blue edge, blue strap"""
    v = {}
    blue = '#2350d8'
    sole(v, [blue, blue, WHITE], .7)
    for x, y in cells(.7):  # a worn heel and toes
        if (x - 6) ** 2 + y * y * 1.6 < 14 or (x - 22) ** 2 / 2 + y * y * 1.3 < 15:
            v[x, y, 2] = '#dedbd0'
    for s in (-1, 1):  # the strap: a Y. One post between the toes, then two arms back to the sides
        for i in range(101):
            t = i / 100
            x, y = 25 - 14 * t, s * 6.2 * t ** 1.15
            z = 5.5 + 2.6 * math.sin(math.pi * min(1, t * 1.25)) if t < .8 else 5.5 - 3 * (t - .8) / .2
            for dy in (0, -s):
                v[round(x), round(y) + dy, max(3, round(z))] = blue
    for z in range(3, 7):
        for x in (25, 26):
            v[x, 0, z] = blue
    return v


def clog():
    """Duolingo: green foam clogs with charms"""
    v = {}
    g, d, light = '#58cc02', '#3f9a00', '#7ee02a'
    sole(v, [d, g, g, g], .8)
    for x, y in cells(.8):
        if x < 15 and edge(x, y, .8):
            v[x, y, 4] = g
        elif x < 15:
            v[x, y, 3] = light
    top = [(0, 0), (.38, 0), (.4, 9), (.5, 10.5), (.62, 10.5), (.78, 9), (.9, 6.5), (1, 3.5)]
    holes = [(x, y) for x in range(16, 29, 4) for y in (-4, 0, 4)] + [(x, y) for x in range(18, 29, 4) for y in (-2, 2)]

    def paint(x, y, z, t):
        if (x, y) in holes and z > t - 2.4:
            return '#2c6d00'
        if z in (2, 3) and x > 17 and x % 3 != 0 and abs(y) > half(x) - 1.6:
            return '#2c6d00'
        return g
    for x in range(12, L):
        u, h = (x + .5) / L, half(x, .5)
        t = lerp(top, u)
        for y in range(-8, 9):
            for z in range(int(t) + 1):
                if (abs(y) / (h + .4)) ** 3 + (z / (t + .8)) ** 3 <= 1:
                    if x < 17 and abs(y) < h - 2 and z < t - 1.8:
                        continue
                    v[x, y, 4 + z] = paint(x, y, z, t)
    for i in range(121):  # the strap round the heel
        a = math.pi * (.5 + i / 120)
        x, y = 13 + 13.6 * math.cos(a), 6.2 * math.sin(a)
        z = 9 - 1.8 * (13 - x) / 13
        for dz in range(3):
            v[round(x), round(y), round(z) + dz] = g
    for y in (-6, -7, 6, 7):  # the button it turns on
        for dx in range(3):
            for dz in range(3):
                v[13 + dx, y, 8 + dz] = WHITE
    for (x, y), c in {(20, -4): YELLOW, (24, 0): '#ff4b4b', (18, 2): '#1cb0f6', (22, 2): ORANGE, (20, 0): WHITE, (26, -2): '#ce82ff', (28, 0): YELLOW, (24, -4): WHITE}.items():
        z = max(k[2] for k in v if k[0] == x and k[1] == y)
        for dx in (0, 1):
            for dy in (0, 1):
                v[x + dx, y + dy, z + 1] = c
    return v


def runner():
    """Spotify: green runners, the side is a sound wave"""
    v = {}
    g = '#1ed760'
    sole(v, [INK, WHITE, lambda x, y, z: WHITE if x > 7 else g, WHITE], .8)
    bars = [2, 4, 6, 3, 5, 7, 4, 6, 3, 5, 2, 3]

    def paint(x, y, z, t):
        i = x - 5
        if abs(y) > half(x) - 2.2 and i % 2 == 0 and 0 <= i // 2 < len(bars) and 1 <= z <= min(bars[i // 2], t - 1.4):
            return INK
        if x > 27 or x < 2:
            return '#14a347'
        if z > t - 1.2 and x < 13:
            return INK
        return g
    upper(v, 4, LOW, (.1, .38), paint, INK, 1)
    tongue(v, 4, 13, 8, 14, INK, 2)
    laces(v, 4, LOW, 15, 24, WHITE, 2)
    return v


def clapper():
    """Refs: black high-tops with clapperboard stripes and one blue playhead"""
    v = {}

    def stripe(x, y, z):
        return CREAM if ((x + z) // 3) % 2 else INK
    sole(v, [CREAM, stripe, stripe, stripe], .7)

    def paint(x, y, z, t):
        if x == 11 and abs(y) > half(x) - 2.4 and z < t - 1:
            return '#4fdcff'
        if x < 13 and z > 11:
            return CREAM if ((x + z) // 3) % 2 else INK
        if x > 26:
            return CREAM
        if 4 <= z <= 6 and 3 < x < 21 and abs(y) > half(x) - 2.4:
            return '#5a5c66' if x % 6 else INK
        return '#26272d'
    upper(v, 4, HIGH, (.1, .4), paint, CREAM)
    tongue(v, 4, 13, 10, 20, CREAM)
    laces(v, 4, HIGH, 15, 24, CREAM, 2)
    return v


def boot():
    """GameLooks: a hero's boots from a forest level"""
    v = {}
    a, b, c, lime = '#2f5a44', '#3f7357', '#5c936c', '#b8ff5a'
    sole(v, ['#3b2a1c', '#5b412a', '#5b412a'], .8)
    top = [(0, 19), (.12, 20), (.4, 20), (.47, 14), (.6, 9.5), (.76, 8), (.9, 6.5), (1, 4)]

    def paint(x, y, z, t):
        if x < 14 and z > 16:
            return lime if (x // 2 + z // 2) % 2 else '#e9ddbd'
        if 7 <= z <= 9 and x < 17:
            return '#e0b04a' if 6 <= x <= 9 and abs(y) > half(x) - 2.4 and not (z == 8 and 7 <= x <= 8) else '#5b412a'
        if x > 26 and z < 4:
            return '#e0b04a'
        return (a, b, c)[(x // 3 * 7 + z // 3 * 5 + (y > 0) * 3) % 3]
    upper(v, 3, top, (.08, .41), paint, INK)
    return v


def slipper():
    """Claude: soft clay slippers, warm inside"""
    v = {}
    clay, dark, wool = '#d97757', '#bd5d3e', '#fbf3e2'
    sole(v, ['#8a6a4f', '#c9a37c', '#c9a37c'], .7)
    for x, y in cells(.2):
        if x < 17:
            v[x, y, 3] = wool if (x + y) % 5 else CREAM
    top = [(0, 3), (.12, 3.5), (.3, 3.5), (.42, 7), (.48, 10.5), (.6, 10), (.76, 8), (.9, 6), (1, 3)]
    for x in range(L):
        u, h = (x + .5) / L, half(x, .4)
        t = lerp(top, u)
        for y in range(-8, 9):
            for z in range(int(t) + 1):
                if x < 15:
                    if abs(y) <= h and edge(x, y, .4):
                        v[x, y, 3 + z] = wool if z > t - 2 else clay
                elif (abs(y) / (h + .4)) ** 2.8 + (z / (t + .7)) ** 2.8 <= 1:
                    if x < 18 and abs(y) < h - 1.8 and z < t - 1.8:
                        continue
                    v[x, y, 3 + z] = wool if x < 18 and (z > t - 2.4 or abs(y) > h - 1.4) else dark if z < 1 else clay
    for x in range(19, 27):  # a pom-pom
        for y in range(-4, 5):
            for z in range(0, 9):
                if (x - 22.5) ** 2 + y * y + (z - 4) ** 2 < 13:
                    v[x, y, 11 + z] = wool if (x + y + z) % 4 else CREAM
    return v


def tick():
    """T3 Code: plain black trainers that wait for a command"""
    v = {}
    sole(v, [WHITE, WHITE, WHITE, WHITE], 1)
    for x, y in cells(1):
        if edge(x, y, 1) and x % 4 == 0:
            v[x, y, 1] = '#c9ccd4'
    mark = side_art(['##.......', '.##......', '..##.....', '.##......', '##...####'], 6, 1, {'#': '#2ee59d'})

    def paint(x, y, z, t):
        if abs(y) > half(x) - 2.2 and (x, z) in mark:
            return mark[x, z]
        if x < 3 and z > 2:
            return '#2ee59d'
        return '#1d1f25' if (x + z) % 7 else '#30333c'
    upper(v, 4, LOW, (.1, .38), paint, '#2ee59d', 1)
    tongue(v, 4, 13, 8, 14, '#30333c', 2)
    laces(v, 4, LOW, 15, 24, WHITE, 3)
    return v


def cactus(h=34, arms=((-1, 10, 9), (1, 17, 8))):
    v = {}
    a, b = '#5fae2e', '#4a9322'

    def pole(cx, z0, z1, r):
        for z in range(z0, z1):
            rr = r - (1 if z == z1 - 1 else 0)
            for x in range(-r, r + 1):
                for y in range(-r, r + 1):
                    if x * x + y * y <= rr * rr + rr * .8:
                        v[cx + x, y, z] = b if (x + y) % 2 else a
    for z in range(9):
        r = 5 + z * .28 + (1 if z > 6 else 0)
        for x in range(-9, 10):
            for y in range(-9, 10):
                if x * x + y * y <= r * r:
                    v[x, y, z] = '#6b3f26' if z == 8 and x * x + y * y < (r - 1.6) ** 2 else '#d9683a'
    pole(0, 8, 8 + h, 3)
    for s, z, up in arms:
        for i in range(3, 9):
            for y in (-1, 0, 1):
                for dz in (-1, 0, 1):
                    v[s * i, y, 8 + z + dz] = a if (i + y) % 2 else b
        pole(s * 8, 8 + z - 1, 8 + z + up, 2)
    return v


def shoebox():
    v = {}
    for x in range(36):
        for y in range(18):
            for z in range(12):
                if x in (0, 35) or y in (0, 17) or z in (0, 11):
                    v[x, y - 9, z] = ORANGE
    for x in range(-1, 37):
        for y in range(-1, 19):
            for z in range(10, 14):
                if x in (-1, 36) or y in (-1, 18) or z == 13:
                    v[x, y - 9, z] = WHITE
    return v


def shaft(v, z0, colour, cx=7, rx=5.2, ry=4.6, z1=76):
    """a leg, up and out of the picture"""
    for z in range(z0, z1):
        for x in range(-1, 18):
            for y in range(-6, 7):
                if ((x - cx) / rx) ** 2 + (y / ry) ** 2 <= 1:
                    v[x, y, z] = colour(x, y, z) if callable(colour) else colour
    return v


SKIN, SHADE = '#b9754a', '#a5643c'


def barefoot(lift=0, trousers=True):
    v = {}
    top = [(0, 7), (.06, 13), (.14, 16), (.36, 16), (.44, 11), (.58, 7.5), (.74, 5), (.86, 3.6), (1, 2.6)]
    for x in range(L - 2):
        u, h = (x + .5) / (L - 2), half(x) * .86
        t = lerp(top, u)
        for y in range(-8, 9):
            for z in range(int(t) + 1):
                if (abs(y) / (h + .3)) ** 2.6 + (z / (t + .6)) ** 3 > 1:
                    continue
                if x > 25 and y in (-3, 0, 2, 4):  # the gaps between toes
                    continue
                nail = x >= 28 and z >= t - 1.2
                v[x, y, z + lift] = RED if nail else SKIN
    shaft(v, 12 + lift, SKIN, 7, 4.2, 4)
    if trousers:
        shaft(v, 33, lambda x, y, z: '#dcd2bb' if z < 37 else CREAM, 7, 6.4, 5.8)
    return v


def in_flipflop():
    v = barefoot(3, False)
    v.update({k: c for k, c in flipflop().items() if k not in v or c == '#2350d8'})
    return shaft(v, 38, '#3a5fae', 7, 6.4, 5.8)


def in_hightop():
    return shaft(hightop(), 17, lambda x, y, z: '#6f97e6' if z < 20 else '#3a5fae', 7, 5.8, 5)


def in_clapper():
    return shaft(clapper(), 18, lambda x, y, z: CREAM if ((x + z) // 5) % 2 else INK, 7, 5.6, 4.9)


def in_boot():
    return shaft(boot(), 20, '#6b4a2f', 7, 4.6, 4)


def paw():
    v = {}
    top = [(0, 6), (.2, 8), (.5, 9.5), (.75, 9), (.9, 7), (1, 4)]
    for x in range(22):
        u = (x + .5) / 22
        h, t = 4.6 + 2 * math.sin(math.pi * min(1, u * .9)), lerp(top, u)
        for y in range(-8, 9):
            for z in range(int(t) + 1):
                if (abs(y) / h) ** 2.6 + (z / (t + .6)) ** 2.8 <= 1:
                    v[x, y, z] = INK if x > 17 and y in (-2, 2) and z < 5 else WHITE
    return shaft(v, 6, lambda x, y, z: WHITE if z < 14 + (x + y) % 3 else INK, 7, 4.6, 4.3)


def tail():
    v = {}
    pts = [(26, 76), (25, 60), (27, 44), (33, 33), (41, 31), (46, 37), (43, 44), (38, 43)]
    for (a, b), (c, d) in zip(pts, pts[1:]):
        for i in range(40):
            cx, cz = a + (c - a) * i / 40, b + (d - b) * i / 40
            for x in range(-2, 3):
                for y in range(-2, 3):
                    for z in range(-2, 3):
                        if x * x + y * y + z * z <= 5:
                            v[round(cx) + x, y, round(cz) + z] = INK
    return v


def oxford():
    v = {}
    sole(v, [lambda x, y, z: INK if x < 9 or x > 13 else INK, '#3a2a20'], .4)

    def paint(x, y, z, t):
        if x < 17:
            return INK if x in (12, 13) and z in (3, 6, 9) and abs(y) > half(x) - 2 else WHITE
        return INK
    upper(v, 2, [(0, 10), (.3, 11), (.44, 10), (.56, 7), (.76, 5.6), (.9, 4.6), (1, 2.6)], (.1, .34), paint, INK)
    return shaft(v, 11, lambda x, y, z: '#9aa0b0' if (x + y) % 4 == 0 else '#3b3f4a', 7, 6, 5.4)


ALL = dict(hightop=hightop, flipflop=flipflop, duolingo=clog, spotify=runner, refs=clapper, gamelooks=boot, claude=slipper, t3code=tick, cactus=cactus, shoebox=shoebox,
           in_flipflop=in_flipflop, in_hightop=in_hightop, barefoot=barefoot, in_clapper=in_clapper, in_boot=in_boot, paw=paw, tail=tail, oxford=oxford)
