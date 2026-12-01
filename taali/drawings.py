"""One small drawing for each element of the agent-based model syntax, opened by the "?" on its block in taali, as boardgameBuilder's
block_meta.py does for its blocks. Each is the inside of a 120 x 80 picture; svg() wraps it. The colours are taali's own: agents are drawn
as the running picture draws them (the first kind a teal circle, the second a plum square, the third an ochre triangle; hollow while
resting), lines in ink, the space's border in --line. Every colour here is 3:1 or more against the sheet the picture sits on.
build.py refuses an element of the syntax with no drawing here, and a drawing for an element the syntax does not have."""

from math import cos, sin, pi

INK, LINE, TEAL, PLUM, OCHRE, WASH = "#1d1b24", "#7b7784", "#178282", "#732660", "#a1740f", "#e4f0f0"
S = f'stroke="{INK}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"'
EDGE = f'stroke="{LINE}" stroke-width="1.5" fill="none"'


def svg(inner):
    return f'<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" role="img">{inner}</svg>'


def a(x, y, c=TEAL, r=4.5):        # an agent of the first kind
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'


def ring(x, y, c=TEAL, r=4.5):     # the same agent, hollow: resting, or gone
    return f'<circle cx="{x}" cy="{y}" r="{r - 1}" fill="none" stroke="{c}" stroke-width="2"/>'


def sq(x, y, c=PLUM, s=8):         # an agent of the second kind
    return f'<rect x="{x - s / 2}" y="{y - s / 2}" width="{s}" height="{s}" fill="{c}"/>'


def tri(x, y, c=OCHRE, r=5):       # an agent of the third kind
    return f'<path d="M{x} {y - r * 1.2} L{x + r * 1.1} {y + r * .8} L{x - r * 1.1} {y + r * .8} Z" fill="{c}"/>'


def arrow(d, head):                # a path and its head, both in ink
    return f'<path d="{d}" {S}/><path d="{head}" {S}/>'


def grid(x, y, cols, rows, s):
    lines = "".join(f'<line x1="{x + i * s}" y1="{y}" x2="{x + i * s}" y2="{y + rows * s}" {EDGE}/>' for i in range(cols + 1))
    lines += "".join(f'<line x1="{x}" y1="{y + j * s}" x2="{x + cols * s}" y2="{y + j * s}" {EDGE}/>' for j in range(rows + 1))
    return lines


