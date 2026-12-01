"""Render the English MiaCortex organisation chart to public/media/startup/org_chart.jpg.

    python design/org-chart/build.py
"""
import io
import pathlib
from PIL import Image
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent.parent / "public" / "media" / "startup" / "org_chart.jpg"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

with sync_playwright() as p:
    launch = {"executable_path": CHROME} if pathlib.Path(CHROME).exists() else {}
    browser = p.chromium.launch(**launch)
    page = browser.new_page(viewport={"width": 1920, "height": 1000}, device_scale_factor=1.25)
    page.goto((HERE / "org_chart.html").as_uri(), wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    png = page.screenshot(full_page=False)
    browser.close()

img = Image.open(io.BytesIO(png)).convert("RGB")
img.save(OUT, quality=88, optimize=True, progressive=True)
print(f"Wrote {OUT} {img.size}")
