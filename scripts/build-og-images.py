#!/usr/bin/env python3
"""Render one 1200x630 link preview image per public page into og/<slug>.png.

Needs Python 3 with Pillow and network access to the official Fontshare CSS (fonts are
downloaded to a temp folder only to draw the pixels; no font files are committed).
Run: python3 scripts/build-og-images.py
"""
import re, sys, tempfile, urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
CANVAS, INK, MUTED, RULE, AMBER, TEAL = "#f5f8fa", "#1b3644", "#4c6270", "#a8bcc4", "#fa9442", "#005568"

PAGES = [
    ("home", "CGC Labs", "Data pipelines. Yours to run."),
    ("about", "CGC Labs / About", "About Christian Callahan."),
    ("contact", "CGC Labs / Contact", "Tell me about the work."),
    ("data-engineering", "CGC Labs / Data engineering", "Move the data. Check each load."),
    ("analytics", "CGC Labs / Analytics", "See the number. Check the source."),
    ("website", "CGC Labs / Websites", "A storefront you own."),
    ("hire-a-data-engineer", "CGC Labs / Data engineering", "Hire a data engineer. Keep what I build."),
    ("healthcare-data-engineering", "CGC Labs / Healthcare", "Healthcare data engineering. Checked before it ships."),
    ("rural-hospital-analytics", "CGC Labs / Rural hospitals", "Rural hospital analytics. Metrics you can trace."),
    ("blog", "CGC Labs / Insights", "Insights on data engineering, KPIs, and analytics."),
    ("blog-what-is-a-kpi-in-healthcare", "CGC Labs / Insights", "Everyone Says KPI. Few Can Define One."),
    ("blog-how-to-cut-a-hospital-measure-list", "CGC Labs / Insights", "How to Cut a Hospital Measure List Without Losing What Matters"),
    ("blog-how-to-hire-a-data-engineer", "CGC Labs / Insights", "How to Hire a Data Engineer (or a Consultant)"),
    ("blog-dont-build-the-hospital-dashboard-first", "CGC Labs / Insights", "Don't Build the Hospital Dashboard First"),
    ("privacy", "CGC Labs / Legal", "Privacy."),
    ("cookies", "CGC Labs / Legal", "Cookies."),
]


def fetch_fonts(tmp: Path):
    fonts = {}
    for q in ("cabinet-grotesk@800", "general-sans@400,500,600"):
        css = urllib.request.urlopen(f"https://api.fontshare.com/v2/css?f[]={q}&display=swap").read().decode()
        for block in re.findall(r"@font-face\s*{(.*?)}", css, re.S):
            fam = re.search(r"font-family:\s*'?([^;']+)", block).group(1).strip()
            weight = re.search(r"font-weight:\s*(\d+)", block).group(1)
            if fam not in ("Cabinet Grotesk", "General Sans"):
                continue
            url = "https:" + re.search(r"url\('(//[^']*\.ttf)'\)", block).group(1)
            path = tmp / f"{fam.replace(' ', '')}-{weight}.ttf"
            path.write_bytes(urllib.request.urlopen(url).read())
            fonts[(fam, int(weight))] = path
    return fonts


def tracked_width(font, text, track):
    w = 0.0
    for i, ch in enumerate(text):
        adv = font.getlength(ch)
        if i + 1 < len(text):
            adv = font.getlength(text[i:i + 2]) - font.getlength(text[i + 1])
        w += adv + track
    return w - track


def draw_tracked(draw, xy, text, font, fill, track):
    x, y = xy
    for i, ch in enumerate(text):
        draw.text((x, y), ch, font=font, fill=fill)
        adv = font.getlength(ch)
        if i + 1 < len(text):
            adv = font.getlength(text[i:i + 2]) - font.getlength(text[i + 1])
        x += adv + track


def wrap(font, text, track, max_w):
    lines, cur = [], ""
    for word in text.split(" "):
        trial = (cur + " " + word).strip()
        if tracked_width(font, trial, track) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    return lines


def render(fonts, logo, slug, eyebrow, title):
    img = Image.new("RGB", (W, H), CANVAS)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, 13, H], fill=AMBER)
    lw = 156
    lh = round(logo.height * lw / logo.width)
    img.paste(logo.resize((lw, lh), Image.LANCZOS), (72, 56), logo.resize((lw, lh), Image.LANCZOS))
    url_font = ImageFont.truetype(str(fonts[("General Sans", 600)]), 26)
    uw = tracked_width(url_font, "cgclabs.org", 0.26)
    draw_tracked(d, (W - 72 - uw, 56 + lh / 2 - 17), "cgclabs.org", url_font, MUTED, 0.26)
    ey_font = ImageFont.truetype(str(fonts[("General Sans", 600)]), 24)
    draw_tracked(d, (72, 176), eyebrow.upper(), ey_font, TEAL, 24 * 0.14)
    size = 72 if len(title) > 44 else 88
    tfont = ImageFont.truetype(str(fonts[("Cabinet Grotesk", 800)]), size)
    track = -0.035 * size
    lines = wrap(tfont, title, track, 1010)
    y = 224
    for line in lines:
        draw_tracked(d, (72, y), line, tfont, INK, track)
        y += round(size * 1.04)
    d.rectangle([72, y + 20, 72 + 131, y + 27], fill=AMBER)
    d.line([72, H - 52 - 46, W - 72, H - 52 - 46], fill=RULE, width=2)
    foot = ImageFont.truetype(str(fonts[("General Sans", 500)]), 25)
    draw_tracked(d, (72, H - 52 - 30), "Independent data engineering and analytics. McCook, Nebraska.", foot, MUTED, 0)
    out = ROOT / "og" / f"{slug}.png"
    img.quantize(colors=48, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(out, optimize=True)
    return out, len(lines)


def main():
    (ROOT / "og").mkdir(exist_ok=True)
    logo = Image.open(ROOT / "assets/logo.png").convert("RGBA")
    with tempfile.TemporaryDirectory() as t:
        fonts = fetch_fonts(Path(t))
        only = set(sys.argv[1:])
        for slug, eyebrow, title in PAGES:
            if only and slug not in only:
                continue
            out, n = render(fonts, logo, slug, eyebrow, title)
            print(f"wrote {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB, {n} title lines)")


if __name__ == "__main__":
    sys.exit(main())
