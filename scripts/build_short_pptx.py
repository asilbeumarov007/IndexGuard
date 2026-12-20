import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from lxml import etree

# Reference Palette (Deep Navy / Cobalt / Clean White / Emerald / Red / Amber)
NAVY = RGBColor(0x0F, 0x1A, 0x38)
NAVY_CARD = RGBColor(0x19, 0x29, 0x54)
NAVY_BORDER = RGBColor(0x28, 0x3E, 0x7A)
LIGHT_BG = RGBColor(0xF7, 0xF9, 0xFC)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_BORDER = RGBColor(0xE2, 0xE8, 0xF0)
COBALT = RGBColor(0x2D, 0x5B, 0xFF)
COBALT_SOFT = RGBColor(0x6E, 0x90, 0xFF)
GREEN = RGBColor(0x10, 0x96, 0x6B)
GREEN_BRIGHT = RGBColor(0x10, 0xB9, 0x81)
RED = RGBColor(0xE5, 0x48, 0x4D)
RED_BG = RGBColor(0xFE, 0xF2, 0xF2)
RED_BORDER = RGBColor(0xE5, 0x73, 0x77)
AMBER = RGBColor(0xC4, 0x84, 0x26)
TEXT_DARK = RGBColor(0x0F, 0x1A, 0x38)
TEXT_MUTED_LIGHT = RGBColor(0x52, 0x60, 0x7A)
TEXT_MUTED_DARK = RGBColor(0x94, 0xA3, 0xC4)

FONT = "Segoe UI"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank = prs.slide_layouts[6]


def set_bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def set_shape_alpha(shape, alpha_pct):
    """Apply OOXML alpha transparency (0-100, e.g. 68 = 68% opaque)."""
    ns = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main"}
    srgb = shape._element.find(".//a:solidFill/a:srgbClr", namespaces=ns)
    if srgb is not None:
        existing = srgb.find("a:alpha", namespaces=ns)
        if existing is not None:
            srgb.remove(existing)
        alpha = etree.SubElement(srgb, "{http://schemas.openxmlformats.org/drawingml/2006/main}alpha")
        alpha.set("val", str(int(alpha_pct * 1000)))


def rrect(slide, x, y, w, h, fill, border=None, bpt=1.0, radius=0.07):
    s = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    s.adjustments[0] = radius
    s.fill.solid()
    s.fill.fore_color.rgb = fill
    if border:
        s.line.color.rgb = border
        s.line.width = Pt(bpt)
    else:
        s.line.fill.background()
    return s


def circle(slide, x, y, d, fill, alpha_pct=None):
    s = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(d), Inches(d))
    s.fill.solid()
    s.fill.fore_color.rgb = fill
    s.line.fill.background()
    if alpha_pct is not None:
        try:
            set_shape_alpha(s, alpha_pct)
        except Exception:
            pass
    return s


def text_box(slide, x, y, w, h, runs, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, ls=1.15):
    """runs: list of (text, size, color, bold) OR single tuple."""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = Pt(2)
    tf.margin_right = Pt(2)
    tf.margin_top = Pt(2)
    tf.margin_bottom = Pt(2)
    p = tf.paragraphs[0]
    p.alignment = align
    p.line_spacing = ls
    for item in runs:
        t, sz, col, bld = item
        r = p.add_run()
        r.text = t
        r.font.name = FONT
        r.font.size = Pt(sz)
        r.font.color.rgb = col
        r.font.bold = bld
    return tb


def eyebrow(slide, text, color=COBALT):
    text_box(slide, 0.85, 0.72, 9.0, 0.34, [(text.upper(), 11.5, color, True)])


def footer(slide, num, dark=True):
    col_l = COBALT_SOFT if dark else COBALT
    col_r = TEXT_MUTED_DARK if dark else TEXT_MUTED_LIGHT
    text_box(slide, 0.85, 6.72, 4.0, 0.32, [("INDEXGUARD", 11.5, col_l, True)])
    text_box(slide, 11.5, 6.72, 0.98, 0.32, [(str(num), 11.5, col_r, False)], align=PP_ALIGN.RIGHT)


