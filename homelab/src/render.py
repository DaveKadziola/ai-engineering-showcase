"""Render assets/ and media/ from the interactive map and src/media.html.

  python homelab/src/render.py          # assets/: dark map screenshots
  python homelab/src/render.py media    # also media/ (LinkedIn cards)
  (needs playwright with Chromium and pillow)

pipeline.png is rendered from pipeline.html by diagrams/render.js (root README, "Diagram sources").
"""
import pathlib
import sys

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
MAP = (ROOT / "map/index.html").as_uri() + "?theme=dark"
MEDIA = "media" in sys.argv[1:]
FLOWS = {"release": "Release to production", "backup": "Backup"}
MAP_ONLY = ".top,aside,.ctrl,.mini,#runb{display:none!important} main{grid-template-columns:1fr!important}"


def open_map(browser, flow=None, map_only=False, **context):
    page = browser.new_context(**context).new_page()
    page.goto(MAP)
    if map_only:
        page.add_style_tag(content=MAP_ONLY)
        page.evaluate("() => { __cy.resize(); __cy.fit(undefined, 14); }")
    if flow:
        page.evaluate("name => { window.__flow(name); }", FLOWS[flow])
    page.wait_for_timeout(700)  # the zoom animation takes 320 ms
    return page


with sync_playwright() as p:
    browser = p.chromium.launch()
    desktop = {"viewport": {"width": 1280, "height": 800}, "device_scale_factor": 2}
    open_map(browser, **desktop).screenshot(path=ROOT / "assets/map-overview.png")
    for flow in FLOWS:
        open_map(browser, flow, **desktop).screenshot(path=ROOT / f"assets/map-{flow}.png")
    page = open_map(browser, **desktop)
    page.evaluate("() => { window.__go('risk-gate'); }")
    page.wait_for_timeout(700)
    page.screenshot(path=ROOT / "assets/map-box.png")
    phone = {"viewport": {"width": 390, "height": 844}, "device_scale_factor": 3, "is_mobile": True, "has_touch": True}
    open_map(browser, "backup", **phone).screenshot(path=ROOT / "assets/map-phone.png")

    if MEDIA:
        made = []
        for name, flow, w, h in (("overview", None, 700, 460), ("release", "release", 936, 330), ("backup", "backup", 936, 400)):
            page = open_map(browser, flow, map_only=True, viewport={"width": w, "height": h}, device_scale_factor=2)
            made.append(HERE / f"tmp-{name}.png")
            page.screenshot(path=made[-1])
        page = browser.new_page(viewport={"width": 1200, "height": 1400})
        page.goto((HERE / "media.html").as_uri())
        for card in page.query_selector_all(".card"):
            name = card.get_attribute("id")
            card.screenshot(path=ROOT / f"media/{name}.png")
            size = card.bounding_box()
            fits = card.evaluate("e => e.scrollHeight <= e.clientHeight && e.scrollWidth <= e.clientWidth")
            print(name, int(size["width"]), "x", int(size["height"]), "ok" if fits else "OVERFLOW")
    browser.close()
    if MEDIA:
        for path in made:
            path.unlink()
