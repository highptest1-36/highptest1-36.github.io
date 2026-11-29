"""Render cv/cv.html to PDF with headless Chrome (Playwright).

Public version (no phone, published on the website):
    python cv/build_cv.py
Private version with phone number (kept out of git, for job/PhD applications):
    python cv/build_cv.py --phone "+84 xxx xxx xxx"
"""
import argparse
import pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "cv" / "cv.html"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

ap = argparse.ArgumentParser()
ap.add_argument("--phone", default="")
args = ap.parse_args()

html = SRC.read_text(encoding="utf-8")
if args.phone:
    html = html.replace("<!--PHONE-->", f"<span>{args.phone}</span>")
    out = ROOT / "cv" / "private" / "Cao-Phuc_Ha_CV_full.pdf"
else:
    out = ROOT / "public" / "cv" / "Cao-Phuc_Ha_CV.pdf"
out.parent.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    launch = {"executable_path": CHROME} if pathlib.Path(CHROME).exists() else {}
    browser = p.chromium.launch(**launch)
    page = browser.new_page()
    page.set_content(html, wait_until="load")
    page.pdf(path=str(out), format="A4", print_background=True, prefer_css_page_size=True)
    browser.close()

print(f"Wrote {out}")
