"""Build taali, the builder for agent-based models, into site/. Run from this folder: python3 build.py

The syntax is read from ../abm-syntax.json, the one source (SYNTAX's own build reads it from there too), and embedded in the page. The exemplars are read from
../exemplars.json. The build stops if any exemplar names an element the syntax does not have, if AgentJS's own list of
elements (MODEL_ELEMENTS in the library) differs from the syntax, or if an edge in the stylesheet falls under 3:1 contrast."""
import html, json, re, shutil, subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
TALI = HERE.parent
syntax = json.loads((TALI / "abm-syntax.json").read_text())
exemplars = json.loads((TALI / "exemplars.json").read_text())
VERSION = (HERE / "VERSION").read_text().strip()
AGENTJS = json.loads((TALI.parent / "package.json").read_text())["version"]   # taali ships inside AgentJS, so it runs the library it is packed with

names = {t["name"]: {x["name"] for x in t["elements"]} for t in syntax["element_types"]}

def check(where, section, element):
    if element not in names.get(section, ()):
        raise SystemExit(f"{where}: '{element}' is not an element of '{section}' in the agent-based model syntax")

for ex in exemplars:
    c, w = ex["config"], ex["slug"]
    for key in c:
        if key != "name" and key not in names: raise SystemExit(f"{w}: '{key}' is not an element type of the syntax")
    for key, v in c.items():
        if key == "name": continue
        if key == "kinds of agent": check(w, key, v["element"])
        elif key == "moving":
            for kind, m in v.items(): check(w, key, m["element"])
        elif key in ("rule", "watching"):
            for r in v: check(w, key, r["element"])
        else: check(w, key, v["element"])

# Every element has its drawing, opened by the "?" on its block, and every drawing is of an element the syntax has.
import sys; sys.dont_write_bytecode = True; sys.path.insert(0, str(TALI)); from drawings import DRAWINGS, svg
for section, elems in names.items():
    have = set(DRAWINGS.get(section, {}))
    if elems - have: raise SystemExit(f"no drawing for {sorted(elems - have)} in '{section}': add one to drawings.py")
    if have - elems: raise SystemExit(f"drawings.py draws {sorted(have - elems)} in '{section}', which the syntax does not have")
if set(DRAWINGS) - set(names): raise SystemExit(f"drawings.py has element types the syntax does not: {sorted(set(DRAWINGS) - set(names))}")
pictures = {s: {e: svg(inner) for e, inner in d.items()} for s, d in DRAWINGS.items()}

# taali runs the library it ships with: the repository's own build (npm run build). AgentJS's list of elements must be the syntax's.
CLONE = TALI.parent / "dist" / "index.es.js"
if not CLONE.exists(): raise SystemExit("no dist/index.es.js: run npm run build in the repository first")
run = subprocess.run(["node", "--input-type=module", "-e", f"import {{ MODEL_ELEMENTS }} from {json.dumps(CLONE.as_uri())}; console.log(JSON.stringify(MODEL_ELEMENTS));"], capture_output=True, text=True)
if run.returncode: raise SystemExit("could not read MODEL_ELEMENTS from the library: " + run.stderr[-300:])
library = json.loads(run.stdout)
for section, elems in names.items():
    if section not in library or set(library[section]) != elems:
        raise SystemExit(f"AgentJS lists {sorted(library.get(section, []))} for '{section}', the syntax {sorted(elems)}")

# Every edge at 3:1 or more, measured.
css = (HERE / "app.css").read_text()
tokens = dict(re.findall(r"--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})", css))
def lum(h):
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
def ratio(a, b):
    la, lb = sorted((lum(tokens[a]), lum(tokens[b])), reverse=True)
    return (la + 0.05) / (lb + 0.05)
edges = [("line", "paper"), ("line", "sheet"), ("line", "teal-wash"), ("line", "plum-wash"), ("teal", "sheet"), ("teal", "paper"), ("plum", "sheet"), ("plum", "paper"), ("ink", "sheet")]
report = []
for a, b in edges:
    r = ratio(a, b); report.append(f"{a} on {b} {r:.2f}")
    if r < 3: raise SystemExit(f"an edge is under 3:1: {a} on {b} is {r:.2f}")
text = [("ink2", "sheet", 4.5), ("ink2", "paper", 4.5), ("ink", "paper", 4.5), ("sheet", "ink", 4.5), ("plum", "plum-wash", 4.5)]
for a, b, need in text:
    r = ratio(a, b); report.append(f"text {a} on {b} {r:.2f}")
    if r < need: raise SystemExit(f"text under {need}:1: {a} on {b} is {r:.2f}")

data = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
mark = (TALI / "brand" / "taali-mark.svg").read_text().strip().replace('width="64" height="64"', 'width="40" height="40"')
page = (HERE / "index.template.html").read_text()
for k, v in {"VERSION": VERSION, "AGENTJS": AGENTJS, "MARK": mark, "SYNTAX": data(syntax), "EXEMPLARS": data(exemplars), "DRAWINGS": data(pictures)}.items():
    page = page.replace("{{" + k + "}}", v)
out = HERE / "site"
shutil.rmtree(out, ignore_errors=True); (out / "lib").mkdir(parents=True); (out / "fonts").mkdir()
(out / "index.html").write_text(page)
for f in ("app.css", "drawing.js"): shutil.copy(HERE / f, out / f)
for f in ("app.js", "codegen.js", "keying.js", "help.js"):   # the AgentJS version they name is the one taali ships with
    (out / f).write_text((HERE / f).read_text().replace("__AGENTJS__", AGENTJS))
shutil.copy(CLONE, out / "lib" / "agentjs.es.js"); shutil.copy(HERE / "vendor" / "tf-shim.js", out / "lib"); shutil.copy(HERE / "vendor" / "tf.min.js", out / "lib")
for f in ("favicon.svg", "icon-32.png", "icon-180.png", "og.png"): shutil.copy(TALI / "brand" / f, out / f)
shutil.copy(TALI / "brand" / "schibsted-grotesk.woff2", out / "fonts"); shutil.copy(TALI / "brand" / "spline-sans-mono.woff2", out / "fonts")
print(f"built taali {VERSION}: {len(exemplars)} exemplars, {sum(len(t['elements']) for t in syntax['element_types'])} blocks, each with a drawing; edges: " + "; ".join(report))
