"""Draws taali's own mark, a favicon, a lockup and the share image's source. Run from this folder: python3 make-mark.py

The mark: two hands (rounded palms, tilted towards each other) meeting, one teal and one plum; where they overlap the ink
is dark, and three short strokes above the meeting are the sound. It is taali's own, never SYNTAX's family mark.
Then it renders icon-32.png and icon-180.png with rsvg-convert, and og.png from og.html with headless Chrome."""
import subprocess, math, shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEAL, PLUM, INK, PAPER = "#178282", "#732660", "#1d1b24", "#f3f2ef"

LEFT = 'x="13.8" y="18" width="14" height="40" rx="7" transform="rotate(14 20.8 58)"'
RIGHT = 'x="36.2" y="18" width="14" height="40" rx="7" transform="rotate(-14 43.2 58)"'
CLIP = f'<defs><clipPath id="left"><rect {LEFT}/></clipPath></defs>'

def parts():
    ticks = "".join(f'<line x1="{32+math.sin(a)*9:.2f}" y1="{14-math.cos(a)*9+2:.2f}" x2="{32+math.sin(a)*15:.2f}" y2="{14-math.cos(a)*15+2:.2f}"/>' for a in (math.radians(d) for d in (-52, 0, 52)))
    return (f'<rect {LEFT} fill="{TEAL}"/><rect {RIGHT} fill="{PLUM}"/>'
            f'<g clip-path="url(#left)"><rect {RIGHT} fill="{INK}"/></g><g stroke="{INK}" stroke-width="3" stroke-linecap="round">{ticks}</g>')

def mark(size=64):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{size}" height="{size}" role="img" aria-label="taali: two hands meeting">{CLIP}{parts()}</svg>'

def tile():
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="14" fill="{PAPER}"/>{CLIP}<g transform="translate(5 5) scale(.84)">{parts()}</g></svg>'

(HERE / "taali-mark.svg").write_text(mark() + "\n")
(HERE / "favicon.svg").write_text(tile() + "\n")
lock = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 72" width="260" height="72" role="img" aria-label="taali">{CLIP}<g transform="translate(2 4) scale(.95)">{parts()}</g>
<text x="76" y="50" font-family="Schibsted Grotesk, Helvetica Neue, Arial, sans-serif" font-size="44" font-weight="700" fill="{INK}" letter-spacing="-1">taali</text></svg>'''
(HERE / "taali-lockup.svg").write_text(lock + "\n")
for n in (32, 180):
    subprocess.run(["rsvg-convert", "-w", str(n), "-h", str(n), str(HERE / "favicon.svg"), "-o", str(HERE / f"icon-{n}.png")], check=True)
chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
subprocess.run([chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630",
                f"--screenshot={HERE/'og.png'}", (HERE / "og.html").as_uri()], check=True, stderr=subprocess.DEVNULL)
print("drawn: taali-mark.svg favicon.svg taali-lockup.svg icon-32.png icon-180.png og.png")
