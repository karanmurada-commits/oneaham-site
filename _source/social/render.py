#!/usr/bin/env python3
"""One Aham social renderer, editorial edition.

Usage: python3 render.py spec.json OUTDIR

spec = {"type": "carousel"|"reel", "slug": "...", "issue": "001", "series": "The New Luxury",
        "caption": "...", "slides": [ ... ]}

Slide layouts (all fields optional unless noted):
  cover     img, kicker, title                      full-bleed opener, "Swipe" cue
  image     img, kicker, title, body, source        photo with editorial text
  text      kicker, title, body, source, dark       paper or ink page
  stat      figure (req), title, body, source, img, dark   one giant number
  strike    kicker, items (struck through), title (the turn), dark, img
  quote     quote (req), by, img, dark              oversized pull quote
  manifesto items (short lines), title (last line, italic gold), img
  list      kicker, items, dark, img                roman-numeral list
  cta       img                                     the invitation card
Use *word* for italic. "secs" sets reel timing per slide.

Carousel: 1080x1350 PNGs. Reel: 1080x1920 MP4, photo push-in with text fading in on top.
Brand: paper #F4EFE7, ink #15120F, ochre #B4692B, gold #D6B07A. Bodoni Moda + Jost + Tiro Devanagari.
House rules: no em dashes, no emojis, no arrows, no exclamation marks.
"""
import json, os, sys, subprocess, html, pathlib

HERE = pathlib.Path(__file__).resolve().parent
SITE = HERE.parent.parent
FONTS = HERE / 'fonts'
FOOT = pathlib.Path('/home/claude/footage')
GOLD, OCHRE, INK, PAPER = '#D6B07A', '#B4692B', '#15120F', '#F4EFE7'

def img_src(p):
    if not p: return ''
    for c in [pathlib.Path(p), HERE / 'img' / (p + '.webp'), SITE / p.lstrip('/'), SITE / 'jimg' / p, SITE / 'img' / p,
              SITE / (p + '.webp'), SITE / 'jimg' / (p + '.webp'), SITE / 'img' / (p + '.webp')]:
        if c.exists(): return c.resolve().as_uri()
    raise FileNotFoundError(p)

GRAIN = ("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>"
         "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/>"
         "<feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 0'/></filter>"
         "<rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")

