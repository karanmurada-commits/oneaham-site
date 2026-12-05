#!/usr/bin/env python3
"""Generates /journal/, /journeys/, sitemap.xml and llms.txt into the repository root.
Run from the repository root: python3 _source/journal/build.py"""
import json, os, html, re, datetime
from articles import ARTICLES as A1
from articles2 import ARTICLES2
from articles3 import ARTICLES3
from landing import L as LANDING
from premium import P, IMG, ALT, img_url

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SITE = 'https://oneaham.com'
DATA = json.load(open(os.path.join(HERE, 'data.json')))
JOURNEYS = DATA['JOURNEYS']
CER = {c[0]: c for c in DATA['CEREMONIES']}
TODAY = (datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None) + datetime.timedelta(hours=5, minutes=30)).date().isoformat()  # India time
ALL = A1 + ARTICLES2 + ARTICLES3 + LANDING
for _a in ALL: _a.setdefault('path', f"journal/{_a['slug']}/")
import hashlib
for _a in ALL:
    _p = P.get(_a['slug'])
    if _p:
        _a['title'], _a['description'] = _p[0], _p[1]
        if _p[2]: _a['takeaways'] = [_p[2]] + list(_a['takeaways'])
        if _p[3]: _a['faq'] = [_p[3]] + list(_a['faq'])
ARTICLES = sorted([a for a in ALL if a['date'] <= TODAY], key=lambda a: a['date'], reverse=True)
SCHEDULED = [a for a in ALL if a['date'] > TODAY]
e = html.escape

for a in ALL:
    blob = json.dumps(a, ensure_ascii=False)
    assert '—' not in blob, a['slug'] + ' contains an em dash'

def fonts():
    files = sorted(f for f in os.listdir(ROOT) if f.endswith('.woff2'))
    pick = lambda pre: next(f for f in files if f.startswith(pre))
    return pick('bodoni-moda-latin-opsz-normal'), pick('bodoni-moda-latin-opsz-italic'), pick('jost-latin-300'), pick('jost-latin-400'), pick('jost-latin-500')

BN, BI, J3, J4, J5 = fonts()
CSS = f"""@font-face{{font-family:'Bodoni Moda';font-style:normal;font-weight:400 900;font-display:swap;src:url(/{BN}) format('woff2')}}
@font-face{{font-family:'Bodoni Moda';font-style:italic;font-weight:400 900;font-display:swap;src:url(/{BI}) format('woff2')}}
@font-face{{font-family:'Jost';font-weight:300;font-display:swap;src:url(/{J3}) format('woff2')}}
@font-face{{font-family:'Jost';font-weight:400;font-display:swap;src:url(/{J4}) format('woff2')}}
@font-face{{font-family:'Jost';font-weight:500;font-display:swap;src:url(/{J5}) format('woff2')}}
:root{{--paper:#F4EFE7;--paper2:#ECE5DA;--ink:#15120F;--ink2:#2A241E;--stone:#6B6257;--kesar:#B4692B;--serif:'Bodoni Moda',Didot,Georgia,serif;--sans:'Jost','Helvetica Neue',Arial,sans-serif}}
*{{box-sizing:border-box}}html{{-webkit-text-size-adjust:100%}}
body{{margin:0;background:var(--paper);color:var(--ink);font:300 18px/1.75 var(--sans);-webkit-font-smoothing:antialiased}}
a{{color:inherit}}
.hd{{display:flex;justify-content:space-between;align-items:center;padding:22px clamp(20px,5vw,72px);border-bottom:1px solid rgba(21,18,15,.12)}}
.brand{{font:400 15px/1 var(--serif);letter-spacing:.38em;text-transform:uppercase;text-decoration:none}}
.hd nav a{{font:400 12px/1 var(--sans);letter-spacing:.16em;text-transform:uppercase;text-decoration:none;margin-left:clamp(14px,2.4vw,32px)}}
.hd nav a.cta{{border:1px solid var(--ink);padding:12px 16px}}
main{{max-width:760px;margin:0 auto;padding:clamp(48px,8vw,96px) 22px 40px}}
.crumbs{{font:400 11.5px/1.4 var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--stone)}}
.crumbs a{{text-decoration:none}}
h1{{font:400 clamp(36px,5.4vw,60px)/1.08 var(--serif);margin:22px 0 18px;letter-spacing:-.01em;text-wrap:balance}}
h2{{font:400 clamp(26px,3vw,34px)/1.2 var(--serif);margin:56px 0 14px;text-wrap:balance}}
h3{{font:500 13px/1.3 var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--kesar);margin:40px 0 10px}}
.dek{{font:400 21px/1.55 var(--serif);color:var(--ink2);margin:0 0 10px}}
.meta{{font-size:14px;color:var(--stone)}}
.tk{{background:var(--paper2);padding:26px 30px;margin:36px 0 8px;border-left:2px solid var(--kesar)}}
.tk p{{margin:0 0 8px;font:500 11.5px/1 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--kesar)}}
.tk ul{{margin:0;padding-left:18px}}.tk li{{margin:6px 0}}
.fig{{margin:40px 0}}.fig img{{width:100%;height:auto;display:block;aspect-ratio:3/2;object-fit:cover}}.fig.hero{{margin:32px 0 8px}}.faq dt{{font:400 21px/1.35 var(--serif);margin-top:26px}}.faq dd{{margin:8px 0 0}}
.src{{font-size:14px;color:var(--stone)}}.src li{{margin:4px 0}}
.cta-b{{margin:64px 0 0;padding:40px;background:var(--ink);color:var(--paper)}}
.cta-b h2{{margin:0 0 10px;color:var(--paper)}}
.btn{{display:inline-block;margin-top:18px;padding:16px 28px;background:var(--paper);color:var(--ink);font:500 12px/1 var(--sans);letter-spacing:.2em;text-transform:uppercase;text-decoration:none}}
.list{{list-style:none;padding:0}}.list li{{padding:26px 0;border-top:1px solid rgba(21,18,15,.14)}}
.list a{{text-decoration:none}}.list h2{{margin:0 0 8px;font-size:clamp(24px,2.6vw,30px)}}.list p{{margin:0;color:var(--ink2)}}
.days li{{margin:0 0 22px}}.days b{{font-weight:500}}
.rel{{margin-top:48px;padding-top:24px;border-top:1px solid rgba(21,18,15,.14)}}
footer{{max-width:760px;margin:40px auto 0;padding:30px 22px 60px;font-size:13px;color:var(--stone);border-top:1px solid rgba(21,18,15,.12)}}
footer a{{margin-right:18px}}
@media (max-width:640px){{.hd{{padding:16px 18px}}.brand{{white-space:nowrap;letter-spacing:.28em;font-size:14px}}.hd nav a.cta{{white-space:nowrap;padding:10px 12px;font-size:10.5px;letter-spacing:.12em;margin-left:10px}}.hd nav a:not(.cta){{display:none}}body{{font-size:17px}}.tk{{padding:20px}}.cta-b{{padding:28px}}}}
"""
CSSV = hashlib.md5(CSS.encode()).hexdigest()[:8]