# ============================================================
# SLIDE 1: DARK NAVY HERO WITH 3-CIRCLE VENN
# ============================================================
s1 = prs.slides.add_slide(blank)
set_bg(s1, NAVY)

eyebrow(s1, "OPEN DATA CHALLENGE 2026  ·  BIZNES SEKTORI", COBALT_SOFT)
text_box(s1, 0.82, 2.02, 7.2, 1.35, [("INDEXGUARD", 64, WHITE, True)], ls=1.0)
text_box(
    s1, 0.85, 3.45, 7.0, 1.35,
    [
        ("Shartnomangizni shunchaki tuzmang.\n", 26, WHITE, True),
        ("Himoyalang.", 26, COBALT_SOFT, True),
    ],
    ls=1.22,
)
text_box(
    s1, 0.85, 4.92, 6.6, 0.45,
    [("Jonli cbu.uz kursi. Rasmiy stat.uz INI. Kriptografik isbot.", 13.5, TEXT_MUTED_DARK, False)],
)

# Right overlapping 3 circles motif
circle(s1, 7.85, 1.55, 2.95, COBALT, alpha_pct=82)
circle(s1, 9.55, 1.55, 2.95, AMBER, alpha_pct=74)
circle(s1, 8.70, 3.05, 2.95, GREEN, alpha_pct=78)


# ============================================================
# SLIDE 2: DARK NAVY PROBLEM — "TASAVVUR QILING."
# ============================================================
s2 = prs.slides.add_slide(blank)
set_bg(s2, NAVY)

eyebrow(s2, "01 · MUAMMO", COBALT_SOFT)
text_box(s2, 0.85, 1.12, 11.0, 0.82, [("Tasavvur qiling.", 40, WHITE, True)])

cards2 = [
    ("1 mlrd", "so‘mlik B2B shartnoma\n(to‘lov faqat so‘mda)"),
    ("60%", "tannarx CNY / USD da\n(importga bog‘langan)"),
    ("0 ta", "kontragent ishonadigan\nrasmiy indeksatsiya hujjati"),
]
for i, (num, sub) in enumerate(cards2):
    cx = 0.85 + i * 3.98
    rrect(s2, cx, 2.15, 3.68, 2.02, NAVY_CARD, radius=0.09)
    text_box(s2, cx + 0.32, 2.42, 3.05, 0.82, [(num, 48, WHITE, True)])
    text_box(s2, cx + 0.32, 3.28, 3.05, 0.72, [(sub, 14.5, TEXT_MUTED_DARK, False)], ls=1.22)

