"""Create responsive web copies without retouching or altering the source portrait.

Optional maintenance utility: python scripts/optimize-portrait.py (requires Pillow).
GitHub Pages builds use the tracked outputs and need no Python/image tooling.
"""
from pathlib import Path
from PIL import Image

images = Path(__file__).resolve().parent.parent / "public" / "images"
with Image.open(images / "Professional_NoBackground.png") as source:
    for width in (480, 960, 1280):
        height = round(source.height * width / source.width)
        image = source.resize((width, height), Image.Resampling.LANCZOS)
        image.save(images / f"portrait-{width}.webp", "WEBP", quality=94, method=6)
