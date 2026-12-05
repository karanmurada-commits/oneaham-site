#!/usr/bin/env python3
"""One Aham social renderer.

Usage: python3 render.py spec.json OUTDIR
spec = {"type": "carousel"|"reel", "slug": "...", "caption": "...", "slides": [ ... ]}
Each slide: {"layout": "cover"|"text"|"image"|"list"|"cta",
             "img": "path or site-relative image (optional)",
             "kicker": "...", "title": "...", "body": "...", "items": [...], "source": "...",
             "dark": true|false, "secs": 2.6 (reels only)}
Carousel -> 1080x1350 PNGs. Reel -> 1080x1920 MP4 (stills with slow push-in and crossfades).
Brand: paper #F4EFE7, ink #15120F, ochre #B4692B, Bodoni Moda + Jost. No em dashes.
"""
import json, os, sys, subprocess, html, pathlib

HERE = pathlib.Path(__file__).resolve().parent
SITE = HERE.parent.parent  # repo root, images live here
FONTS = HERE / 'fonts'

def img_src(p):
    if not p: return ''
    for cand in [pathlib.Path(p), SITE / p.lstrip('/'), SITE / 'jimg' / p, SITE / (p + '.webp'), SITE / 'jimg' / (p + '.webp')]:
        if cand.exists(): return cand.resolve().as_uri()
    raise FileNotFoundError(p)

def css(w, h):
    f = FONTS.as_uri()
    return f"""
@font-face{{font-family:B;src:url({f}/bodoni-moda-latin-opsz-normal.woff2)}}
@font-face{{font-family:B;font-style:italic;src:url({f}/bodoni-moda-latin-opsz-italic.woff2)}}
@font-face{{font-family:J;font-weight:300;src:url({f}/jost-latin-300-normal.woff2)}}
@font-face{{font-family:J;font-weight:400;src:url({f}/jost-latin-400-normal.woff2)}}
@font-face{{font-family:J;font-weight:500;src:url({f}/jost-latin-500-normal.woff2)}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{w}px;height:{h}px;overflow:hidden}}
.s{{position:relative;width:{w}px;height:{h}px;background:#F4EFE7;color:#15120F;font-family:J;font-weight:300}}
.s.dark{{background:#15120F;color:#F4EFE7}}
.bg{{position:absolute;inset:0;background-size:cover;background-position:center}}
.shade{{position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,18,15,.55) 0%,rgba(21,18,15,.15) 38%,rgba(21,18,15,.5) 55%,rgba(21,18,15,.92) 100%)}}
.in{{position:absolute;inset:{int(w*0.083)}px;display:flex;flex-direction:column}}
.brand{{font-family:B;letter-spacing:.42em;font-size:{int(w*0.022)}px;text-transform:uppercase}}
.kick{{font-family:J;font-weight:500;letter-spacing:.28em;font-size:{int(w*0.019)}px;text-transform:uppercase;color:#B4692B}}
.on .kick{{color:#E2B27E}}
.t{{font-family:B;font-weight:400;line-height:1.04;letter-spacing:-.01em}}
.t em{{font-style:italic}}
.b{{font-size:{int(w*0.034)}px;line-height:1.5;max-width:92%}}
.src{{font-size:{int(w*0.017)}px;letter-spacing:.06em;opacity:.6}}
.rule{{height:1px;background:currentColor;opacity:.35;margin:{int(w*0.03)}px 0}}
.li{{font-family:B;font-size:{int(w*0.05)}px;line-height:1.25;padding:{int(w*0.012)}px 0;border-bottom:1px solid rgba(21,18,15,.15)}}
.dark .li,.on .li{{border-color:rgba(244,239,231,.22)}}
.n{{font-family:J;font-size:{int(w*0.017)}px;letter-spacing:.2em;opacity:.55}}
.on{{color:#F4EFE7}}.on .t,.on .kick,.on .b{{text-shadow:0 2px 24px rgba(0,0,0,.45)}}
"""

