from pathlib import Path
import json

import fitz
from PIL import Image

root = Path(__file__).resolve().parents[1]
output = root / "media" / "cv"
output.mkdir(parents=True, exist_ok=True)
files = {
    "en": "Leo-Sibour-CV.pdf",
    "fr": "Leo-Sibour-CV-FR.pdf",
    "de": "Leo-Sibour-CV-DE.pdf",
    "zh": "Leo-Sibour-CV-ZH.pdf",
}
previews = {}

for code, filename in files.items():
    pages = []
    with fitz.open(root / filename) as document:
        for number, page in enumerate(document, 1):
            rect = page.rect
            rendered = page.get_pixmap(matrix=fitz.Matrix(3, 3), alpha=False)
            name = f"{code}-{number}.webp"
            Image.frombytes("RGB", (rendered.width, rendered.height), rendered.samples).save(
                output / name, "WEBP", lossless=True, method=5
            )
            links = []
            for link in page.get_links():
                href = link.get("uri", "")
                if not href.startswith(("https://", "http://", "mailto:")):
                    continue
                box = link["from"]
                links.append({
                    "href": href,
                    "label": " ".join(page.get_textbox(box).split()) or href,
                    "x": round((box.x0-rect.x0)/rect.width*100, 5),
                    "y": round((box.y0-rect.y0)/rect.height*100, 5),
                    "width": round(box.width/rect.width*100, 5),
                    "height": round(box.height/rect.height*100, 5),
                })
            pages.append({"image": "media/cv/" + name, "links": links})
    previews[code] = pages

(root / "cv-previews.js").write_text(
    "const cvPreviews = " + json.dumps(previews, ensure_ascii=False, indent=2) + ";\n"
)