def page(path, title, desc, body, ld, og_type='article'):
    url = f'{SITE}/{path}'
    lds = '\n'.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld)
    out = f"""<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)} | One Aham</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#15120F">
<meta property="og:type" content="{og_type}"><meta property="og:site_name" content="One Aham"><meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/journal.css?v={CSSV}">
{lds}
</head><body>
<header class="hd"><a class="brand" href="/">One Aham</a><nav><a href="/#journeys">Journeys</a><a href="/journal/">Journal</a><a class="cta" href="/#invitation">Request an invitation</a></nav></header>
{body}
<footer><a href="/">One Aham</a><a href="/journal/">Journal</a><a href="/#journeys">Journeys</a><a href="/#questions">Questions</a><p>Bespoke spiritual journeys in India, by invitation only. Founded by Mrinalini Singh.</p></footer>
</body></html>
"""
    assert '—' not in out, path
    d = os.path.join(ROOT, path)
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(out)

ORG = {'@type': 'Organization', 'name': 'One Aham', 'url': SITE + '/', 'logo': SITE + '/icon-512.png'}
FOUNDER = {'@type': 'Person', 'name': 'Mrinalini Singh', 'jobTitle': 'Founder, One Aham', 'url': SITE + '/#founder'}
JMAP = {j['id']: j for j in JOURNEYS}

def cta():
    return '<section class="cta-b"><h2>Travel this privately</h2><p>One Aham takes one to four guests at a time to India\'s most sacred places, with living teachers, private ceremonies and complete discretion. The founder, Mrinalini Singh, is with you from arrival to departure.</p><a class="btn" href="/#invitation">Request an invitation</a></section>'

def link_terms(text):
    # internal links for key entities, first occurrence only
    links = [('Kainchi Dham', '/journal/kainchi-dham-steve-jobs-neem-karoli-baba/'), ('Arunachala and Ramana Maharshi', '/journal/arunachala-ramana-maharshi-guide/'), ('guide to Rishikesh', '/journal/rishikesh-spiritual-guide-beyond-yoga-retreats/'), ('guide to Kainchi Dham', '/journal/kainchi-dham-steve-jobs-neem-karoli-baba/')]
    return text

