"""
Membuat gambar judul email dengan font Star Wars (PNG transparan).

Pemakaian:
  pip install pillow
  python generate-heading.py STJEDISE.TTF

Hasil: pesan-baru.png (760x140, tampil 380x70 di email).
Upload ke public/icons/ di Vercel, sama seperti ikon lainnya.
"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

font_path = sys.argv[1] if len(sys.argv) > 1 else "STJEDISE.TTF"
text = sys.argv[2] if len(sys.argv) > 2 else "STAR WARS"
out = sys.argv[3] if len(sys.argv) > 3 else "star-wars.png"

W, H = 760, 140          # 2x dari ukuran tampil 380x70
SPACING = 10             # jarak antar huruf (px, skala 2x)
MAX_W = W - 60           # sisakan ruang untuk glow
TEXT = (243, 239, 239, 255)   # #f3efef
GLOW = (229, 48, 63, 255)     # #e5303f

def measure(font):
    widths = [font.getlength(c) for c in text]
    return sum(widths) + SPACING * (len(text) - 1), widths

size = 90
while size > 20:
    font = ImageFont.truetype(font_path, size)
    total, widths = measure(font)
    if total <= MAX_W:
        break
    size -= 2

total, widths = measure(font)
x0 = (W - total) / 2
bbox = font.getbbox("H")
y0 = (H - (bbox[3] - bbox[1])) / 2 - bbox[1]

def draw_text(layer, fill):
    d = ImageDraw.Draw(layer)
    x = x0
    for c, w in zip(text, widths):
        d.text((x, y0), c, font=font, fill=fill)
        x += w + SPACING

glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw_text(glow, GLOW)
glow = glow.filter(ImageFilter.GaussianBlur(10))
# perkuat glow supaya terlihat jelas
glow = Image.alpha_composite(glow, glow)

main = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw_text(main, TEXT)

Image.alpha_composite(glow, main).save(out)
print(f"Tersimpan: {out} (ukuran font {size}px)")