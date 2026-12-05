"""Generate the plan-view contour map used behind Projects, project plates and Contact.

Run: python3 scripts/generate-map-contours.py  (needs numpy + matplotlib)
Output: public/images/map-contours.svg
"""
import numpy as np
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
W, H = 1600, 1200
x = np.linspace(-21, 21, 240)
z = np.linspace(-15.75, 15.75, 180)
X, Z = np.meshgrid(x, z)

# Smooth fractal terrain from a few octaves of randomly oriented sine waves, plus two summits
# in the same places as the WebGL scene's project markers.
h = np.zeros_like(X)
amp, freq = 1.0, 0.09
for _ in range(5):
    for _ in range(6):
        a = rng.uniform(0, np.pi * 2)
        p = rng.uniform(0, np.pi * 2)
        h += amp * np.sin((X * np.cos(a) + Z * np.sin(a)) * freq + p)
    amp *= 0.5
    freq *= 2.05
h = (h - h.min()) / (h.max() - h.min())
h += 0.5 * np.exp(-((X + 6.2) ** 2 + (Z + 1.6) ** 2) / 7)
h += 0.46 * np.exp(-((X - 6.0) ** 2 + (Z + 3.6) ** 2) / 8)

fig = plt.figure(figsize=(W / 100, H / 100), dpi=100)
ax = fig.add_axes([0, 0, 1, 1])
ax.set_axis_off()
levels = np.linspace(h.min(), h.max(), 34)
ax.contour(X, Z, h, levels=levels, colors="#7b88a3", linewidths=0.7, alpha=0.55)
ax.contour(X, Z, h, levels=levels[::5], colors="#aab4c8", linewidths=1.1, alpha=0.6)
ax.set_xlim(x.min(), x.max())
ax.set_ylim(z.min(), z.max())
import io
import re

buffer = io.StringIO()
fig.savefig(buffer, format="svg", transparent=True)
svg = re.sub(r"(\d+\.\d)\d+", r"\1", buffer.getvalue())  # one decimal is plenty at 1600px
svg = re.sub(r"<metadata>.*?</metadata>", "", svg, flags=re.S)
with open("public/images/map-contours.svg", "w") as handle:
    handle.write(svg)
print("wrote public/images/map-contours.svg")
