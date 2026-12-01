"""Topics for an IGCSE bank: one per specification section that holds statements.
Cambridge sections with three-level children (Physics 1.5.1, 2.1.2 ...) are merged into their two-level parent unless the parent
would carry more than --split parts, in which case the children become the topics.
python3 scripts/make_topics_igcse.py --bank "<Question Bank>" --out boards/<board>/<subject>/topics.json [--split 260]"""
import argparse, json, pathlib, re
from collections import defaultdict
ap = argparse.ArgumentParser(); ap.add_argument("--bank", required=True); ap.add_argument("--out", required=True); ap.add_argument("--split", type=int, default=260)
a = ap.parse_args()
t = (pathlib.Path(a.bank) / "data" / "index.js").read_text(encoding="utf-8")
QB = json.loads(t[len("window.QB="):].rstrip(";\n"))
spec = QB["spec"]; title = {s["code"]: s["title"] for s in spec}
sec_of = {st["id"]: s["code"] for s in spec for st in s["st"]}
parts = defaultdict(int)
for q in QB["q"]:
    A = [i for i, r in q["st"] if r == "A"] or [i for i, r in q["st"]]
    for c in {sec_of[i] for i in A if i in sec_of}: parts[c] += 1
leaves = [s for s in spec if s["st"]]
def parent(c): return ".".join(c.split(".")[:-1])
by_parent = defaultdict(list)
for s in leaves:
    if s["code"].count(".") == 2: by_parent[parent(s["code"])].append(s)
def slugify(x): return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", x.lower().replace("&", "and").replace("'", ""))).strip("-")
out, seen = [], set()
def add(code, name, group, ids):
    slug = slugify(name)
    if slug in seen: slug = slugify(name + " " + group.split(" ", 1)[1]) if " " in group else slug + "-2"
    if slug in seen: slug += "-" + code.replace(".", "-")
    seen.add(slug); out.append({"slug": slug, "name": name, "group": group, "code": code, "statements": ids})
done = set()
for s in leaves:
    code = s["code"]; top = code.split(".")[0]; group = title.get(top, top)
    if code.count(".") == 2:
        p = parent(code)
        if p in done: continue
        kids = by_parent[p]
        if sum(parts[k["code"]] for k in kids) > a.split:
            for k in kids: add(k["code"], k["title"], group, [st["id"] for st in k["st"]])
        else: add(p, title[p], group, [st["id"] for k in kids for st in k["st"]])
        done.add(p)
    else: add(code, s["title"], group, [st["id"] for st in s["st"]])
# "Units" sections (Edexcel Physics) hold one statement: fold it into the next topic of the same section
merged = []
carry = None
for o in out:
    if o["name"] == "Units": carry = o; continue
    if carry and carry["code"].split(".")[0] == o["code"].split(".")[0]: o["statements"] = carry["statements"] + o["statements"]; o["code"] = carry["code"] + ", " + o["code"]; carry = None
    if o["name"] == "Introduction": o["name"] = "Introduction to organic chemistry"; o["slug"] = "introduction-to-organic-chemistry"
    merged.append(o)
out = merged
pathlib.Path(a.out).parent.mkdir(parents=True, exist_ok=True)
json.dump(out, open(a.out, "w"), indent=1, ensure_ascii=False)
print(len(out), "topics")
