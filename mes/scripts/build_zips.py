"""Build one upload zip per mes skill, for Claude.ai, ChatGPT and other chat apps.

Each zip holds one folder: the skill, with the plugin's page system copied inside it
as `page/`, set to one look. The skill's name gets a `mes-` prefix, so it reads
clearly in a list of uploaded skills, and plugin commands (/mes:icp) become /mes-icp.

    python3 mes/scripts/build_zips.py [theme]      # default theme: vest-ventures

Writes dist/mes/<theme>/mes-<skill>.zip at the repository root, and the same skill
unzipped as dist/mes/<theme>/mes-<skill>/, so Codex's skill-installer can install it
straight from GitHub with the page system included.
"""
import json, os, re, shutil, sys, tempfile, zipfile

here = os.path.dirname(os.path.abspath(__file__))
mes = os.path.dirname(here)
root = os.path.dirname(mes)
theme = sys.argv[1] if len(sys.argv) > 1 else "vest-ventures"
if not os.path.exists(os.path.join(mes, "page", "themes", theme + ".json")):
    sys.exit("no such theme: " + theme)

out = os.path.join(root, "dist", "mes", theme)
os.makedirs(out, exist_ok=True)

for skill in sorted(os.listdir(os.path.join(mes, "skills"))):
    src = os.path.join(mes, "skills", skill)
    if not os.path.isfile(os.path.join(src, "SKILL.md")):
        continue
    name = "mes-" + skill
    with tempfile.TemporaryDirectory() as tmp:
        dst = os.path.join(tmp, name)
        shutil.copytree(src, dst)
        shutil.copytree(os.path.join(mes, "page"), os.path.join(dst, "page"),
                        ignore=shutil.ignore_patterns("__pycache__", "*.pyc", ".DS_Store"))
        json.dump({"theme": theme}, open(os.path.join(dst, "page", "config.json"), "w"), indent=1)
        p = os.path.join(dst, "SKILL.md")
        s = open(p, encoding="utf-8").read()
        s = re.sub(r"^name: .*$", "name: " + name, s, count=1, flags=re.M)
        s = s.replace("/mes:", "/mes-")  # uploaded skills are called /mes-onboarding, /mes-icp
        open(p, "w", encoding="utf-8").write(s)
        folder = os.path.join(out, name)
        shutil.rmtree(folder, ignore_errors=True)
        shutil.copytree(dst, folder, ignore=shutil.ignore_patterns(".DS_Store"))
        z = os.path.join(out, name + ".zip")
        with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
            for d, _, files in os.walk(dst):
                for f in sorted(files):
                    if f == ".DS_Store":
                        continue
                    full = os.path.join(d, f)
                    zf.write(full, os.path.relpath(full, tmp))
        print("%s  %d KB" % (os.path.relpath(z, root), os.path.getsize(z) // 1024))
