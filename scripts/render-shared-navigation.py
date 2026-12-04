"""Render one canonical navigation on every published HerShe page."""
from pathlib import Path
import re
VERSION = "20261205-polish13"
ITEMS = [("index.html","Home"),("about.html","About"),("app.html","Our App"),("community.html","Community")]
OTHER = {"404.html","contact.html","privacy.html","terms.html","partners.html","newsletter.html","campaigns.html","families.html","guidelines.html"}
def header(name):
    active = name if name in dict(ITEMS) else "journal.html" if name.startswith("article-") or name=="stories.html" else "" if name in OTHER else "health.html"
    links = []
    for url,label in ITEMS:
        current = (' aria-current="page"' if name==url else ' aria-current="location"') if url==active else ""
        links.append(f'<a href="{url}"{current}>{label}</a>')
    return '<header class="h-header hs-site-header"><div class="hs-site-nav-inner"><a class="hs-site-brand" href="index.html" aria-label="HerShe home"><img src="assets/full-logo.svg" alt="HerShe — Your Health. Your Journey." width="150" height="70"/></a><button class="hs-site-menu" type="button" aria-controls="hs-site-navigation" aria-expanded="false">Menu <span aria-hidden="true">☰</span></button><nav class="hs-site-nav" id="hs-site-navigation" aria-label="Main navigation">'+''.join(links)+'<a class="hs-site-join" href="community.html">Join HerShe <span aria-hidden="true">↗</span></a></nav></div></header>'
def footer():
    return """<footer class="h-footer hs-site-footer"><div class="wrap"><div class="h-footer-grid"><div><a class="h-brand" href="index.html"><img alt="HerShe — Your Health. Your Journey." src="assets/full-logo.svg"/></a><p>Women's health through every chapter.<br/>Education, community and a future app.</p></div><nav aria-label="Footer" class="h-foot-links"><a href="about.html">About</a><a href="community.html">Community</a><a href="app.html">Our App</a><a href="journal.html">Journal</a><a href="contact.html">Contact</a><a href="faq.html">FAQ</a><a href="guidelines.html">Community Guidelines</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="partners.html">Partnerships</a><a href="newsletter.html">Newsletter</a><a href="families.html">For families</a></nav></div><div class="h-fine">© 2026 HerShe · Your Health. Your Journey. · Educational information, not medical diagnosis or treatment.</div></div></footer>"""
