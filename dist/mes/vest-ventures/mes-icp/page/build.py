#!/usr/bin/env python3
"""Build the founder's sprint page.

Usage: python3 build.py <path to the founder's mes folder>

Reads  <mes>/page/steps/*.json and <mes>/page/meta.json (written by the skills, see schema.md)
Writes <mes>/icp.html
Look:  <mes>/page/theme.txt if it exists (one line: a theme name), else config.json next to this script.
With no step files yet, it builds the get-started page.
"""
import json, sys, os, glob, re

here = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) < 2:
    sys.exit("usage: python3 build.py <path to the founder's mes folder>")
mes = os.path.abspath(sys.argv[1])
page = os.path.join(mes, "page")

theme = json.load(open(os.path.join(here, "config.json"))).get("theme", "default")
tfile = os.path.join(page, "theme.txt")
if os.path.exists(tfile):
    theme = open(tfile).read().strip() or theme
tpath = os.path.join(here, "themes", theme + ".json")
if not os.path.exists(tpath):
    tpath = os.path.join(here, "themes", "default.json")
t = json.load(open(tpath))

names = ["Onboarding", "Target", "WHO", "WHAT", "WHY", "HOW", "WHERE", "Full ICP"]
files = sorted(glob.glob(os.path.join(page, "steps", "*.json")),
               key=lambda f: int(re.match(r"(\d+)", os.path.basename(f)).group(1)))
if files:
    steps = []
    for f in files:
        try:
            steps.append(json.load(open(f)))
        except Exception as e:
            sys.exit("not valid JSON: %s (%s)" % (f, e))
    need = {"start": ["title", "fields", "sharpen"], "target": ["question", "gap", "traction", "strategy", "take", "pick", "groups", "sharpen"],
            "dimension": ["eyebrow", "title", "boxes", "sharpen"], "full": ["title", "lines", "sharpen"]}
    for f, st in zip(files, steps):
        kind = st.get("type")
        if kind not in need:
            sys.exit('%s: "type" must be one of start, target, dimension, full' % os.path.basename(f))
        missing = [k for k in need[kind] if k not in st]
        if missing:
            sys.exit("%s: missing %s (see schema.md)" % (os.path.basename(f), ", ".join(missing)))
    meta = {}
    mpath = os.path.join(page, "meta.json")
    if os.path.exists(mpath):
        meta = json.load(open(mpath))
    d = {"startup": meta.get("startup", "Your startup"), "stepNames": names,
         "target": meta.get("target", {"letter": "", "text": ""}), "steps": steps}
else:
    d = json.load(open(os.path.join(here, "empty.json")))
    d["stepNames"] = names

h = open(os.path.join(here, "template.html")).read()
tokens = "".join("--%s:%s;" % (k, v) for k, v in t["tokens"].items())
pub = {"brand": t["brand"], "programme": t["programme"]}
for k, v in [("__TOKENS__", tokens), ("__FONTS__", t["fonts"]), ("__BULLET__", t.get("bullet", "dot")),
             ("__STARTUP__", d["startup"]), ("__DATA__", json.dumps(d, ensure_ascii=False)),
             ("__THEME__", json.dumps(pub, ensure_ascii=False))]:
    h = h.replace(k, v)
out = os.path.join(mes, "icp.html")
os.makedirs(mes, exist_ok=True)
open(out, "w").write(h)
print("page written: %s (%d step%s, look: %s)" % (out, len(d["steps"]), "" if len(d["steps"]) == 1 else "s", t.get("name", theme)))
