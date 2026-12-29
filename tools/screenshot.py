# ruff: noqa
"""Take screenshots of rendered pages. Needs Playwright and Google Chrome (change executable_path for your computer).

usage: screenshot.py "OUT.png|/absolute/page.html#3|WIDTH|HEIGHT|FULL(0 or 1)|optional JavaScript" ...
"""

import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for a in sys.argv[1:]:
        out, url, w, h, full, *js = a.split("|")
        g = b.new_page(viewport=dict(width=int(w), height=int(h)))
        errs = []
        g.on("pageerror", lambda e: errs.append(str(e)))
        g.on("requestfailed", lambda r: errs.append(r.url))
        g.goto("file://" + url)
        g.wait_for_timeout(500)
        if js:
            g.evaluate(js[0])
            g.wait_for_timeout(200)
        g.screenshot(path=out, full_page=full == "1")
        print(out, errs)
        g.close()
