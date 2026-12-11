#!/usr/bin/env python3
"""Build the founder's sprint page for one exercise.

Usage: python3 build.py <path to the founder's mes folder> [exercise]

exercise: icp (default), from-to, problem, why-now, value-proposition, category-definition, competitor-table, competitive-matrix, market-sizing, usp
Reads  ICP:    <mes>/page/steps/*.json
       others: <mes>/page/<exercise>/steps/*.json
       and <mes>/page/meta.json (written by the skills, see schema.md)
Writes <mes>/<exercise>.html
Look:  <mes>/page/theme.txt if it exists (one line: a theme name), else config.json next to this script.
With no step files yet, the ICP page is the get-started page; other exercises show their START page (page/intros/<exercise>.json).
"""
import json, sys, os, glob, re

here = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) < 2:
    sys.exit("usage: python3 build.py <path to the founder's mes folder> [icp|from-to|problem|why-now|value-proposition|category-definition|competitor-table|competitive-matrix|market-sizing|usp]")
mes = os.path.abspath(sys.argv[1])
ex = sys.argv[2] if len(sys.argv) > 2 else "icp"
page = os.path.join(mes, "page")

EX = {
    "icp": {"label": "ICP", "steps": os.path.join(page, "steps"),
            "names": ["Onboarding", "Target", "WHO", "WHAT", "WHY", "HOW", "WHERE", "Full ICP"]},
    "from-to": {"label": "FROM–TO", "steps": os.path.join(page, "from-to", "steps"),
                "names": ["FROM", "TO", "Focus", "Final", "Check"]},
    "value-proposition": {"label": "Value proposition", "steps": os.path.join(page, "value-proposition", "steps"),
                          "names": ["Your draft", "VALUE", "MECHANISM", "Statement", "Check"]},
    "why-now": {"label": "Why now", "steps": os.path.join(page, "why-now", "steps"),
                "names": ["Drivers", "Check"]},
    "category-definition": {"label": "Category", "steps": os.path.join(page, "category-definition", "steps"),
                            "names": ["Category", "Check"]},
    "competitive-matrix": {"label": "Competitive matrix", "steps": os.path.join(page, "competitive-matrix", "steps"),
                           "names": ["Axes", "Matrix", "Check"]},
    "market-sizing": {"label": "Market size", "steps": os.path.join(page, "market-sizing", "steps"),
                      "names": ["Your numbers", "Market", "Top-down", "Bottom-up", "Compare", "Your SOM", "Check"]},
    "competitor-table": {"label": "Competitor table", "steps": os.path.join(page, "competitor-table", "steps"),
                         "names": ["Competitors", "Rows", "Table", "Slide", "Check"]},
    "usp": {"label": "USP", "steps": os.path.join(page, "usp", "steps"),
            "names": ["Statement", "Check"]},
    "problem": {"label": "Problem", "steps": os.path.join(page, "problem", "steps"),
                "names": ["Your draft", "WHAT", "WHY", "Statement", "Check"]},
}
if ex not in EX:
    sys.exit("exercise must be one of: " + ", ".join(EX))
E = EX[ex]

theme = json.load(open(os.path.join(here, "config.json"))).get("theme", "default")
tfile = os.path.join(page, "theme.txt")
if os.path.exists(tfile):
    theme = open(tfile).read().strip() or theme
tpath = os.path.join(here, "themes", theme + ".json")
if not os.path.exists(tpath):
    tpath = os.path.join(here, "themes", "default.json")
t = json.load(open(tpath))

files = sorted(glob.glob(os.path.join(E["steps"], "*.json")),
               key=lambda f: int(re.match(r"(\d+)", os.path.basename(f)).group(1)))
names = list(E["names"])
# the problem page shows "Your draft" only when the founder brought one (step file 0-draft.json)
if ex in ("problem", "value-proposition") and not any(os.path.basename(f).startswith("0-") for f in files):
    names = names[1:]
if any(os.path.basename(f).endswith("-export.json") for f in files):
    names = names + ["Export"]
ipath = os.path.join(here, "intros", ex + ".json")
intro = json.load(open(ipath)) if os.path.exists(ipath) else None
if intro:
    names = ["START"] + names
if files or intro:
    steps = [intro] if intro else []
    for f in files:
        try:
            steps.append(json.load(open(f)))
        except Exception as e:
            sys.exit("not valid JSON: %s (%s)" % (f, e))
    need = {"intro": ["title", "inputs", "steps", "outputs"], "start": ["title", "fields", "sharpen"], "target": ["question", "gap", "traction", "strategy", "take", "pick", "groups", "sharpen"],
            "dimension": ["eyebrow", "title", "boxes", "sharpen"], "full": ["title", "lines", "sharpen"],
            "fromto": ["eyebrow", "title", "rows", "sharpen"], "statement": ["eyebrow", "title", "sharpen"],
            "crosscheck": ["eyebrow", "title", "sharpen"], "drivers": ["eyebrow", "title", "drivers", "sharpen"], "grid": ["eyebrow", "title", "rows", "sharpen"], "matrix": ["eyebrow", "title", "sharpen"], "axes": ["eyebrow", "title", "axes", "sharpen"], "export": ["title", "blocks"], "sizing": ["eyebrow", "title", "blocks", "sharpen"], "ctable": ["eyebrow", "title", "cols", "rows", "sharpen"]}
    for f, st in zip(files, steps[1:] if intro else steps):
        kind = st.get("type")
        if kind not in need:
            sys.exit('%s: "type" must be one of %s' % (os.path.basename(f), ", ".join(need)))
        missing = [k for k in need[kind] if k not in st]
        if missing:
            sys.exit("%s: missing %s (see schema.md)" % (os.path.basename(f), ", ".join(missing)))
    meta = {}
    mpath = os.path.join(page, "meta.json")
    if os.path.exists(mpath):
        meta = json.load(open(mpath))
    d = {"startup": meta.get("startup", "Your startup"), "stepNames": names,
         "target": meta.get("target", {"letter": "", "text": ""}), "steps": steps}
elif ex == "icp":
    d = json.load(open(os.path.join(here, "empty.json")))
    d["stepNames"] = names
else:
    sys.exit("no step files yet in %s" % E["steps"])

h = open(os.path.join(here, "template.html")).read()
tokens = "".join("--%s:%s;" % (k, v) for k, v in t["tokens"].items())
programme = t["programme"].split(" · ")[0] + " · " + E["label"]
pub = {"brand": t["brand"], "programme": programme}
for k, v in [("__TOKENS__", tokens), ("__FONTS__", t["fonts"]), ("__BULLET__", t.get("bullet", "dot")),
             ("__EXERCISE__", E["label"]), ("__STARTUP__", d["startup"]), ("__DATA__", json.dumps(d, ensure_ascii=False)),
             ("__THEME__", json.dumps(pub, ensure_ascii=False))]:
    h = h.replace(k, v)
out = os.path.join(mes, ex + ".html")
os.makedirs(mes, exist_ok=True)
open(out, "w").write(h)
print("page written: %s (%d step%s, look: %s)" % (out, len(d["steps"]), "" if len(d["steps"]) == 1 else "s", t.get("name", theme)))
