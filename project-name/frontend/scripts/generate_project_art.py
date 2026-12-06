from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[1] / "public" / "images" / "projects"
OUT.mkdir(parents=True, exist_ok=True)
FONT = "C:/Windows/Fonts/arialbd.ttf"
MONO = "C:/Windows/Fonts/consolab.ttf"

ART = [
    ("occupancy-tracking.webp", "OCCUPANCY", "VISION / TRACKING", "CAMERA", "COUNT"),
    ("aerion-uav.webp", "AERION", "DIGITAL TWIN / UAV", "TELEMETRY", "HEALTH"),
    ("trikon-voice-ai.webp", "TRIKON", "VOICE AI / LOCAL LLM", "SPEECH", "RESPONSE"),
    ("tamil-heritage.webp", "TAMIL MANDRAM", "CULTURE / DIGITAL STORY", "LANGUAGE", "HERITAGE"),
    ("traffiq-cloud.webp", "TRAFFIQ", "SMART TRAFFIC / DASHBOARD", "ROADS", "INCIDENTS"),
    ("pneumatic-digital-twin.webp", "CYLINDER TWIN", "INDUSTRIAL AI / IoT", "SENSORS", "RUL"),
    ("smartroad-ai.webp", "SMARTROAD", "EDGE AI / GEO DATA", "VEHICLES", "MAP"),
]

for filename, title, subtitle, left, right in ART:
    image = Image.new("RGB", (1600, 900), "#232623")
    draw = ImageDraw.Draw(image)
    for x in range(0, 1600, 80):
        draw.line((x, 0, x, 900), fill="#313631", width=1)
    for y in range(0, 900, 80):
        draw.line((0, y, 1600, y), fill="#313631", width=1)
    orange = "#ff4b00"
    white = "#f5f5ef"
    draw.rectangle((60, 60, 1540, 840), outline=white, width=3)
    draw.rectangle((1050, 0, 1600, 900), fill=orange)
    draw.line((160, 690, 1020, 180), fill=orange, width=10)
    draw.line((230, 740, 1090, 230), fill=white, width=3)
    for x, y in [(300, 600), (600, 420), (870, 270)]:
        draw.ellipse((x - 18, y - 18, x + 18, y + 18), fill=orange, outline=white, width=3)
    draw.rectangle((180, 180, 680, 430), outline=white, width=3)
    draw.rectangle((220, 220, 640, 390), outline=orange, width=8)
    draw.text((120, 95), title, font=ImageFont.truetype(FONT, 58), fill=white)
    draw.text((122, 160), subtitle, font=ImageFont.truetype(MONO, 22), fill="#c9cdc7")
    draw.text((1100, 160), left, font=ImageFont.truetype(MONO, 24), fill="#171817")
    draw.text((1100, 205), right, font=ImageFont.truetype(MONO, 24), fill="#171817")
    draw.text((1100, 740), "VIGNESHWAR / 2026", font=ImageFont.truetype(MONO, 20), fill="#171817")
    image.save(OUT / filename, "WEBP", quality=88, method=6)
