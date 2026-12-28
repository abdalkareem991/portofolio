from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets" / "images" / "financialmind"
logo = Image.open(ASSETS / "08-financialmind-logo.png").convert("RGBA")
width, height = 1200, 675
background = Image.new("RGB", (width, height))
pixels = background.load()
start, end = (12, 16, 22), (19, 29, 32)
for y in range(height):
    amount = y / (height - 1)
    color = tuple(round(start[i] * (1 - amount) + end[i] * amount) for i in range(3))
    for x in range(width):
        pixels[x, y] = color

glow = Image.new("RGBA", background.size, (0, 0, 0, 0))
ImageDraw.Draw(glow).ellipse((80, 90, 610, 620), fill=(22, 210, 132, 30))
background = Image.alpha_composite(background.convert("RGBA"), glow.filter(ImageFilter.GaussianBlur(100)))

shadow = Image.new("RGBA", (415, 415), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rounded_rectangle((20, 20, 395, 395), radius=55, fill=(0, 0, 0, 110))
background.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(20)), (65, 130))

logo.thumbnail((375, 375))
tile = Image.new("RGBA", (375, 375), (0, 0, 0, 0))
tile.alpha_composite(logo, ((375 - logo.width) // 2, (375 - logo.height) // 2))
mask = Image.new("L", tile.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 374, 374), radius=45, fill=255)
tile.putalpha(mask)
background.alpha_composite(tile, (85, 150))

draw = ImageDraw.Draw(background)
draw.rounded_rectangle((535, 191, 570, 197), radius=3, fill="#46e6a0")
draw.text((535, 225), "FinancialMind", font=ImageFont.truetype("C:/Windows/Fonts/seguisb.ttf", 62), fill="#f4f7f7")
draw.text((538, 324), "PERSONAL FINANCE  /  FLUTTER APP", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 23), fill="#9daeb0")
draw.line((538, 376, 1020, 376), fill=(255, 255, 255, 35), width=1)
draw.text((538, 405), "Transactions, accounts and insights", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 18), fill="#b8c4c5")
draw.rounded_rectangle((538, 478, 760, 526), radius=24, fill="#173b30", outline="#287356", width=1)
draw.ellipse((557, 497, 569, 509), fill="#45e69f")
draw.text((581, 489), "SMART SMS TRACKING", font=ImageFont.truetype("C:/Windows/Fonts/seguisb.ttf", 15), fill="#d8f6e8")

output = ASSETS / "financialmind-cover.png"
background.convert("RGB").save(output, quality=94, optimize=True)
print(output)
