#!/usr/bin/env python3
"""og:image 기본 카드(1200×630)를 다시 만듭니다.

    python3 scripts/make-og-image.py

- 바탕: 딥네이비 #0c1a2b + 옅은 틸 글로우
- 로고: public/images/unxlab-logo-white.png (어두운 배경용 화이트 로고)
- 문구: UNXLab · Your Next Transformation
결과: public/images/og-unxlab.png
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'images' / 'og-unxlab.png'
LOGO = ROOT / 'public' / 'images' / 'unxlab-logo-white.png'
FONT_LATIN = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
FONT_LATIN_REG = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
FONT_KO = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf'

W, H = 1200, 630
NAVY = (12, 26, 43)
TEAL = (14, 111, 104)
AMBER = (242, 185, 84)
WHITE = (248, 250, 252)
SOFT = (188, 238, 237)
MUTED = (203, 214, 226)


def background():
    """딥네이비 바탕에 우측 상단 틸 글로우를 얹습니다."""
    img = Image.new('RGB', (W, H), NAVY)
    glow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(glow).ellipse([660, -360, 1500, 340], fill=150)
    glow = glow.filter(ImageFilter.GaussianBlur(170))
    tint = Image.new('RGB', (W, H), TEAL)
    img = Image.composite(tint, img, glow.point(lambda v: int(v * 0.9)))
    return img


def main():
    img = background()
    draw = ImageDraw.Draw(img)

    # 얇은 테두리 카드
    draw.rounded_rectangle([36, 36, W - 36, H - 36], radius=22, outline=(86, 115, 141), width=2)

    # 앰버 포인트 바
    draw.rounded_rectangle([84, 96, 168, 106], radius=5, fill=AMBER)

    # 로고 (화이트 워드마크, 비율 유지)
    logo = Image.open(LOGO).convert('RGBA')
    logo_w = 430
    logo_h = round(logo.height * logo_w / logo.width)
    logo = logo.resize((logo_w, logo_h), Image.LANCZOS)
    logo_layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    logo_layer.paste(logo, (84, 128), logo)
    img = Image.alpha_composite(img.convert('RGBA'), logo_layer).convert('RGB')
    draw = ImageDraw.Draw(img)

    # 슬로건
    slogan = ImageFont.truetype(FONT_LATIN, 68)
    draw.text((84, 300), 'Your Next Transformation', font=slogan, fill=WHITE)

    # 국문 보조 문구
    ko = ImageFont.truetype(FONT_KO, 34)
    draw.text((84, 408), '박상혁 연구실 · 경상국립대학교', font=ko, fill=SOFT)

    # 하단 구분선과 주소
    draw.line([(84, 512), (W - 84, 512)], fill=(86, 115, 141), width=2)
    url = ImageFont.truetype(FONT_LATIN_REG, 30)
    draw.text((84, 534), 'unxlab.org', font=url, fill=MUTED)
    note = ImageFont.truetype(FONT_KO, 26)
    label = '연구 · 교육 · 지역혁신 생태계 허브'
    draw.text((W - 84 - draw.textlength(label, font=note), 536), label, font=note, fill=MUTED)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, 'PNG', optimize=True)
    print(f'wrote {OUT.relative_to(ROOT)} · {img.size[0]}×{img.size[1]} · {OUT.stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
