"""Convert the captured Hero artwork into the runtime WebP fallback."""
from PIL import Image

Image.open(".qa/hero-artwork.png").convert("RGB").save(
    "public/images/hero-contours.webp", "WEBP", quality=80, method=6
)
print("wrote public/images/hero-contours.webp")