# Articles
for a in ARTICLES:
    path = a['path']
    j = JMAP.get(a['journey'])
    _imgs = IMG.get(a['slug'], [])
    def fig(k, hero=False):
        return f'<figure class="fig{" hero" if hero else ""}"><img src="{img_url(k)}" alt="{e(ALT[k])}" loading="{"eager" if hero else "lazy"}" decoding="async"></figure>'
    _rest = list(_imgs[1:]); _slots = {1, 3, 5, 7}
    _parts = []
    for _i, (h, ps) in enumerate(a['sections']):
        _parts.append(f"<h2>{e(h)}</h2>" + ''.join(f'<p>{e(p)}</p>' for p in ps))
        if _i in _slots and _rest: _parts.append(fig(_rest.pop(0)))
    _parts += [fig(k) for k in _rest]
    secs = ''.join(_parts)
    hero = fig(_imgs[0], True) if _imgs else ''
    # turn "Read our ... guide" sentences into links
    secs = secs.replace('Read our full guide to Arunachala and Ramana Maharshi.', '<a href="/journal/arunachala-ramana-maharshi-guide/">Read our full guide to Arunachala and Ramana Maharshi.</a>')
    secs = secs.replace('Read our guide to Kainchi Dham.', '<a href="/journal/kainchi-dham-steve-jobs-neem-karoli-baba/">Read our guide to Kainchi Dham.</a>')
    secs = secs.replace('Read our guide to Rishikesh.', '<a href="/journal/rishikesh-spiritual-guide-beyond-yoga-retreats/">Read our guide to Rishikesh.</a>')
    faq = ''.join(f'<dt>{e(q)}</dt><dd>{e(ans)}</dd>' for q, ans in a['faq'])
    src = ''.join(f'<li><a href="{e(u)}" rel="nofollow noopener">{e(t)}</a></li>' for t, u in a['sources'])
    others = ([o for o in ARTICLES if o['slug'] != a['slug'] and o['journey'] == a['journey']] + [o for o in ARTICLES if o['slug'] != a['slug'] and o['journey'] != a['journey']])[:4]
    rel = ''.join(f'<li><a href="/{o["path"]}">{e(o["title"])}</a></li>' for o in others)
    jl = f'<p>Related journey: <a href="/journeys/{j["id"]}/">{e(j["name"])}, {e(j["place"])}, {j["nights"]} nights</a></p>' if j else ''
    body = f"""<main><article>
<p class="crumbs"><a href="/">One Aham</a> / <a href="/journal/">Journal</a></p>
<h1>{e(a['title'])}</h1>
<p class="dek">{e(a['description'])}</p>
<p class="meta">By Mrinalini Singh, founder of One Aham. Published {datetime.date.fromisoformat(a['date']).strftime('%-d %B %Y')}.</p>
{hero}
<section class="tk"><p>In short</p><ul>{''.join(f'<li>{e(t)}</li>' for t in a['takeaways'])}</ul></section>
{secs}
<h2 id="faq">Frequently asked questions</h2><dl class="faq">{faq}</dl>
{cta()}
<div class="rel">{jl}<h3>More from the Journal</h3><ul>{rel}</ul><h3>Sources</h3><ol class="src">{src}</ol></div>
</article></main>"""
    ld = [
        {'@context': 'https://schema.org', '@type': 'Article', 'headline': a['title'], 'description': a['description'], 'datePublished': a['date'], 'dateModified': TODAY,
         'author': FOUNDER, 'publisher': ORG, 'mainEntityOfPage': f'{SITE}/{path}', 'image': [SITE + img_url(k) for k in IMG.get(a['slug'], [])] or f'{SITE}/og.jpg', 'citation': [u for _, u in a['sources']]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': ans}} for q, ans in a['faq']]},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'One Aham', 'item': SITE + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': 'Journal', 'item': SITE + '/journal/'},
            {'@type': 'ListItem', 'position': 3, 'name': a['title'], 'item': f'{SITE}/{path}'}]},
    ]
    page(path, a['title'], a['description'], body, ld)

# Journal index
items = ''.join(f'<li><a href="/{a["path"]}"><h2>{e(a["title"])}</h2><p>{e(a["description"])}</p></a></li>' for a in ARTICLES)
page('journal/', 'The Journal: guides to India\'s sacred places', 'Guides to India\'s sacred places for the private traveller: Kainchi Dham, Arunachala, Rishikesh, the great ashrams, safety and privacy, by the founder of One Aham.',
     f'<main><p class="crumbs"><a href="/">One Aham</a> / Journal</p><h1>The Journal</h1><p class="dek">Guides to India\'s sacred places, written for the private traveller.</p><ul class="list">{items}</ul>{cta()}</main>',
     [{'@context': 'https://schema.org', '@type': 'Blog', 'name': 'One Aham Journal', 'url': SITE + '/journal/', 'publisher': ORG,
       'blogPost': [{'@type': 'BlogPosting', 'headline': a['title'], 'url': f'{SITE}/{a["path"]}', 'datePublished': a['date']} for a in ARTICLES]}], 'website')

