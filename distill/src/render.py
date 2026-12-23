"""Render distill/media/ from src/media.html and the screenshots in assets/.

  python distill/src/render.py      # needs playwright with Chromium

The screenshots in assets/ come from the app's own script (scripts/showcase-shots.mjs in the private
repository): a demo workspace with a fictional account and free-licence sample content (NASA videos,
Wikipedia articles under CC BY-SA 4.0); the summaries, answers and fact checks are real model output.
"""
import pathlib
import sys

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv) > 1 else None)
    page = browser.new_page(viewport={"width": 1200, "height": 1400}, device_scale_factor=1)
    page.goto((HERE / "media.html").as_uri())
    page.wait_for_load_state("networkidle")
    for card in page.query_selector_all(".card"):
        name = card.get_attribute("id")
        card.screenshot(path=ROOT / f"media/{name}.png")
        size = card.bounding_box()
        fits = card.evaluate("e => e.scrollHeight <= e.clientHeight && e.scrollWidth <= e.clientWidth")
        print(name, int(size["width"]), "x", int(size["height"]), "ok" if fits else "OVERFLOW")
    browser.close()