def slide_html(sl, w, h, idx, total, reel=False):
    e = lambda s: html.escape(s or '').replace('*', '')
    def rich(s):  # *word* -> italic
        s = html.escape(s or '')
        parts = s.split('*')
        return ''.join(f'<em>{p}</em>' if i % 2 else p for i, p in enumerate(parts))
    L = sl.get('layout', 'text'); img = sl.get('img'); dark = sl.get('dark') or L in ('cover', 'image', 'cta') and bool(img)
    on = bool(img)
    rs = 1.22 if reel else 1
    tsize = rs * {'cover': 0.085, 'image': 0.072, 'text': 0.07, 'list': 0.064, 'cta': 0.075}.get(L, 0.07) * w * sl.get('scale', 1)
    bg = f'<div class="bg" style="background-image:url({img_src(img)})"></div><div class="shade"></div>' if img else ''
    top = f'<div style="display:flex;justify-content:space-between;align-items:center"><span class="brand">One Aham</span>' + ('' if reel else f'<span class="n">{idx+1:02d} / {total:02d}</span>') + '</div>'
    kick = f'<p class="kick" style="margin-bottom:{int(w*0.03)}px">{e(sl.get("kicker"))}</p>' if sl.get('kicker') else ''
    title = f'<h1 class="t" style="font-size:{tsize:.0f}px">{rich(sl.get("title"))}</h1>' if sl.get('title') else ''
    body = f'<div class="rule"></div><p class="b">{rich(sl.get("body"))}</p>' if sl.get('body') else ''
    items = ''.join(f'<div class="li">{rich(i)}</div>' for i in sl.get('items', []))
    src = f'<p class="src" style="margin-top:{int(w*0.03)}px">{e(sl.get("source"))}</p>' if sl.get('source') else ''
    swipe = '<p class="n" style="margin-top:28px">SWIPE</p>' if (L == 'cover' and not reel) else ''
    justify = 'flex-end' if (img or L in ('cover', 'cta')) else 'center'
    pad_bottom = int(h * 0.12) if reel else 0
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{css(w,h)}</style></head><body>
<div class="s {'dark' if dark else ''} {'on' if on else ''}">{bg}<div class="in" style="{'padding-bottom:%dpx' % pad_bottom}">{top}
<div style="flex:1;display:flex;flex-direction:column;justify-content:{justify}">{kick}{title}{items}{body}{src}{swipe}</div></div></div></body></html>"""

def render(spec, out):
    from playwright.sync_api import sync_playwright
    out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True)
    reel = spec['type'] == 'reel'
    w, h = (1080, 1920) if reel else (1080, 1350)
    slides = spec['slides']; pngs = []
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': w, 'height': h})
        for i, sl in enumerate(slides):
            f = out / f"{spec['slug']}-{i+1:02d}.png"
            tmp = out / f'_s{i}.html'; tmp.write_text(slide_html(sl, w, h, i, len(slides), reel))
            pg.goto(tmp.resolve().as_uri()); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
            pg.screenshot(path=str(f)); pngs.append(f)
        b.close()
    for t in out.glob('_s*.html'): t.unlink()
    (out / f"{spec['slug']}-caption.txt").write_text(spec.get('caption', ''))
    if not reel:
        return pngs
    # Reel: each still gets a slow push-in, crossfaded together
    fps = 30; xf = 0.5; parts = []
    for i, (f, sl) in enumerate(zip(pngs, slides)):
        d = sl.get('secs', 2.6); n = int(d * fps)
        clip = out / f'_c{i}.mp4'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-i', str(f), '-vf',
            f"scale=2160:-1,zoompan=z='min(1+0.0009*on,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={w}x{h}:fps={fps},format=yuv420p",
            '-t', str(d), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', str(clip)], check=True)
        parts.append((clip, d))
    cur, curd = parts[0]
    for i, (clip, d) in enumerate(parts[1:], 1):
        nxt = out / f'_x{i}.mp4'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(cur), '-i', str(clip), '-filter_complex',
            f'[0:v][1:v]xfade=transition=fade:duration={xf}:offset={curd - xf},format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', str(nxt)], check=True)
        cur, curd = nxt, curd + d - xf
    final = out / f"{spec['slug']}.mp4"
    os.replace(cur, final)
    for f in out.glob('_*.mp4'): f.unlink()
    return [final]

if __name__ == '__main__':
    spec = json.load(open(sys.argv[1])); print(render(spec, sys.argv[2]))