# Journey pages
for j in JOURNEYS:
    path = f"journeys/{j['id']}/"
    facts = ''.join(f'<li><b>{e(k)}:</b> {e(v)}</li>' for k, v in j['facts'])
    if j.get('days'):
        plan = '<h2>Day by day</h2><ol class="days">' + ''.join(
            f'<li><b>Day {i+1}: {e(t)}.</b> ' + ' '.join(e(x) for x in parts if x) + (f' <i>Night: {e(st)}.</i>' if st else '') + '</li>'
            for i, (dv, theme, t, parts, st) in enumerate(j['days'])) + '</ol>'
    else:
        plan = '<h2>Place by place</h2><ol class="days">' + ''.join(f'<li><b>{e(n)}, {e(ni)}, {e(b)}.</b> {e(t)}</li>' for n, dv, ni, b, t in j['chapters']) + '</ol>'
    rites = ''.join(f'<li><b>{e(CER[r][1])}</b> ({e(CER[r][2])}): {e(CER[r][3])}</li>' for r in j['rites'] if r in CER)
    acc = ''.join(f'<li>{e(x)}</li>' for x in j['access'])
    priv = ''.join(f'<li><b>{e(k)}:</b> {e(v)}</li>' for k, v in DATA['PRIVACY'])
    arts = [a for a in ARTICLES if a['journey'] == j['id']]
    rel = ''.join(f'<li><a href="/{a["path"]}">{e(a["title"])}</a></li>' for a in arts)
    title = f"{j['name']}: a private {j['nights']}-night spiritual journey in {j['place']}"
    desc = j['line']
    body = f"""<main><p class="crumbs"><a href="/">One Aham</a> / <a href="/#journeys">Journeys</a></p>
<h1>{e(j['name'])}</h1><p class="dek">{e(j['line'])}</p>
<ul>{facts}</ul>
<h2>Where you stay</h2><p><b>{e(j['base'][0])}.</b> {e(j['base'][1])}</p>
{plan}
<h2>Private ceremonies</h2><ul>{rites}</ul>
<h2>Arranged privately</h2><ul>{acc}</ul>
<h2>Your privacy</h2><ul>{priv}</ul>
<p>The route is a starting point. Your conversation with the founder, and your chart, decide its final shape. Every session is offered, never required.</p>
<p><a href="/#{j['id']}">See this journey with photographs on the main site.</a></p>
{cta()}
{('<div class="rel"><h3>Read more</h3><ul>' + rel + '</ul></div>') if rel else ''}</main>"""
    ld = [{'@context': 'https://schema.org', '@type': 'TouristTrip', 'name': title, 'description': desc, 'url': f'{SITE}/{path}',
           'touristType': ['Private spiritual travel', 'Luxury travel', 'Pilgrimage'], 'provider': {'@type': 'TravelAgency', 'name': 'One Aham', 'url': SITE + '/', 'founder': FOUNDER},
           'itinerary': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': (d[2] if j.get('days') else d[0])} for i, d in enumerate(j.get('days') or j['chapters'])]}}]
    page(path, title, desc, body, ld, 'website')

open(os.path.join(ROOT, 'journal.css'), 'w').write(CSS)

# sitemap
urls = [('', '1.0'), ('journal/', '0.8')] + [(f"journeys/{j['id']}/", '0.8') for j in JOURNEYS] + [(a['path'], '0.9' if not a['path'].startswith('journal/') else '0.7') for a in ARTICLES]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{SITE}/{u}</loc><lastmod>{TODAY}</lastmod><priority>{p}</priority></url>\n' for u, p in urls) + '</urlset>\n'
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write(sm)

# llms.txt: keep the generated head, replace journal and journeys sections
llms_path = os.path.join(ROOT, 'llms.txt')
base = open(llms_path).read().split('\n## Journal')[0].rstrip() + '\n'
base += '\n## Journal\n' + ''.join(f"- [{a['title']}]({SITE}/{a['path']}): {a['description']}\n" for a in ARTICLES)
base += '\n## Journey pages\n' + ''.join(f"- [{j['name']}]({SITE}/journeys/{j['id']}/): {j['line']}\n" for j in JOURNEYS)
open(llms_path, 'w').write(base)

# robots: explicitly welcome search and AI crawlers
bots = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckDuckBot']
robots = ''.join(f'User-agent: {b}\nAllow: /\n\n' for b in bots) + 'User-agent: *\nAllow: /\nDisallow: /_source/\n\nSitemap: https://oneaham.com/sitemap.xml\n'
open(os.path.join(ROOT, 'robots.txt'), 'w').write(robots)
print('built', len(ARTICLES), 'articles live,', len(SCHEDULED), 'scheduled,', len(JOURNEYS), 'journeys; today', TODAY)