# Pill strip
text_box(s2, 0.85, 4.56, 1.3, 0.44, [("Odatda:", 13.5, TEXT_MUTED_DARK, False)], valign=MSO_ANCHOR.MIDDLE)
px = 2.0
for label in ["Excel", "Telegram", "Og‘zaki", "AI Chat"]:
    pw = max(1.35, len(label) * 0.145 + 0.55)
    rrect(s2, px, 4.54, pw, 0.48, NAVY_CARD, border=COBALT, bpt=1.2, radius=0.48)
    text_box(s2, px, 4.54, pw, 0.48, [(label, 12.5, WHITE, False)], align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    px += pw + 0.2

text_box(
    s2, 0.85, 5.42, 11.5, 0.78,
    [
        ("Hisob — juda ko‘p. ", 30, WHITE, True),
        ("Ishonch — yo‘q.", 30, RED, True),
    ],
)
footer(s2, 2, dark=True)


# ============================================================
# SLIDE 3: LIGHT GAP — CHATGPT vs BO'SHLIQ vs INDEXGUARD
# ============================================================
s3 = prs.slides.add_slide(blank)
set_bg(s3, LIGHT_BG)

eyebrow(s3, "01 · MUAMMO", COBALT)
text_box(s3, 0.85, 1.15, 11.6, 0.55, [("Muammo AI yo‘qligida emas.", 24, TEXT_MUTED_LIGHT, False)])
text_box(
    s3, 0.85, 1.68, 11.6, 0.85,
    [
        ("AI javobini ", 38, TEXT_DARK, True),
        ("isbotlab", 38, COBALT, True),
        (" bo‘lmasligida.", 38, TEXT_DARK, True),
    ],
)

blocks3 = [
    ("ChatGPT / AI", "Matn yozadi, tahrirlanadi", COBALT, None, WHITE, RGBColor(0xDB, 0xE6, 0xFF)),
    ("Bo‘shliq", "Kontragent ishonmaydi", RED_BG, RED_BORDER, TEXT_DARK, TEXT_MUTED_LIGHT),
    ("IndexGuard", "cbu.uz + HMAC-SHA256", GREEN, None, WHITE, RGBColor(0xD1, 0xFA, 0xE5)),
]
for i, (t, s, bgc, brd, tc, sc) in enumerate(blocks3):
    bx = 0.85 + i * 3.98
    rrect(s3, bx, 2.95, 3.68, 1.45, bgc, border=brd, bpt=1.5 if brd else 0, radius=0.12)
    text_box(s3, bx + 0.34, 3.22, 3.0, 0.48, [(t, 24, tc, True)])
    text_box(s3, bx + 0.34, 3.74, 3.0, 0.42, [(s, 14, sc, False)])

text_box(
    s3, 0.85, 4.92, 11.5, 0.6,
    [("Kontragent so‘zga emas — kriptografik tasdiqlangan raqamga ishonadi.", 20, TEXT_DARK, True)],
)
footer(s3, 3, dark=False)


# ============================================================
# SLIDE 4: DARK NAVY MATH SHOCK
# ============================================================
s4 = prs.slides.add_slide(blank)
set_bg(s4, NAVY)

eyebrow(s4, "02 · YECHIM · JONLI HISOB", COBALT_SOFT)
text_box(s4, 0.85, 1.15, 11.6, 0.80, [("Valyuta va INI o‘sdi — marja yarmiga qisqardi.", 32, WHITE, True)])

# Left metric card
rrect(s4, 0.85, 2.25, 5.15, 1.98, NAVY_CARD, radius=0.09)
text_box(s4, 1.25, 2.55, 4.4, 0.88, [("+180 mln", 50, GREEN_BRIGHT, True)])
text_box(s4, 1.25, 3.48, 4.4, 0.45, [("Boshlang‘ich foyda  ·  18% marja", 14.5, TEXT_MUTED_DARK, False)])

# Center arrow
arr4 = s4.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(6.28), Inches(3.02), Inches(0.76), Inches(0.42))
arr4.fill.solid(); arr4.fill.fore_color.rgb = COBALT_SOFT; arr4.line.fill.background()

# Right metric card
rrect(s4, 7.33, 2.25, 5.15, 1.98, NAVY_CARD, radius=0.09)
text_box(s4, 7.73, 2.55, 4.4, 0.88, [("+72 mln", 50, RED, True)])
text_box(s4, 7.73, 3.48, 4.4, 0.45, [("Real qolgan foyda  ·  cbu.uz + stat.uz", 14.5, TEXT_MUTED_DARK, False)])

# Bottom 2 small info cards
rrect(s4, 0.85, 4.55, 5.65, 1.18, NAVY_CARD, radius=0.1)
text_box(s4, 1.20, 4.78, 5.0, 0.30, [("Rasmiy valyuta manbasi", 12, TEXT_MUTED_DARK, False)])
text_box(s4, 1.20, 5.08, 5.0, 0.42, [("cbu.uz Arxiv  →  Jonli API", 20, WHITE, True)])

