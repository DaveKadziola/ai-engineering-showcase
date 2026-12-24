"""Render media/ (pictures for LinkedIn posts) from src/media.html.

  python homelab/src/render.py
  (needs playwright with Chromium)

The README pictures in assets/ are diagrams: pipeline.png and backup.png come from the HTML files
here (node diagrams/render.js); the other six are drawn in the private repository from generic texts.
"""
import pathlib

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 1400}, device_scale_factor=1)
    page.goto((HERE / "media.html").as_uri())
    for card in page.query_selector_all(".card"):
        name = card.get_attribute("id")
        card.screenshot(path=ROOT / f"media/{name}.png")
        size = card.bounding_box()
        fits = card.evaluate("e => e.scrollHeight <= e.clientHeight && e.scrollWidth <= e.clientWidth")
        print(name, int(size["width"]), "x", int(size["height"]), "ok" if fits else "OVERFLOW")
    browser.close()
