"""Run with Python, Pillow, Playwright and Chromium to refresh studio assets."""
from pathlib import Path
from io import BytesIO
from html import escape
from shutil import which
from tempfile import TemporaryDirectory
from PIL import Image
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
guide = root / "docs/brand/Colton-Labs-Brand-Guidelines.md"

def content(section):
    title, text = section.split("\n", 1)
    out = "<h1>" + escape(title) + "</h1>"
    for block in text.strip().split("\n\n"):
        if block.startswith("### "):
            out += "<h2>" + escape(block[4:]) + "</h2>"
        elif block.startswith("|"):
            out += "<table>"
            for i, row in enumerate(block.splitlines()):
                if i == 1:
                    continue
                out += "<tr>"
                for cell in row.strip("|").split("|"):
                    value = escape(cell.strip())
                    chip = f'<b style="background:{value}"></b>' if value.startswith("#") else ""
                    out += f"<td>{chip}{value}</td>"
                out += "</tr>"
            out += "</table>"
        else:
            out += "<p>" + escape(block) + "</p>"
    return out

with sync_playwright() as w, TemporaryDirectory() as tmp:
    browser = w.chromium.launch(executable_path=which("chromium"))
    page = browser.new_page(reduced_motion="reduce", viewport={"width":1440,"height":930})
    base = "http://localhost/"
    def local(route):
        path = route.request.url.removeprefix(base).split("?")[0]
        if path.startswith("preview/"):
            source = Path(tmp) / path[8:]
        else:
            source = root / path
        route.fulfill(path=source) if source.is_file() else route.abort()
    page.route("**/*", local)
    page.goto(base+"favicon.svg")
    page.evaluate("document.documentElement.setAttribute('width','1024');document.documentElement.setAttribute('height','1024')")
    page.set_viewport_size({"width":1024,"height":1024})
    master = Image.open(BytesIO(page.screenshot(omit_background=True))).convert("RGBA")
    for size, name in [(96,"favicon-96"),(180,"apple-touch-icon")]:
        master.resize((size,size),Image.Resampling.LANCZOS).save(root/(name+".png"))
    master.save(root/"favicon.ico",sizes=[(n,n) for n in (16,32,48)])
    page.goto(base+"colton-labs.svg")
    page.evaluate("document.documentElement.setAttribute('width','1024');document.documentElement.setAttribute('height','1024')")
    logo = Image.open(BytesIO(page.screenshot(omit_background=True))).convert("RGBA")
    logo.resize((512,512),Image.Resampling.LANCZOS).save(root/"colton-labs-512.png")
    page.set_viewport_size({"width":1440,"height":930})
    page.goto(base+"index.html")
    page.evaluate("document.fonts.ready")
    page.screenshot(path=tmp+"/home.jpg",quality=91)
    page.locator(".still-life").screenshot(path=tmp+"/photos.jpg",quality=94)
    intro,*pages = guide.read_text().split("\n## ")
    version = intro.splitlines()[2].split(" ·")[0]
    visuals = [
        f'<img class="wide" src="/preview/home.jpg">',
        '<div class="wash"></div>',
        '<div class="sample">We build apps<br>for <span>Shopify.</span></div>',
        f'<img class="strip" src="/preview/photos.jpg">',
        '<div class="icons"><img src="/colton-labs.svg" width="96"><img src="/colton-labs-ink.svg" width="70"><img src="/colton-labs-reverse.svg" width="92" style="background:#143832;padding:10px;border-radius:14px">' + ''.join(f'<img src="/favicon.svg" width="{n}">' for n in (64,32,16)) + '</div>'
    ]
    html = f'<meta charset="utf-8"><title>Colton Labs brand guidelines · {version}</title><style>@font-face{{font-family:Inter;src:url("/fonts/inter.woff2");font-weight:100 900}}' + """
    @page{size:800px 1080px;margin:0}
    *{box-sizing:border-box}body{margin:0;font:16px/1.45 Inter;color:#251d17}
    section{width:800px;position:relative;padding:44px 58px;height:1080px;break-after:page;background:#f8f5ef}
    section:first-child,.wash{background:linear-gradient(112deg,#ffdeb9,#f8f5ef 48%,#a2c5ae)}
    section:first-child{background-size:100% 570px;background-repeat:no-repeat;background-color:#f8f5ef}
    header,footer{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #ded5cb;padding-bottom:14px;font-size:13px}
    footer{position:absolute;bottom:34px;left:58px;right:58px;border:0;border-top:1px solid #ded5cb;padding:13px 0 0}
    header img{vertical-align:middle;margin-right:6px}sup{font-size:.5em;line-height:0}header strong{font:600 23px Inter;letter-spacing:-.035em}span,h2{color:#895632}
    h1,.sample{font:600 46px/1.05 Inter;letter-spacing:-.035em;margin:30px 0 20px}
    h2{font:600 20px Inter;letter-spacing:-.02em;margin:20px 0 6px}
    p{color:#594c40;margin:6px 0 12px}
    table{width:100%;border-collapse:collapse;font-size:15px;margin:22px 0}
    td{border-bottom:1px solid #ded5cb;padding:6px 10px}
    tr:first-child{background:#143832;color:white;font-weight:600}
    b{display:inline-block;width:21px;height:21px;vertical-align:middle;border:1px solid #251d1722;border-radius:5px;margin-right:10px}
    .wide,.strip,.wash,.sample,.icons{display:block;border-radius:16px;margin:18px 0 22px}
    .wide{width:100%;max-height:396px;object-fit:contain}.strip{width:82%}.wash{height:70px}
    .sample,.icons{background:#ffdeb9;padding:26px 32px}
    .icons{display:flex;align-items:center;gap:38px;background:#e4ede4}
    </style>"""
    for i, section in enumerate(pages):
        body = content(section).replace("</h1>","</h1>"+visuals[i],1)
        html += f'<section><header><strong><img width="32" src="/colton-labs.svg">Colton <span>Labs<sup>™</sup></span></strong>Brand guidelines · {version}</header>{body}<footer>coltonlabs.com <span>0{i+1} / 0{len(pages)}</span></footer></section>'
    file = Path(tmp)/"guide.html"
    file.write_text(html)
    page.set_viewport_size({"width":800,"height":1080})
    page.goto(base+"preview/guide.html")
    page.evaluate("document.fonts.ready")
    gaps = page.locator("footer").evaluate_all("fs=>fs.map(f=>f.getBoundingClientRect().top-f.previousElementSibling.getBoundingClientRect().bottom)")
    print("Footer clearances",gaps)
    assert min(gaps)>10
    page.pdf(path=str(guide.with_suffix(".pdf")),prefer_css_page_size=True,print_background=True)
    browser.close()
