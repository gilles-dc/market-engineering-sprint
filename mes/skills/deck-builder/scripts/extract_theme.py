#!/usr/bin/env python3
"""Collect a startup's design language: colours, fonts and logo candidates.

    python3 extract_theme.py --url https://example.com [--logo-dir DIR]
    python3 extract_theme.py --pptx deck.pptx [--logo-dir DIR]

Prints JSON with candidates. It does not decide the theme: read the output,
look at the site or the deck, and write theme.json yourself (see deck-spec.md).
Standard library only.
"""
import argparse, collections, colorsys, json, os, re, sys, urllib.parse, urllib.request, zipfile

UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}
HEX = re.compile(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b")
RGB = re.compile(r"rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})")
GENERIC = {"sans-serif", "serif", "monospace", "system-ui", "inherit", "initial", "cursive", "-apple-system",
           "blinkmacsystemfont", "segoe ui", "roboto", "helvetica neue", "arial", "helvetica", "ui-sans-serif",
           "ui-serif", "ui-monospace", "apple color emoji", "segoe ui emoji", "segoe ui symbol", "noto color emoji",
           "var", "unset", "emoji", "math", "fangsong", "sfmono-regular", "menlo", "monaco", "consolas",
           "liberation mono", "courier new", "noto sans", "liberation sans", "times new roman", "georgia"}


def fetch(url, binary=False, limit=3_000_000):
    url = urllib.parse.quote(url, safe=":/?&=#%+@,;~")
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as r:
        data = r.read(limit)
        final = r.geturl()
    return (data if binary else data.decode("utf-8", "replace")), final


def norm_hex(h):
    h = h.lower().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return "#" + h


def classify(hexv):
    r, g, b = (int(hexv[i:i + 2], 16) / 255 for i in (1, 3, 5))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    if s < 0.12 or l > 0.95 or l < 0.06:
        return "neutral"
    return "brand"


def count_colors(css):
    c = collections.Counter()
    for m in HEX.finditer(css):
        c[norm_hex(m.group(0))] += 1
    for m in RGB.finditer(css):
        r, g, b = (min(255, int(x)) for x in m.groups())
        c["#%02x%02x%02x" % (r, g, b)] += 1
    return c


def fonts_in(css):
    c = collections.Counter()
    for m in re.finditer(r"font-family\s*:\s*([^;}{]+)", css, re.I):
        first = m.group(1).replace("&#x27;", "").replace("&quot;", "").split(",")[0].strip().strip("'\"").strip()
        if first and not first.startswith("&") and first.lower() not in GENERIC and not first.startswith("var("):
            c[first] += 1
    faces = set()
    for m in re.finditer(r"@font-face\s*{[^}]*font-family\s*:\s*['\"]?([^;'\"}]+)", css, re.I):
        faces.add(m.group(1).strip())
    return c, sorted(faces)


def css_vars(css):
    out = {}
    for m in re.finditer(r"(--[\w-]+)\s*:\s*([^;}{\"<>]+)", css):
        name, val = m.group(1), m.group(2).strip()
        if name.startswith("--tw-") or re.match(r"--color-[a-z]+-\d{2,3}$", name):
            continue  # framework defaults (Tailwind's palette), not the brand
        if re.search(r"color|primary|secondary|accent|brand|bg|background|foreground|text|font", name, re.I):
            if (HEX.search(val) or RGB.search(val) or "font" in name.lower()) and name not in out:
                out[name] = val[:80]
    return out


def button_colors(css):
    c = collections.Counter()
    for m in re.finditer(r"([^{}]*(?:btn|button|cta)[^{}]*)\{([^}]*)\}", css, re.I):
        for d in re.finditer(r"background(?:-color)?\s*:\s*([^;]+)", m.group(2), re.I):
            for h in count_colors(d.group(1)):
                c[h] += 1
    return c


def from_url(url, logo_dir):
    html, final = fetch(url)
    base = final
    css_parts = [html]  # inline styles and style attributes
    sheets = re.findall(r"<link[^>]+rel=[\"']?stylesheet[^>]*>", html, re.I)
    hrefs = []
    for tag in sheets:
        m = re.search(r"href=[\"']([^\"']+)", tag)
        if m:
            hrefs.append(urllib.parse.urljoin(base, m.group(1).replace("&amp;", "&")))
    google = []
    for h in hrefs:
        if "fonts.googleapis.com" in h:
            google += [urllib.parse.unquote(f).split(":")[0].replace("+", " ")
                       for f in re.findall(r"family=([^&]+)", h)]
    for h in [h for h in hrefs if "fonts.googleapis.com" not in h][:10]:
        try:
            css_parts.append(fetch(h)[0])
        except Exception as e:
            print(f"skip stylesheet {h}: {e}", file=sys.stderr)
    css = "\n".join(css_parts)
    colors = count_colors(css)
    fonts, faces = fonts_in(css)

    meta = lambda name: (re.search(r"<meta[^>]+(?:name|property)=[\"']%s[\"'][^>]*content=[\"']([^\"']+)" % name, html, re.I)
                         or re.search(r"<meta[^>]+content=[\"']([^\"']+)[\"'][^>]*(?:name|property)=[\"']%s[\"']" % name, html, re.I))
    tc = meta("theme-color")
    og = meta("og:image")

    logos = []
    for m in re.finditer(r"<img[^>]+>", html, re.I):
        tag = m.group(0)
        if re.search(r"logo", tag, re.I):
            s = re.search(r"\bsrc=[\"']([^\"']+)", tag)
            if s and not s.group(1).startswith("data:"):
                logos.append(urllib.parse.urljoin(base, s.group(1)))
    for m in re.finditer(r"<link[^>]+rel=[\"'](?:apple-touch-icon|icon|shortcut icon)[\"'][^>]*>", html, re.I):
        s = re.search(r"href=[\"']([^\"']+)", m.group(0))
        if s:
            logos.append(urllib.parse.urljoin(base, s.group(1)))
    # logo files referenced anywhere in the page (header images, scripts, preload links)
    for m in re.finditer(r"[\"'(]([^\"'()\s<>]*(?:logo|brand)[^\"'()\s<>]*\.(?:svg|png|webp|jpe?g))", html, re.I):
        logos.append(urllib.parse.urljoin(base, m.group(1).replace("\\", "")))
    logos = list(dict.fromkeys(logos))

    saved = []
    if logo_dir:
        os.makedirs(logo_dir, exist_ok=True)
        for i, u in enumerate(logos[:8]):
            try:
                data, _ = fetch(u, binary=True)
                base_name = re.sub(r"[^\w.-]+", "-", os.path.basename(urllib.parse.urlparse(u).path)) or "logo.img"
                p = os.path.join(logo_dir, f"{i + 1}-{base_name}")
                open(p, "wb").write(data)
                saved.append(p)
            except Exception as e:
                print(f"skip logo {u}: {e}", file=sys.stderr)

    brand = [(h, n) for h, n in colors.most_common(60) if classify(h) == "brand"][:12]
    neutral = [(h, n) for h, n in colors.most_common(60) if classify(h) == "neutral"][:8]
    return {
        "source": final,
        "theme_color": tc.group(1) if tc else None,
        "css_variables": css_vars(css),
        "button_backgrounds": [h for h, _ in button_colors(css).most_common(5)],
        "brand_colors": [{"hex": h, "count": n} for h, n in brand],
        "neutrals": [{"hex": h, "count": n} for h, n in neutral],
        "fonts_used": [{"family": f, "count": n} for f, n in fonts.most_common(8)],
        "font_faces_declared": faces[:12],
        "google_fonts": list(dict.fromkeys(google)),
        "og_image": urllib.parse.urljoin(base, og.group(1)) if og else None,
        "logo_candidates": logos[:12],
        "logo_files": saved,
    }


def from_pptx(path, logo_dir):
    z = zipfile.ZipFile(path)
    names = z.namelist()
    theme = next((n for n in sorted(names) if re.match(r"ppt/theme/theme\d+\.xml", n)), None)
    out = {"source": path, "scheme": {}, "fonts": {}}
    if theme:
        x = z.read(theme).decode("utf-8", "replace")
        for key in ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6"]:
            m = re.search(r"<a:%s>.*?(?:srgbClr val|sysClr[^>]*lastClr)=\"([0-9A-Fa-f]{6})\"" % key, x, re.S)
            if m:
                out["scheme"][key] = "#" + m.group(1).lower()
        for kind in ["major", "minor"]:
            m = re.search(r"<a:%sFont>\s*<a:latin typeface=\"([^\"]*)\"" % kind, x)
            if m:
                out["fonts"]["heading" if kind == "major" else "body"] = m.group(1)
    # colours and fonts actually used on the slides (often differ from the theme)
    slides = [n for n in names if re.match(r"ppt/slides/slide\d+\.xml", n)]
    colors, fonts = collections.Counter(), collections.Counter()
    for n in slides:
        x = z.read(n).decode("utf-8", "replace")
        for m in re.finditer(r"srgbClr val=\"([0-9A-Fa-f]{6})\"", x):
            colors["#" + m.group(1).lower()] += 1
        for m in re.finditer(r"<a:latin typeface=\"([^\"]+)\"", x):
            if not m.group(1).startswith("+"):
                fonts[m.group(1)] += 1
    out["slide_count"] = len(slides)
    out["colors_on_slides"] = [{"hex": h, "count": c, "kind": classify(h)} for h, c in colors.most_common(14)]
    out["fonts_on_slides"] = [{"family": f, "count": c} for f, c in fonts.most_common(6)]
    media = sorted((n for n in names if n.startswith("ppt/media/")), key=lambda n: z.getinfo(n).file_size)
    out["media"] = [{"name": n, "bytes": z.getinfo(n).file_size} for n in media[:15]]
    if logo_dir:
        os.makedirs(logo_dir, exist_ok=True)
        saved = []
        for n in media:
            if re.search(r"\.(png|svg|jpe?g|emf)$", n, re.I) and z.getinfo(n).file_size < 400_000:
                p = os.path.join(logo_dir, os.path.basename(n))
                open(p, "wb").write(z.read(n))
                saved.append(p)
        out["media_files"] = saved[:20]
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--url")
    ap.add_argument("--pptx")
    ap.add_argument("--logo-dir")
    a = ap.parse_args()
    if not (a.url or a.pptx):
        ap.error("give --url or --pptx")
    try:
        res = from_pptx(a.pptx, a.logo_dir) if a.pptx else from_url(a.url, a.logo_dir)
    except Exception as e:  # unreachable site, bad file: say so plainly
        print(json.dumps({"source": a.url or a.pptx, "error": f"{type(e).__name__}: {e}"}))
        sys.exit(1)
    print(json.dumps(res, indent=1, ensure_ascii=False))
