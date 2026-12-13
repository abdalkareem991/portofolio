from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "assets" / "og-preview.png"
WIDTH, HEIGHT = 1200, 630


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    options = [
        Path("C:/Windows/Fonts/seguisb.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf"),
        Path("C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf"),
    ]
    for path in options:
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


image = Image.new("RGB", (WIDTH, HEIGHT), "#171514")
glow = Image.new("RGBA", image.size, (0, 0, 0, 0))
glow_draw = ImageDraw.Draw(glow)
glow_draw.ellipse((760, 60, 1350, 650), fill=(171, 45, 40, 62))
image = Image.alpha_composite(image.convert("RGBA"), glow.filter(ImageFilter.GaussianBlur(90)))
draw = ImageDraw.Draw(image)

# Fine, quiet orbit lines echo the portfolio's visual system.
for inset, color in [(0, "#41312a"), (58, "#342a25"), (116, "#2a2420")]:
    draw.ellipse((790 + inset, 92 + inset, 1190 - inset, 492 - inset), outline=color, width=2)
draw.ellipse((935, 237, 1045, 347), fill="#9d2928", outline="#cf554a", width=2)
draw.text((990, 289), "A/", anchor="mm", font=font(37, bold=True), fill="#fff4e9")

draw.rounded_rectangle((104, 98, 168, 162), radius=12, fill="#bd302f")
draw.text((136, 130), "A/", anchor="mm", font=font(23, bold=True), fill="#fff8ef")
draw.text((104, 204), "PORTFOLIO  /  AMMAN, JORDAN", font=font(15, bold=True), fill="#b7a99a")
draw.text((104, 260), "Abdalkareem", font=font(61, bold=True), fill="#f6f2ec")
draw.text((104, 332), "Yousef Alarjan", font=font(61, bold=True), fill="#f6f2ec")
draw.line((104, 430, 183, 430), fill="#bd302f", width=3)
draw.text((104, 458), "SOFTWARE ENGINEER  /  FLUTTER DEVELOPER", font=font(19, bold=True), fill="#d5c8ba")
draw.text((104, 506), "Mobile apps   ·   Web   ·   Automation", font=font(18), fill="#9b9187")
draw.text((104, 579), "abdalkareemalerjan@gmail.com", font=font(14), fill="#756d65")

image.convert("RGB").save(OUTPUT, optimize=True)
print(OUTPUT)