def css(w, h, reel, layer):
    f = FONTS.as_uri(); u = w / 1080
    px = lambda n: f'{n*u:.1f}px'
    inset = 40 if not reel else 44
    transparent = layer == 'fg'
    return f"""
@font-face{{font-family:B;font-weight:400 900;src:url({f}/bodoni-moda-latin-opsz-normal.woff2)}}
@font-face{{font-family:B;font-style:italic;font-weight:400 900;src:url({f}/bodoni-moda-latin-opsz-italic.woff2)}}
@font-face{{font-family:J;font-weight:300;src:url({f}/jost-latin-300-normal.woff2)}}
@font-face{{font-family:J;font-weight:400;src:url({f}/jost-latin-400-normal.woff2)}}
@font-face{{font-family:J;font-weight:500;src:url({f}/jost-latin-500-normal.woff2)}}
@font-face{{font-family:D;src:url({f}/tiro-deva.woff2)}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{w}px;height:{h}px;overflow:hidden;background:{'transparent' if transparent else PAPER}}}
.s{{position:relative;width:{w}px;height:{h}px;color:{INK};font-family:J;font-weight:300;
   background:{'transparent' if transparent else PAPER};-webkit-font-smoothing:antialiased}}
.s.dark{{{'' if transparent else 'background:' + INK + ';'}color:{PAPER}}}
.s.ondark{{color:{PAPER}}}
.bg{{position:absolute;inset:0;background-size:cover;background-position:center}}
.shade{{position:absolute;inset:0;background:
   radial-gradient(120% 85% at 50% 40%,rgba(21,18,15,0) 40%,rgba(21,18,15,.55) 100%),
   linear-gradient(180deg,rgba(21,18,15,.62) 0%,rgba(21,18,15,.12) 26%,rgba(21,18,15,.18) 46%,rgba(21,18,15,.78) 70%,rgba(21,18,15,.96) 100%)}}
.shade.full{{background:rgba(21,18,15,.72)}}
.grain{{position:absolute;inset:0;background-image:url("{GRAIN}");opacity:.075;mix-blend-mode:overlay;pointer-events:none}}
.frame{{position:absolute;inset:{px(inset)};border:1px solid rgba(214,176,122,.55)}}
.paper .frame{{border-color:rgba(21,18,15,.22)}}
.in{{position:absolute;inset:{px(inset)};padding:{px(46)} {px(52)};display:flex;flex-direction:column}}
.bar{{display:flex;justify-content:space-between;align-items:center;font-family:J;font-weight:500;
   font-size:{px(17)};letter-spacing:.34em;text-transform:uppercase}}
.bar .brand{{font-family:B;font-weight:500;font-size:{px(21)};letter-spacing:.46em}}
.bar .dim{{opacity:.62}}
.foot{{margin-top:{px(34)}}}
.kick{{display:flex;align-items:center;gap:{px(20)};font-family:J;font-weight:500;letter-spacing:.32em;
   font-size:{px(19)};text-transform:uppercase;color:{OCHRE};margin-bottom:{px(30)}}}
.kick:before{{content:"";width:{px(64)};height:1px;background:currentColor}}
.ondark .kick,.dark .kick{{color:{GOLD}}}
.t{{font-family:B;font-weight:500;font-variation-settings:"opsz" 28;line-height:1.02;letter-spacing:-.018em}}
.t em,.q em{{font-style:italic;font-weight:500}}
.ondark .t em,.dark .t em{{color:{GOLD}}}
.paper .t em{{color:{OCHRE}}}
.b{{font-family:J;font-weight:300;font-size:{px(33)};line-height:1.5;max-width:94%;margin-top:{px(30)}}}
.ondark .b{{color:rgba(244,239,231,.88)}}
.src{{font-family:J;font-weight:400;font-size:{px(16)};letter-spacing:.2em;text-transform:uppercase;opacity:.55;margin-top:{px(30)}}}
.rule{{height:1px;width:{px(120)};background:currentColor;opacity:.5;margin:{px(34)} 0 0}}
.ondark .t,.ondark .b,.ondark .kick{{text-shadow:0 2px 30px rgba(0,0,0,.5)}}
.fig{{font-family:B;font-style:italic;font-weight:600;font-variation-settings:"opsz" 11;line-height:.9;letter-spacing:-.03em;color:{OCHRE}}}
.ondark .fig,.dark .fig{{color:{GOLD}}}
.li{{display:flex;gap:{px(30)};align-items:baseline;font-family:B;font-weight:500;font-variation-settings:"opsz" 28;
   font-size:{px(46)};line-height:1.2;padding:{px(20)} 0;border-top:1px solid rgba(21,18,15,.16)}}
.li:last-child{{border-bottom:1px solid rgba(21,18,15,.16)}}
.ondark .li,.dark .li{{border-color:rgba(214,176,122,.3)}}
.num{{font-family:B;font-style:italic;font-size:{px(30)};color:{OCHRE};min-width:{px(54)}}}
.ondark .num,.dark .num{{color:{GOLD}}}
.st{{font-family:B;font-weight:500;font-variation-settings:"opsz" 28;font-size:{px(64)};line-height:1.14;opacity:.5;
   text-decoration:line-through;text-decoration-color:{OCHRE};text-decoration-thickness:{px(3)}}}
.ondark .st,.dark .st{{text-decoration-color:{GOLD}}}
.mf{{font-family:B;font-weight:500;font-variation-settings:"opsz" 28;font-size:{px(72)};line-height:1.12;letter-spacing:-.015em}}
.qmark{{font-family:B;font-style:italic;font-weight:600;font-variation-settings:"opsz" 11;font-size:{px(260)};line-height:.6;color:{OCHRE};height:{px(120)}}}
.ondark .qmark,.dark .qmark{{color:{GOLD}}}
.q{{font-family:B;font-style:italic;font-weight:500;font-variation-settings:"opsz" 28;line-height:1.12;letter-spacing:-.01em}}
.swipe{{display:flex;align-items:center;gap:{px(18)};font-family:J;font-weight:500;font-size:{px(16)};letter-spacing:.4em;opacity:.8}}
.swipe:after{{content:"";width:{px(90)};height:1px;background:currentColor}}
/* invitation card */
.cardwrap{{flex:1;display:flex;align-items:center;justify-content:center}}
.card{{background:{PAPER};color:{INK};width:{px(800)};padding:{px(70)} {px(64)};text-align:center;position:relative;
   box-shadow:0 {px(40)} {px(90)} rgba(0,0,0,.45)}}
.card:before{{content:"";position:absolute;inset:{px(16)};border:1px solid rgba(180,105,43,.7)}}
.card:after{{content:"";position:absolute;inset:{px(24)};border:1px solid rgba(180,105,43,.35)}}
.seal{{width:{px(150)};height:{px(150)};border-radius:50%;margin:0 auto {px(34)};background:{INK};display:flex;
   align-items:center;justify-content:center;flex-direction:column;box-shadow:inset 0 0 0 {px(6)} {INK},inset 0 0 0 {px(7.5)} rgba(214,176,122,.8)}}
.seal .d{{font-family:D;color:{GOLD};font-size:{px(58)};line-height:1;margin-top:{px(10)}}}
.card .brand{{font-family:B;font-weight:500;letter-spacing:.5em;font-size:{px(24)};text-transform:uppercase;padding-left:.5em}}
.card .ct{{font-family:B;font-weight:500;font-variation-settings:"opsz" 28;font-size:{px(58)};line-height:1.08;margin-top:{px(30)}}}
.card .ct em{{color:{OCHRE};font-style:italic}}
.card .cb{{font-family:J;font-weight:300;font-size:{px(27)};line-height:1.55;margin-top:{px(24)};opacity:.85}}
.card .by{{font-family:J;font-weight:500;letter-spacing:.42em;font-size:{px(18)};text-transform:uppercase;color:{OCHRE};margin-top:{px(34)}}}
.card .url{{font-family:B;font-style:italic;font-size:{px(30)};margin-top:{px(14)}}}
.orn{{display:flex;align-items:center;justify-content:center;gap:{px(14)};margin-top:{px(28)};color:{OCHRE}}}
.orn i{{display:block;width:{px(70)};height:1px;background:currentColor;opacity:.6}}
.orn b{{display:block;width:{px(7)};height:{px(7)};transform:rotate(45deg);background:currentColor}}
"""