pages = sorted(Path(".").glob("*.html"))
for path in pages:
    s=path.read_text(encoding="utf-8")
    if path.name=="404.html":
        s='<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="robots" content="noindex,follow"/><base href="/hershe-website/"/><title>Page not found | HerShe</title><link href="assets/site-v4.css" rel="stylesheet"/></head><body>'+header(path.name)+'<main id="main" class="wrap" style="padding-block:100px"><h1>This page has moved.</h1><p>Find your way back to HerShe and explore our health guides.</p><a class="h-btn h-btn-primary" href="index.html">Return home ↗</a></main><footer class="h-footer"><div class="wrap">HerShe — Your Health. Your Journey.</div></footer></body></html>'
    else:
        s,n=re.subn(r'<header\b[\s\S]*?</header>',lambda _:header(path.name),s,count=1,flags=re.I)
        assert n==1, path
        s=re.sub(r'<script\b[^>]*id=["\x27]wix-site-script["\x27][^>]*>[\s\S]*?</script>','',s,flags=re.I)
        if path.name=="index.html":
            s=re.sub(r'<button\b[^>]*class="hs-screen-pause"[^>]*>[\s\S]*?</button>','',s)
            s=re.sub(r'<button\b[^>]*class="hs-ticker-toggle"[^>]*>[\s\S]*?</button>','',s)
            s=re.sub(r'<script id="hershe-ticker-js">[\s\S]*?</script>','',s)
            s=s.replace("20261205-ticker6",VERSION)
            s=s.replace('id="hs-health-ticker">','id="hs-health-ticker" data-paused="false" data-motion-opt-in="true">')
            s=s.replace("</head>",'<style id="hs-ticker-autoplay">#hs-health-ticker .hs-ticker-track{animation:hsTickerFlow 24s linear infinite!important;animation-play-state:running!important;flex:none!important}#hs-health-ticker[data-paused="true"] .hs-ticker-track{animation-play-state:paused!important}</style></head>',1)
            s=re.sub(r'<section\b[^>]*id="hs-health-ticker"[^>]*>[\s\S]*?</section>', '', s, count=1)
            s=re.sub(r'<section\b[^>]*id="health-topics"[^>]*>[\s\S]*?</section>', '', s, count=1)
            s=re.sub(r'<div aria-label="Interactive 3D calendar illustration of health tracking" class="hs3-calendar-art">[\s\S]*?</div>', '<div class="hs3-calendar-art hs-cycle-art"><img src="assets/immersive/character-poses/03-standing-relaxed.webp" alt="Illustrated woman in a relaxed pose" loading="lazy"/></div>', s, count=1)
            s=s.replace('href="health.html">Explore Health Topics ↗','href="app.html">Discover HerShe ↗').replace('href="health.html">Explore health topics <span','href="journal.html">Explore our Journal <span')
            s=re.sub(r'<a href="health.html">Health Topics</a>','',s)
            assert s.count("<video ")==1 and 'id="hs-health-ticker"' not in s and 'id="health-topics"' not in s
        else:
            s=re.sub(r'(<main\b[^>]*>)(<aside\b[^>]*class="ix-page-visual[^"]*"[^>]*>[\s\S]*?</aside>)(<section class="pagehero"><div class="wrap">)([\s\S]*?)(</div></section>)',lambda m:m[1]+m[3]+'<div class="hs-inner-copy">'+m[4]+'</div>'+m[2]+m[5],s,count=1)
    s=re.sub(r'<link\b[^>]*href="assets/hershe-shared-nav.css[^"]*"[^>]*>','',s)
    s=re.sub(r'<script\b[^>]*src="assets/hershe-shared-nav.js[^"]*"[^>]*>[\s\S]*?</script>','',s)
    s=s.replace("</head>",f'<link rel="stylesheet" href="assets/hershe-shared-nav.css?v={VERSION}"/><script defer src="assets/hershe-shared-nav.js?v={VERSION}"></script></head>',1)
    # Version the two scripts rewritten by this renderer on every route.
    s=re.sub(r'(src="assets/(?:site|immersive)\.js)(?:\?[^"]*)?"',lambda m:m.group(1)+"?v="+VERSION+'"',s)
    assert s.count('class="h-header hs-site-header"')==1 and 'id="wix-site-script"' not in s
    found=re.search(r'<nav class="hs-site-nav"[\s\S]*?</nav>',s).group()
    assert re.findall(r'href="([^"]+)"',found)==[url for url,label in ITEMS]+["community.html"]
    s,n=re.subn(r'<footer\b[\s\S]*?</footer>',lambda _:footer(),s,count=1,flags=re.I)
    assert n==1 and s.count('class="h-footer hs-site-footer"')==1, path
    path.write_text(s,encoding="utf-8")
site=Path("assets/site.js")
s=site.read_text()
if s.startswith("const menu="):
    s=s[s.index("// Add actual verified"):]
    site.write_text(s)
imm=Path("assets/immersive.js")
s=imm.read_text()
marker=" const motion=document.createElement"
if marker in s:
    s=s[:s.index(marker)]+" document.documentElement.classList.toggle('ix-paused',reduced.matches);\n reduced.addEventListener?.('change',e=>document.documentElement.classList.toggle('ix-paused',e.matches));\n})();\n"
    imm.write_text(s)
print(f"PASS: identical navigation on {len(pages)} HTML routes; homepage has one video and no visible pause icons.")