rrect(s4, 6.83, 4.55, 5.65, 1.18, NAVY_CARD, radius=0.1)
text_box(s4, 7.18, 4.78, 5.0, 0.30, [("Rasmiy inflyatsiya indeksi", 12, TEXT_MUTED_DARK, False)])
text_box(s4, 7.18, 5.08, 5.0, 0.42, [("siat.stat.uz yillik INI: 9.8%", 20, WHITE, True)])

text_box(s4, 0.85, 5.95, 11.6, 0.35, [("1 mlrd so‘mlik shartnoma misoli (60% CNY / 40% UZS). Aniq kurslar jonli API’dan olinadi.", 11.5, TEXT_MUTED_DARK, False)])
footer(s4, 4, dark=True)


# ============================================================
# SLIDE 5: LIGHT 4-STEP FLOW
# ============================================================
s5 = prs.slides.add_slide(blank)
set_bg(s5, LIGHT_BG)

eyebrow(s5, "02 · YECHIM", COBALT)
text_box(
    s5, 0.85, 1.18, 11.5, 1.55,
    [
        ("Ochiq ma’lumotdan — ", 40, TEXT_DARK, True),
        ("isbotga.\n", 40, COBALT, True),
        ("Isbotdan — ", 40, TEXT_DARK, True),
        ("kelishuvga.", 40, COBALT, True),
    ],
    ls=1.18,
)
text_box(s5, 0.85, 2.86, 11.0, 0.45, [("IndexGuard UZ — B2B shartnomalar uchun verifikatsiya qalqoni.", 16.5, TEXT_MUTED_LIGHT, False)])

steps5 = [
    ("1", "Shartnoma", "Summa, sana,\nmarja kiritiladi", False),
    ("2", "cbu.uz + stat.uz", "Arxiv va jonli kurs\navtomatik olinadi", False),
    ("3", "HMAC-SHA256", "Natija kriptografik\nimzolanadi", False),
    ("4", "/verify", "1 harf o‘zgarsa\nsoxtalik fosh!", True),
]
for i, (n, t, d, active) in enumerate(steps5):
    sx = 0.85 + i * 3.02
    rrect(s5, sx, 3.68, 2.55, 1.85, COBALT if active else WHITE, border=None if active else LIGHT_BORDER, bpt=1.0, radius=0.1)
    text_box(s5, sx + 0.28, 3.92, 2.0, 0.42, [(n, 22, WHITE if active else COBALT, True)])
    text_box(s5, sx + 0.28, 4.38, 2.0, 0.40, [(t, 17, WHITE if active else TEXT_DARK, True)])
    text_box(s5, sx + 0.28, 4.82, 2.0, 0.56, [(d, 11.5, RGBColor(0xDB, 0xE6, 0xFF) if active else TEXT_MUTED_LIGHT, False)], ls=1.2)
    if i < 3:
        arr = s5.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(sx + 2.66), Inches(4.50), Inches(0.25), Inches(0.20))
        arr.fill.solid(); arr.fill.fore_color.rgb = COBALT; arr.line.fill.background()

footer(s5, 5, dark=False)


# ============================================================
# SLIDE 6: LIGHT 3-ELEMENT VENN
# ============================================================
s6 = prs.slides.add_slide(blank)
set_bg(s6, LIGHT_BG)

eyebrow(s6, "03 · ARXITEKTURA", COBALT)
text_box(s6, 0.85, 1.15, 11.6, 0.80, [("Uch element — bitta qalqon.", 38, TEXT_DARK, True)])

