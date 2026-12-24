"""Inatengeneza folda site/ (toleo la web) kutoka kwenye extension."""
import pathlib, re, shutil

root = pathlib.Path(__file__).resolve().parent.parent
src, out = root / "extensions" / "gpsa-extension", root / "site"
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(src, out, ignore=shutil.ignore_patterns("manifest.json"))
for name in ("shim.js",):
    shutil.copy(root / "web" / name, out / name)
for page in out.glob("*.html"):
    html = page.read_text(encoding="utf-8")
    html = html.replace('<script src="gimis-button.js"></script>', "")
    html = re.sub(r"<script", '<script src="shim.js"></script>\n<script', html, count=1)
    page.write_text(html, encoding="utf-8")
shutil.copy(out / "home.html", out / "index.html")