def box(x, y, w, h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" {EDGE}/>'


def cell(x, y, s, fill=WASH, stroke=TEAL):
    return f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'


def link(x1, y1, x2, y2, w=1.6, c=INK):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"/>'


def num(x, y, n, c=INK):           # a single number, where order is what the drawing shows
    return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Spline Sans Mono, Menlo, monospace" font-size="11" font-weight="700" fill="{c}">{n}</text>'


def axes(x, y, w, h):
    return f'<path d="M{x} {y} L{x} {y + h} L{x + w} {y + h}" {S}/>'


def bar(x, y, filled):             # energy, full or empty
    inner = f'<rect x="{x + 1.5}" y="{y + 1.5}" width="{17 * filled}" height="5" fill="{INK}"/>' if filled else ""
    return f'<rect x="{x}" y="{y}" width="20" height="8" {EDGE}/>' + inner


NET = [(22, 20), (48, 12), (78, 22), (98, 48), (70, 64), (36, 60), (14, 46)]


def net(links, filled=None, hollow=()):
    out = "".join(link(*NET[i], *NET[j]) for i, j in links)
    for k, (x, y) in enumerate(NET):
        out += ring(x, y, LINE) if k in hollow else a(x, y, PLUM if k == filled else TEAL)
    return out


NEAR = [(16, 18), (34, 12), (28, 32), (86, 14), (104, 24), (96, 40), (44, 60), (62, 66), (80, 60)]   # three groups, each linked within
ON_RING = [(round(60 + 30 * cos(i * pi / 4), 1), round(40 + 30 * sin(i * pi / 4), 1)) for i in range(8)]


DRAWINGS = {
    "space": {
        "a grid of cells": grid(12, 8, 6, 4, 16) + sq(36, 32, TEAL, 12) + sq(68, 16, PLUM, 12) + sq(84, 48, TEAL, 12) + sq(52, 64, PLUM, 12) + sq(100, 32, PLUM, 12),
        "an open plane": box(12, 8, 96, 64) + a(26, 22) + a(41, 51) + a(67, 30) + a(90, 58) + a(58, 62) + a(93, 19) + a(30, 38),
        "connections only": net([(0, 1), (1, 2), (2, 3), (1, 5), (3, 4), (5, 6), (0, 6), (2, 4)]),
    },
    "edges": {
        "wrap round": box(16, 12, 88, 56) + a(82, 40) + arrow("M88 40 L114 40", "M109 35 L114 40 L109 45") + arrow("M6 40 L32 40", "M27 35 L32 40 L27 45") + ring(38, 40, TEAL),
        "bounce back": box(16, 12, 88, 56) + a(36, 56) + arrow("M42 52 L102 26 L60 14", "M66 11 L60 14 L65 19"),
        "fall out": box(16, 12, 74, 56) + a(60, 40) + arrow("M66 40 L104 40", "M99 35 L104 40 L99 45") + ring(112, 40, LINE),
    },
    "kinds of agent": {
        "one kind": a(26, 28) + a(48, 50) + a(66, 24) + a(86, 50) + a(102, 28) + a(36, 62) + a(76, 66),
        "two kinds": a(26, 28) + sq(48, 50) + a(66, 24) + sq(86, 50) + sq(102, 28) + a(36, 62) + sq(76, 66),
        "several kinds": a(26, 28) + sq(48, 50) + tri(66, 24) + a(86, 50) + tri(102, 30) + sq(36, 62) + tri(76, 64),
    },
    "noticing": {
        "the eight cells around": grid(10, 10, 5, 3, 20) + "".join(cell(10 + 20 * i, 10 + 20 * j, 20) for i in (1, 2, 3) for j in (0, 1, 2) if (i, j) != (2, 1)) + a(60, 40, TEAL, 6),
        "the four cells around": grid(10, 10, 5, 3, 20) + "".join(cell(x, y, 20) for x, y in [(50, 10), (30, 30), (70, 30), (50, 50)]) + a(60, 40, TEAL, 6),
        "anyone within a distance": f'<circle cx="60" cy="40" r="28" fill="{WASH}" stroke="{TEAL}" stroke-width="2" stroke-dasharray="5 4"/>' + a(60, 40, INK, 5)
            + a(44, 30) + a(74, 52) + a(70, 22) + ring(14, 18, LINE) + ring(106, 62, LINE) + ring(104, 16, LINE) + ring(18, 66, LINE),
        "those it is connected to": link(60, 40, 22, 18) + link(60, 40, 102, 22) + link(60, 40, 30, 68) + a(60, 40, INK, 5) + a(22, 18) + a(102, 22) + a(30, 68)
            + ring(76, 52, LINE) + ring(46, 26, LINE) + ring(98, 64, LINE),
    },
    "moving": {
        "stays put": "".join(box(6 + 38 * k, 16, 32, 48) + a(22 + 38 * k, 40) + num(22 + 38 * k, 12, k + 1) for k in range(3)),
        "wanders": a(18, 56) + arrow("M24 52 C34 40 30 26 44 30 C58 34 52 58 68 54 C82 50 74 24 90 22 L100 24", "M95 19 L100 24 L94 28"),
        "moves to an empty cell when unhappy": grid(10, 10, 5, 3, 20) + sq(20, 40, PLUM, 14) + sq(40, 20, PLUM, 14) + sq(40, 60, PLUM, 14) + sq(20, 60, PLUM, 14) + sq(20, 20, PLUM, 14)
            + a(40, 40, TEAL, 6) + arrow("M47 35 C62 20 82 20 96 31", "M90 31 L96 31 L95 25") + ring(100, 40, TEAL, 7),
        "goes towards a place": a(18, 60) + arrow("M24 56 L84 26", "M77 25 L84 26 L81 33") + f'<circle cx="96" cy="20" r="11" fill="none" stroke="{PLUM}" stroke-width="2"/><circle cx="96" cy="20" r="4" fill="{PLUM}"/>',
        "keeps away from others": a(60, 40, TEAL, 6) + a(38, 28, LINE) + a(82, 28, LINE) + a(60, 68, LINE)
            + arrow("M66 46 L84 58", "M78 59 L84 58 L82 52") + arrow("M54 46 L36 58", "M42 59 L36 58 L38 52") + arrow("M60 32 L60 12", "M55 17 L60 12 L65 17"),
    },
    "connections": {
        "a ring": "".join(link(*ON_RING[i], *ON_RING[(i + 1) % 8]) for i in range(8)) + "".join(a(x, y) for x, y in ON_RING),
        "at random": net([(0, 3), (1, 4), (2, 6), (5, 2), (0, 4)]),
        "to the nearest": "".join(link(*P[i], *P[j]) for P in [NEAR] for i, j in [(0, 1), (1, 2), (0, 2), (3, 4), (4, 5), (6, 7), (7, 8)]) + "".join(a(x, y) for x, y in NEAR),
    },
    "rule": {
        "too few like me, so I move": grid(6, 14, 3, 3, 16) + sq(14, 22, PLUM, 11) + sq(30, 22, PLUM, 11) + sq(46, 22, PLUM, 11) + sq(14, 38, PLUM, 11) + sq(46, 54, PLUM, 11) + a(30, 38, TEAL, 6)
            + arrow("M58 40 L66 40", "M62 36 L66 40 L62 44") + grid(70, 14, 3, 3, 16) + a(78, 22) + a(110, 22) + a(78, 54) + a(94, 38, TEAL, 6) + sq(110, 54, PLUM, 11),
        "copy the majority": a(10, 22) + a(26, 12) + a(42, 22) + a(10, 58) + sq(42, 58) + sq(26, 40, LINE, 10) + f'<circle cx="26" cy="40" r="15" fill="none" {EDGE}/>'
            + arrow("M53 40 L67 40", "M63 36 L67 40 L63 44")
            + a(78, 22) + a(94, 12) + a(110, 22) + a(78, 58) + sq(110, 58) + a(94, 40, TEAL, 6) + f'<circle cx="94" cy="40" r="15" fill="none" {EDGE}/>',
        "meet halfway": f'<line x1="10" y1="28" x2="110" y2="28" {EDGE}/><line x1="10" y1="60" x2="110" y2="60" {EDGE}/>' + a(24, 28) + sq(96, 28)
            + arrow("M30 36 L48 54", "M42 54 L48 54 L48 48") + arrow("M90 36 L72 54", "M78 54 L72 54 L72 48") + a(54, 60) + sq(66, 60),
        "pass it on": link(16, 40, 104, 40) + sq(16, 40, PLUM, 12) + sq(46, 40, PLUM, 12) + arrow("M24 30 C28 22 36 22 40 30", "M35 29 L40 30 L41 25")
            + arrow("M54 30 C58 22 66 22 70 30", "M65 29 L70 30 L71 25") + ring(76, 40, TEAL, 7) + ring(104, 40, TEAL, 7),
        "rest when tired": a(24, 34, TEAL, 9) + bar(14, 52, 1) + arrow("M44 38 L72 38", "M67 33 L72 38 L67 43") + ring(96, 34, TEAL, 10) + bar(86, 52, 0),
        "a small model chooses": a(14, 40) + link(20, 40, 36, 40) + f'<rect x="36" y="26" width="28" height="28" rx="4" fill="{INK}"/>'
            + link(64, 40, 96, 16, 1.6, LINE) + link(64, 40, 96, 64, 1.6, LINE) + arrow("M64 40 L92 40", "M87 35 L92 40 L87 45")
            + ring(104, 16, LINE) + a(104, 40, PLUM, 6) + ring(104, 64, LINE),
    },
    "turns": {
        "one by one, in a new random order each step": "".join(a(24 + 24 * i, 24) + num(24 + 24 * i, 14, n) for i, n in enumerate([3, 1, 4, 2]))
            + "".join(a(24 + 24 * i, 62) + num(24 + 24 * i, 52, n) for i, n in enumerate([2, 4, 1, 3])),
        "one by one, in the same order each step": "".join(a(24 + 24 * i, 24) + num(24 + 24 * i, 14, i + 1) for i in range(4))
            + "".join(a(24 + 24 * i, 62) + num(24 + 24 * i, 52, i + 1) for i in range(4)),
        "all at once": "".join(ring(24 + 24 * i, 18, TEAL) + arrow(f"M{24 + 24 * i} 26 L{24 + 24 * i} 52", f"M{20 + 24 * i} 47 L{24 + 24 * i} 52 L{28 + 24 * i} 47") + a(24 + 24 * i, 62) for i in range(4))
            + f'<line x1="10" y1="39" x2="110" y2="39" stroke="{PLUM}" stroke-width="2" stroke-dasharray="4 3"/>',
    },
    "watching": {
        "the picture": f'<rect x="14" y="8" width="92" height="64" rx="3" fill="none" stroke="{INK}" stroke-width="3"/>' + a(30, 24) + sq(48, 50) + a(66, 30) + sq(86, 54) + a(90, 22) + sq(38, 34) + a(62, 58),
        "a count of each kind over time": axes(14, 8, 96, 62) + f'<path d="M16 50 C40 46 56 30 106 18" fill="none" stroke="{TEAL}" stroke-width="2.5"/><path d="M16 30 C40 34 60 52 106 62" fill="none" stroke="{PLUM}" stroke-width="2.5"/>',
        "how mixed the neighbourhoods are": axes(46, 8, 66, 62) + f'<path d="M48 18 C70 22 84 56 110 62" fill="none" stroke="{INK}" stroke-width="2.5"/>'
            + grid(6, 10, 2, 2, 12) + a(12, 16, TEAL, 3.5) + sq(24, 16, PLUM, 7) + sq(12, 28, PLUM, 7) + a(24, 28, TEAL, 3.5)
            + grid(6, 46, 2, 2, 12) + a(12, 52, TEAL, 3.5) + a(24, 52, TEAL, 3.5) + a(12, 64, TEAL, 3.5) + a(24, 64, TEAL, 3.5),
        "how far opinions are spread": "".join(f'<line x1="10" y1="{y}" x2="110" y2="{y}" {EDGE}/>' for y in (18, 40, 62))
            + "".join(a(x, 18, TEAL, 3.5) for x in (16, 38, 60, 84, 104)) + "".join(a(x, 40, TEAL, 3.5) for x in (36, 50, 62, 76, 86)) + "".join(a(x, 62, TEAL, 3.5) for x in (54, 58, 61, 64, 68))
            + f'<path d="M16 10 L104 10 M16 7 L16 13 M104 7 L104 13 M54 70 L68 70 M54 67 L54 73 M68 67 L68 73" stroke="{PLUM}" stroke-width="2"/>',
    },
    "ending": {
        "runs until stopped": f'<path d="M10 40 L72 40" {S}/>' + "".join(f'<line x1="{x}" y1="35" x2="{x}" y2="45" {EDGE}/>' for x in range(14, 74, 10))
            + f'<path d="M78 40 L86 40" {S} stroke-dasharray="2 4"/>' + f'<rect x="94" y="28" width="22" height="24" rx="3" fill="{PLUM}"/><rect x="100" y="34" width="10" height="12" fill="#fbfaf8"/>',
        "stops after a number of steps": f'<path d="M10 40 L94 40" {S}/>' + "".join(f'<line x1="{x}" y1="35" x2="{x}" y2="45" {EDGE}/>' for x in range(14, 96, 10))
            + f'<line x1="98" y1="24" x2="98" y2="56" stroke="{PLUM}" stroke-width="4"/>' + num(98, 18, 9, PLUM),
        "stops when nothing changes": "".join(box(8 + 40 * k, 18, 32, 44) + a(16 + 40 * k, 28) + sq(30 + 40 * k, 50) + a(26 + 40 * k, 36) for k in range(2))
            + f'<path d="M42 37 L46 37 M42 43 L46 43" stroke="{INK}" stroke-width="2"/>' + f'<line x1="100" y1="16" x2="100" y2="64" stroke="{PLUM}" stroke-width="4"/>',
    },
    "chance": {
        "the same each run": "".join(box(10 + 54 * k, 14, 46, 52) + a(20 + 54 * k, 26) + sq(42 + 54 * k, 52) + a(34 + 54 * k, 40) + sq(24 + 54 * k, 56) + a(46 + 54 * k, 24) for k in range(2))
            + num(33, 10, 1) + num(87, 10, 2),
        "different each run": box(10, 14, 46, 52) + a(20, 26) + sq(42, 52) + a(34, 40) + sq(24, 56) + a(46, 24)
            + box(64, 14, 46, 52) + a(100, 56) + sq(74, 24) + a(80, 48) + sq(102, 30) + a(90, 38) + num(33, 10, 1) + num(87, 10, 2),
    },
}