# Left 3-circle Venn
circle(s6, 0.95, 2.15, 2.65, COBALT, alpha_pct=34)
circle(s6, 2.60, 2.15, 2.65, AMBER, alpha_pct=36)
circle(s6, 1.78, 3.55, 2.65, GREEN, alpha_pct=34)
text_box(s6, 1.25, 2.85, 1.3, 0.35, [("cbu.uz", 14, TEXT_DARK, True)], align=PP_ALIGN.CENTER)
text_box(s6, 3.65, 2.85, 1.3, 0.35, [("stat.uz", 14, TEXT_DARK, True)], align=PP_ALIGN.CENTER)
text_box(s6, 2.45, 5.25, 1.3, 0.35, [("HMAC", 14, TEXT_DARK, True)], align=PP_ALIGN.CENTER)
text_box(s6, 2.25, 3.82, 1.7, 0.38, [("IndexGuard", 14.5, NAVY, True)], align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

# Right 3 legend rows + blue result pill
items6 = [
    (COBALT, "Jonli va Arxiv CBU API", "USD, CNY, EUR, TRY, RUB — /json/all/YYYY-MM-DD/"),
    (AMBER, "Rasmiy Stat.uz INI (9.8%)", "siat.stat.uz va data.egov.uz inflyatsiya indeksi"),
    (GREEN, "Tamper-proof /verify portali", "Node crypto HMAC-SHA256 + timingSafeEqual"),
]
for i, (dot, heading, desc) in enumerate(items6):
    iy = 2.52 + i * 0.96
    circle(s6, 6.0, iy + 0.08, 0.24, dot)
    text_box(s6, 6.42, iy, 6.0, 0.36, [(heading, 19, TEXT_DARK, True)])
    text_box(s6, 6.42, iy + 0.36, 6.0, 0.34, [(desc, 13.5, TEXT_MUTED_LIGHT, False)])

rrect(s6, 6.0, 5.42, 6.45, 0.72, COBALT, radius=0.18)
text_box(s6, 6.32, 5.44, 5.9, 0.68, [("= Soxtalashtirib bo‘lmaydigan B2B dalolatnoma", 17.5, WHITE, True)], valign=MSO_ANCHOR.MIDDLE)

footer(s6, 6, dark=False)


# ============================================================
# SLIDE 7: DARK NAVY VISION & CLOSING
# ============================================================
s7 = prs.slides.add_slide(blank)
set_bg(s7, NAVY)

eyebrow(s7, "VISION · JONLI DEMO", COBALT_SOFT)
text_box(
    s7, 0.85, 1.35, 11.6, 1.15,
    [
        ("Narxni oshirishdan oldin — ", 42, WHITE, True),
        ("isbotlang.", 42, COBALT_SOFT, True),
    ],
)
text_box(s7, 0.85, 2.52, 10.6, 0.48, [("O‘zbekiston B2B shartnomalari uchun ochiq ma’lumotlarga tayangan ishonch standarti.", 17, TEXT_MUTED_DARK, False)])

closing = [
    ("Excel’da", "Taxmin qilasiz", False),
    ("AI’dan", "So‘raysiz", False),
    ("IndexGuard’da", "Isbotlaysiz", True),
]
for i, (top, big, is_blue) in enumerate(closing):
    bx = 0.85 + i * 3.98
    rrect(s7, bx, 3.45, 3.68, 1.48, COBALT if is_blue else NAVY_CARD, radius=0.1)
    text_box(s7, bx + 0.34, 3.74, 3.0, 0.34, [(top, 13.5, RGBColor(0xDB, 0xE6, 0xFF) if is_blue else TEXT_MUTED_DARK, False)])
    text_box(s7, bx + 0.34, 4.10, 3.0, 0.54, [(big, 25 if not is_blue else 28, WHITE, True)])

text_box(
    s7, 0.85, 5.45, 11.5, 0.45,
    [
        ("E’tiboringiz uchun rahmat!   ·   ", 14.5, TEXT_MUTED_DARK, False),
        ("https://index-guard-delta.vercel.app/indeksatsiya", 14.5, COBALT_SOFT, True),
    ],
)
footer(s7, 7, dark=True)

out_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "IndexGuard_Taqdimot_Qisqa.pptx")
prs.save(out_path)
print("SHORT_PPTX_SAVED:", out_path, "SIZE:", os.path.getsize(out_path))