def rich(s):
    s = html.escape(s or '')
    return ''.join(f'<em>{p}</em>' if i % 2 else p for i, p in enumerate(s.split('*')))

def esc(s): return html.escape(s or '').replace('*', '')

ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

def slide_html(sl, spec, w, h, idx, total, reel=False, layer='all'):
    """layer: 'all' (carousel), 'bg' (reel background only), 'fg' (reel text, transparent)."""
    u = w / 1080; px = lambda n: f'{n*u:.1f}px'
    L = sl.get('layout', 'text'); img = sl.get('img'); vid = sl.get('video')
    ondark = bool(img) or bool(vid) or sl.get('dark') or L == 'cta'
    tone = 'dark' if (sl.get('dark') or (L == 'cta' and not img and not vid)) else ('' if (img or vid) else 'paper')
    cls = f"s {tone} {'ondark' if ondark else 'paper'}"
    rs = 1.12 if reel else 1.0
    show_bg, show_fg = layer in ('all', 'bg'), layer in ('all', 'fg')

    bg = ''
    if show_bg:
        if img:
            full = L in ('quote', 'manifesto', 'cta', 'strike', 'list', 'stat')
            bg = f'<div class="bg" style="background-image:url({img_src(img)})"></div><div class="shade {"full" if full else ""}"></div>'
        bg += '<div class="grain"></div>'
    if vid and layer == 'fg':
        full = L in ('quote', 'manifesto', 'cta', 'strike', 'list', 'stat')
        bg = f'<div class="shade {"full" if full else ""}"></div><div class="grain"></div><div class="frame"></div>'
    if not show_fg:
        return page(cls, bg, '', w, h, reel, layer)

    issue = spec.get('issue'); series = spec.get('series', '')
    top = (f'<div class="bar"><span class="brand">One Aham</span>'
           f'<span class="dim">{"N&#186; " + esc(issue) if issue else ""}</span></div>')
    foot = '' if reel else (f'<div class="bar foot"><span class="dim">{esc(series)}</span>'
                            f'<span class="dim">{idx+1:02d} / {total:02d}</span></div>')
    kick = f'<p class="kick">{esc(sl.get("kicker"))}</p>' if sl.get('kicker') else ''
    body = f'<p class="b">{rich(sl.get("body"))}</p>' if sl.get('body') else ''
    src = f'<p class="src">{esc(sl.get("source"))}</p>' if sl.get('source') else ''
    sc = sl.get('scale', 1) * rs
    def title(size): return f'<h1 class="t" style="font-size:{px(size*sc)}">{rich(sl.get("title"))}</h1>' if sl.get('title') else ''

    if L == 'cover':
        swipe = '' if reel else f'<div style="display:flex;justify-content:flex-end;margin-top:{px(40)}"><span class="swipe">SWIPE</span></div>'
        mid = f'<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end">{kick}{title(94)}{body}{swipe}</div>'
    elif L == 'image':
        mid = f'<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end">{kick}{title(76)}{body}{src}</div>'
    elif L == 'text':
        mid = f'<div style="flex:1;display:flex;flex-direction:column;justify-content:center">{kick}{title(80)}<div class="rule"></div>{body}{src}</div>'
    elif L == 'stat':
        fig = sl['figure']; n = len(fig.replace(' ', ''))
        fs = min(400, 1650 / max(n, 3)) * sc
        mid = (f'<div style="flex:1;display:flex;flex-direction:column;justify-content:center">{kick}'
               f'<div class="fig" style="font-size:{px(fs)}">{rich(fig)}</div>'
               f'<div class="rule"></div>{title(56)}{body}{src}</div>')
    elif L == 'strike':
        items = ''.join(f'<div class="st">{rich(i)}</div>' for i in sl.get('items', []))
        mid = (f'<div style="flex:1;display:flex;flex-direction:column;justify-content:center">{kick}{items}'
               f'<div style="margin-top:{px(46)}">{title(92)}</div>{body}</div>')
    elif L == 'quote':
        by = f'<p class="kick" style="margin-top:{px(46)};margin-bottom:0">{esc(sl.get("by"))}</p>' if sl.get('by') else ''
        qs = sl.get('qsize', 70) * rs
        mid = (f'<div style="flex:1;display:flex;flex-direction:column;justify-content:center">{kick}<div class="qmark">&#8220;</div>'
               f'<p class="q" style="font-size:{px(qs)}">{rich(sl["quote"])}</p>{by}</div>')
    elif L == 'manifesto':
        lines = ''.join(f'<div class="mf" style="opacity:.78">{rich(i)}</div>' for i in sl.get('items', []))
        last = f'<div class="mf" style="margin-top:{px(40)}"><em style="font-style:italic;color:{GOLD}">{esc(sl.get("title"))}</em></div>' if sl.get('title') else ''
        mid = f'<div style="flex:1;display:flex;flex-direction:column;justify-content:center">{kick}{lines}{last}{body}</div>'
    elif L == 'list':
        items = ''.join(f'<div class="li"><span class="num">{ROMAN[i]}</span><span>{rich(t)}</span></div>' for i, t in enumerate(sl.get('items', [])))
        mid = f'<div style="flex:1;display:flex;flex-direction:column;justify-content:center">{kick}{title(64)}<div style="margin-top:{px(36)}">{items}</div>{src}</div>'
    elif L == 'cta':
        t = sl.get('title') or 'Bespoke spiritual journeys *in India.*'
        b = sl.get('body') or 'One to four guests. Twelve journeys a year.'
        mid = (f'<div class="cardwrap"><div class="card"><div class="seal"><span class="d">&#2309;&#2361;&#2350;&#2381;</span></div>'
               f'<div class="brand">One Aham</div><div class="orn"><i></i><b></b><i></i></div>'
               f'<div class="ct">{rich(t)}</div><div class="cb">{rich(b)}</div>'
               f'<div class="by">By invitation</div><div class="url">oneaham.com</div></div></div>')
    else:
        raise ValueError(L)

    pad = f'padding-top:{px(150)};padding-bottom:{px(420)}' if reel else ''
    inner = f'<div class="frame"></div><div class="in" style="{pad}">{top}{mid}{foot}</div>'
    if reel and layer == 'fg':
        inner = f'<div class="in" style="{pad}">{top}{mid}</div>'
    return page(cls, bg, inner, w, h, reel, layer)

