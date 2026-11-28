from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = Path(__file__).resolve().parent
HTML = ROOT / "linkedin-banner-layout.html"
EXPECTED_LINE = "Daily moments that help children feel heard and families grow closer."
TARGETS = [
    (1, ROOT / "HopeHeart-LinkedIn-1128x191.png"),
    (2, ROOT / "HopeHeart-LinkedIn-2256x382.png"),
]
SAFE = {"left": 114, "right": 1014, "top": 20, "bottom": 171}
BACKGROUND = (253, 241, 222)

with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True,
        executable_path="/usr/bin/chromium",
        args=["--no-sandbox", "--disable-dev-shm-usage"],
    )
    for scale, output in TARGETS:
        page = browser.new_page(
            viewport={"width": 1128, "height": 191},
            device_scale_factor=scale,
        )
        page.goto(HTML.as_uri(), wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.wait_for_function("document.querySelector('.family-mascot').complete && document.querySelector('.family-mascot').naturalWidth > 0")
        metrics = page.evaluate("""() => {
          const rect = selector => {
            const r = document.querySelector(selector).getBoundingClientRect();
            return { left:r.left, right:r.right, top:r.top, bottom:r.bottom, width:r.width, height:r.height };
          };
          return { text: document.querySelector('.headline').textContent.trim(), headline:rect('.headline'), art:rect('.family-mascot') };
        }""")
        if metrics["text"] != EXPECTED_LINE:
            raise RuntimeError(f"Unexpected headline: {metrics['text']!r}")
        for label in ("headline", "art"):
            box = metrics[label]
            if box["left"] < SAFE["left"] or box["right"] > SAFE["right"]:
                raise RuntimeError(f"{label} falls outside horizontal safe area: {box}")
            if box["top"] < SAFE["top"] or box["bottom"] > SAFE["bottom"]:
                raise RuntimeError(f"{label} falls outside vertical safe area: {box}")
        if metrics["headline"]["right"] >= metrics["art"]["left"]:
            raise RuntimeError("Headline overlaps the illustration box")
        page.screenshot(path=str(output), full_page=False, animations="disabled")
        page.close()
        with Image.open(output) as image:
            expected = (1128 * scale, 191 * scale)
            if image.size != expected:
                raise RuntimeError(f"Unexpected export dimensions {image.size}; expected {expected}")
            if image.format != "PNG" or output.stat().st_size >= 8_000_000:
                raise RuntimeError(f"Invalid PNG or size limit exceeded: {output.stat().st_size} bytes")
            logo_zone = image.crop((0, 101 * scale, 200 * scale, 191 * scale)).convert("RGB")
            if any(pixel != BACKGROUND for pixel in logo_zone.getdata()):
                raise RuntimeError("LinkedIn lower-left logo overlap zone is not plain background")
        print(f"{output.name}: {expected[0]}x{expected[1]}, {output.stat().st_size} bytes, safe zones verified")
        print(f"  headline={metrics['headline']}; illustration={metrics['art']}")
    browser.close()