FIT = """<script>
document.fonts.ready.then(()=>{const box=document.querySelector('.in');if(!box){document.body.dataset.ok=1;return}
 const big=[...document.querySelectorAll('.t,.fig,.q,.mf,.st,.li')];let k=0;
 while(box.scrollHeight>box.clientHeight+1&&k<40){big.forEach(e=>{const f=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=(f*0.96)+'px'});k++}
 document.body.dataset.ok=1});
</script>"""

def page(cls, bg, inner, w, h, reel, layer):
    frame_bg = '<div class="frame"></div>' if (reel and layer == 'bg') else ''
    return (f'<!doctype html><html><head><meta charset="utf-8"><style>{css(w, h, reel, layer)}</style></head><body>'
            f'<div class="{cls}">{bg}{frame_bg}{inner}</div>{FIT}</body></html>')

def shoot(pg, htmltext, tmp, path, transparent=False):
    tmp.write_text(htmltext)
    pg.goto(tmp.resolve().as_uri()); pg.wait_for_load_state('networkidle')
    pg.wait_for_function('document.body.dataset.ok==1', timeout=10000); pg.wait_for_timeout(150)
    pg.screenshot(path=str(path), omit_background=transparent)

def render(spec, out):
    from playwright.sync_api import sync_playwright
    out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True)
    reel = spec['type'] == 'reel'
    w, h = (1080, 1920) if reel else (1080, 1350)
    slides = spec['slides']; files = []
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': w, 'height': h})
        tmp = out / '_s.html'
        for i, sl in enumerate(slides):
            stem = f"{spec['slug']}-{i+1:02d}"
            if reel:
                bgp, fgp = out / f'_{stem}-bg.png', out / f'_{stem}-fg.png'
                if not sl.get('video'):
                    shoot(pg, slide_html(sl, spec, w, h, i, len(slides), True, 'bg'), tmp, bgp)
                shoot(pg, slide_html(sl, spec, w, h, i, len(slides), True, 'fg'), tmp, fgp, transparent=True)
                if not sl.get('video'):
                    shoot(pg, slide_html(sl, spec, w, h, i, len(slides), True, 'all'), tmp, out / f'{stem}.png')
                files.append((bgp, fgp, sl))
            else:
                f = out / f'{stem}.png'
                shoot(pg, slide_html(sl, spec, w, h, i, len(slides)), tmp, f); files.append(f)
        b.close(); tmp.unlink()
    (out / f"{spec['slug']}-caption.txt").write_text(spec.get('caption', ''))
    if not reel:
        return files
    fps, xf, parts = 30, 0.6, []
    for i, (bgp, fgp, sl) in enumerate(files):
        d = sl.get('secs', 2.8); n = int(d * fps); clip = out / f'_c{i}.mp4'
        fade = f"[1:v]format=rgba,fade=t=in:st={sl.get('tin',0.3)}:d=0.7:alpha=1[f]"
        if sl.get('video'):
            v = sl['video']; src = v['src'] if os.path.isabs(v['src']) else str(FOOT / v['src'])
            pre = f"crop={v['crop']}," if v.get('crop') else ''
            sp = v.get('speed', 1.0)
            zoom = "scale=1188:2112,crop=1080:1920:(iw-1080)/2:(ih-1920)/2," if v.get('punch') else ''
            fc = (f"[0:v]{pre}setpts=PTS/{sp},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,{zoom}"
                  f"eq=contrast=1.06:saturation=1.08:gamma=0.97,fps={fps},format=yuv420p[b];{fade};[b][f]overlay=0:0:format=auto,format=yuv420p")
            inputs = ['-ss', str(v.get('ss', 0)), '-t', str(d * sp + 0.5), '-i', src, '-loop', '1', '-t', str(d), '-i', str(fgp)]
        else:
            z = "min(1+0.0011*on,1.08)" if i % 2 == 0 else "max(1.08-0.0011*on,1.0)"
            fc = (f"[0:v]scale=2160:-1,zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={w}x{h}:fps={fps}[b];"
                  f"{fade};[b][f]overlay=0:0:format=auto,format=yuv420p")
            inputs = ['-loop', '1', '-t', str(d), '-i', str(bgp), '-loop', '1', '-t', str(d), '-i', str(fgp)]
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', fc, '-an', '-t', str(d), '-r', str(fps),
                        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', str(clip)], check=True)
        parts.append((clip, d))
    cur, curd = parts[0]
    for i, (clip, d) in enumerate(parts[1:], 1):
        nxt = out / f'_x{i}.mp4'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(cur), '-i', str(clip), '-filter_complex',
                        f'[0:v][1:v]xfade=transition=fade:duration={xf}:offset={curd - xf:.2f},format=yuv420p',
                        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', str(nxt)], check=True)
        cur, curd = nxt, curd + d - xf
    final = out / f"{spec['slug']}.mp4"
    a = spec.get('audio')
    if a:
        asrc = a['src'] if os.path.isabs(a['src']) else str(FOOT / a['src'])
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(cur), '-ss', str(a.get('ss', 0)), '-i', asrc, '-filter_complex',
                        f"[1:a]volume={a.get('vol',0.9)},afade=t=in:d=0.8,afade=t=out:st={curd-1.6:.2f}:d=1.6[a]", '-map', '0:v', '-map', '[a]',
                        '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', str(final)], check=True)
    else:
        os.replace(cur, final)
    t = 0.0
    for i, (bgp, fgp, sl) in enumerate(files):
        p = out / f"{spec['slug']}-{i+1:02d}.png"
        if not p.exists():
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t + 1.4:.2f}', '-i', str(final), '-frames:v', '1', str(p)], check=True)
        t += sl.get('secs', 2.8) - xf
    for f in list(out.glob('_*.mp4')) + list(out.glob('_*.png')): f.unlink()
    return [final]

if __name__ == '__main__':
    spec = json.load(open(sys.argv[1])); print(render(spec, sys.argv[2]))
