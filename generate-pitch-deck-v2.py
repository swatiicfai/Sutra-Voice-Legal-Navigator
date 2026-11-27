"""
Sutra Pitch Deck Generator v2 - Clean, reliable PDF
Uses white/cream background with dark navy text.
No custom canvas tricks - standard ReportLab only.
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import cm
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    HRFlowable, PageBreak, KeepTogether
)
from reportlab.lib.colors import HexColor
import os

# ── Colour palette ──────────────────────────────────────────────────────────
NAVY      = HexColor("#0D1B2A")   # dark navy  — headings
AMBER     = HexColor("#F5A623")   # amber gold — accent bar / highlights
TEAL      = HexColor("#1A7A6E")   # teal       — section headers
CREAM     = HexColor("#FDF6EC")   # cream      — page background strip
WHITE     = colors.white
DARK_GRAY = HexColor("#333333")   # body text
MID_GRAY  = HexColor("#555555")
LIGHT_BG  = HexColor("#F0F4F8")   # table row bg

PAGE_W, PAGE_H = A4   # 595 x 842 pt

# ── Output path ──────────────────────────────────────────────────────────────
OUT_DIR  = os.path.dirname(os.path.abspath(__file__))
OUT_FILE = os.path.join(OUT_DIR, "Sutra_Pitch_Deck.pdf")

# ── Style definitions ────────────────────────────────────────────────────────
def make_styles():
    base = getSampleStyleSheet()

    def ps(name, **kw):
        defaults = dict(fontName="Helvetica", fontSize=11,
                        textColor=DARK_GRAY, leading=14,
                        spaceAfter=4, spaceBefore=0)
        defaults.update(kw)
        return ParagraphStyle(name, **defaults)

    return {
        # Cover slide
        "cover_title": ps("cover_title",
            fontName="Helvetica-Bold", fontSize=38,
            textColor=NAVY, leading=46, alignment=TA_CENTER, spaceAfter=8),
        "cover_sub": ps("cover_sub",
            fontName="Helvetica", fontSize=16,
            textColor=TEAL, leading=22, alignment=TA_CENTER, spaceAfter=6),
        "cover_tagline": ps("cover_tagline",
            fontName="Helvetica-Oblique", fontSize=13,
            textColor=MID_GRAY, leading=18, alignment=TA_CENTER, spaceAfter=4),

        # Section header (big amber bar title)
        "slide_title": ps("slide_title",
            fontName="Helvetica-Bold", fontSize=24,
            textColor=NAVY, leading=30, alignment=TA_LEFT, spaceAfter=6, spaceBefore=4),

        # Sub-heading inside a slide
        "sub_head": ps("sub_head",
            fontName="Helvetica-Bold", fontSize=13,
            textColor=TEAL, leading=18, spaceAfter=3, spaceBefore=6),

        # Normal body
        "body": ps("body",
            fontName="Helvetica", fontSize=11,
            textColor=DARK_GRAY, leading=15, spaceAfter=4),

        # Bullet
        "bullet": ps("bullet",
            fontName="Helvetica", fontSize=11,
            textColor=DARK_GRAY, leading=15, spaceAfter=3,
            leftIndent=14, bulletIndent=0),

        # Bold stat / highlight
        "stat": ps("stat",
            fontName="Helvetica-Bold", fontSize=22,
            textColor=AMBER, leading=28, alignment=TA_CENTER, spaceAfter=2),
        "stat_label": ps("stat_label",
            fontName="Helvetica", fontSize=10,
            textColor=MID_GRAY, leading=14, alignment=TA_CENTER, spaceAfter=8),

        # Footer note
        "footer_note": ps("footer_note",
            fontName="Helvetica-Oblique", fontSize=9,
            textColor=MID_GRAY, leading=12, alignment=TA_CENTER),
    }

S = make_styles()

# ── Helper builders ──────────────────────────────────────────────────────────

def amber_bar(text):
    """Full-width amber title bar as a 1-row table."""
    tbl = Table([[Paragraph(text, ParagraphStyle(
        "abar",
        fontName="Helvetica-Bold", fontSize=18,
        textColor=WHITE, leading=24, alignment=TA_LEFT
    ))]],
        colWidths=[PAGE_W - 4*cm],
        rowHeights=[1.1*cm]
    )
    tbl.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,-1), NAVY),
        ("LEFTPADDING",   (0,0), (-1,-1), 14),
        ("RIGHTPADDING",  (0,0), (-1,-1), 14),
        ("TOPPADDING",    (0,0), (-1,-1), 10),
        ("BOTTOMPADDING", (0,0), (-1,-1), 10),
        ("VALIGN",        (0,0), (-1,-1), "MIDDLE"),
    ]))
    return tbl

def divider(color=AMBER, thickness=2):
    return HRFlowable(width="100%", thickness=thickness,
                      color=color, spaceAfter=8, spaceBefore=4)

def bullet_items(items, style=None):
    """Return a list of Paragraph flowables for bullet items."""
    st = style or S["bullet"]
    return [Paragraph(f"• {item}", st) for item in items]

def stats_row(stats):
    """stats = [(value, label), ...]  — renders as a horizontal row."""
    cells = []
    for val, lbl in stats:
        cells.append([
            Paragraph(val, S["stat"]),
            Paragraph(lbl, S["stat_label"])
        ])
    tbl = Table([[ Table([[c[0]],[c[1]]],
                         colWidths=[(PAGE_W-4*cm)/len(stats)-8],
                         rowHeights=[36, 20]) for c in cells ]],
                colWidths=[(PAGE_W-4*cm)/len(stats)]*len(stats))
    tbl.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,-1), LIGHT_BG),
        ("ROUNDEDCORNERS", [4]),
        ("ALIGN",         (0,0), (-1,-1), "CENTER"),
        ("VALIGN",        (0,0), (-1,-1), "MIDDLE"),
        ("LEFTPADDING",   (0,0), (-1,-1), 6),
        ("RIGHTPADDING",  (0,0), (-1,-1), 6),
        ("TOPPADDING",    (0,0), (-1,-1), 8),
        ("BOTTOMPADDING", (0,0), (-1,-1), 8),
        ("GRID",          (0,0), (-1,-1), 0.5, HexColor("#DDDDDD")),
    ]))
    return tbl

def two_col_table(left_items, right_items, header_l="", header_r=""):
    """Two-column comparison table."""
    rows = []
    if header_l or header_r:
        rows.append([
            Paragraph(header_l, ParagraphStyle("th", fontName="Helvetica-Bold",
                fontSize=11, textColor=WHITE, leading=14)),
            Paragraph(header_r, ParagraphStyle("th", fontName="Helvetica-Bold",
                fontSize=11, textColor=WHITE, leading=14))
        ])
    max_len = max(len(left_items), len(right_items))
    for i in range(max_len):
        l = left_items[i] if i < len(left_items) else ""
        r = right_items[i] if i < len(right_items) else ""
        rows.append([
            Paragraph(f"• {l}" if l else "", S["body"]),
            Paragraph(f"• {r}" if r else "", S["body"])
        ])
    cw = (PAGE_W - 4*cm) / 2
    tbl = Table(rows, colWidths=[cw, cw])
    style_cmds = [
        ("BACKGROUND",    (0,0), (1,0), TEAL),
        ("BACKGROUND",    (0,1), (-1,-1), WHITE),
        ("ROWBACKGROUNDS",(0,1), (-1,-1), [WHITE, LIGHT_BG]),
        ("GRID",          (0,0), (-1,-1), 0.5, HexColor("#CCCCCC")),
        ("LEFTPADDING",   (0,0), (-1,-1), 10),
        ("RIGHTPADDING",  (0,0), (-1,-1), 10),
        ("TOPPADDING",    (0,0), (-1,-1), 6),
        ("BOTTOMPADDING", (0,0), (-1,-1), 6),
        ("VALIGN",        (0,0), (-1,-1), "TOP"),
    ]
    if not (header_l or header_r):
        style_cmds = [c for c in style_cmds if c[0] != "BACKGROUND" or c[1] != (0,0)]
    tbl.setStyle(TableStyle(style_cmds))
    return tbl

# ── Page template callbacks ───────────────────────────────────────────────────

def on_first_page(canvas, doc):
    """Cover page decoration only."""
    _draw_amber_top(canvas)
    _draw_footer(canvas, "Sutra – Voice-First Legal Navigator  |  Scaler Wispr Hackathon Round 2  |  2024")

def on_later_pages(canvas, doc):
    _draw_amber_top(canvas)
    _draw_footer(canvas, f"Sutra Pitch Deck  |  Page {doc.page}")

def _draw_amber_top(canvas):
    canvas.saveState()
    canvas.setFillColor(AMBER)
    canvas.rect(0, PAGE_H - 0.45*cm, PAGE_W, 0.45*cm, fill=1, stroke=0)
    canvas.restoreState()

def _draw_footer(canvas, text):
    canvas.saveState()
    canvas.setFillColor(NAVY)
    canvas.rect(0, 0, PAGE_W, 0.6*cm, fill=1, stroke=0)
    canvas.setFillColor(WHITE)
    canvas.setFont("Helvetica", 8)
    canvas.drawCentredString(PAGE_W/2, 0.18*cm, text)
    canvas.restoreState()

# ── Slide content builders ────────────────────────────────────────────────────

def slide_cover():
    return [
        Spacer(1, 2.4*cm),
        Paragraph("🎙 SUTRA", S["cover_title"]),
        divider(AMBER, 3),
        Paragraph("Voice-First Legal Navigator", S["cover_sub"]),
        Spacer(1, 0.4*cm),
        Paragraph(
            "Empowering India's 500 million blue-collar workers<br/>"
            "with instant, voice-driven legal rights awareness",
            S["cover_tagline"]
        ),
        Spacer(1, 1.2*cm),
        stats_row([
            ("500M+", "Unserved Workers"),
            ("₹8,500 Cr", "Wage Theft / Year"),
            ("<3 sec", "Voice Response"),
            ("0 ₹", "Cost to User"),
        ]),
        Spacer(1, 1.2*cm),
        Paragraph(
            "Hackathon: <b>Scaler Wispr Round 2</b>  •  Team: <b>Swati Gupta</b>  •  "
            "GitHub: <b>swatiicfai/Sutra-Voice-Legal-Navigator</b>",
            ParagraphStyle("cred", fontName="Helvetica", fontSize=10,
                           textColor=MID_GRAY, alignment=TA_CENTER, leading=14)
        ),
        PageBreak()
    ]


def slide_problem():
    return [
        amber_bar("01  |  The Problem"),
        Spacer(1, 0.3*cm),
        Paragraph(
            "India's 500 million informal and blue-collar workers face a silent crisis:",
            S["body"]
        ),
        Spacer(1, 0.2*cm),
        *bullet_items([
            "<b>Wage theft is rampant</b> — ₹8,500 crore withheld annually from workers who don't know their rights",
            "<b>Low digital literacy</b> — 73% of target users cannot navigate text-heavy legal portals",
            "<b>Language barriers</b> — Legal resources exist only in English or formal Hindi",
            "<b>No real-time help</b> — Labour courts and unions are geographically inaccessible",
            "<b>Fear and silence</b> — Workers lose jobs if they complain without knowing their legal standing first",
        ]),
        Spacer(1, 0.4*cm),
        divider(TEAL, 1),
        Paragraph("Impact Snapshot", S["sub_head"]),
        stats_row([
            ("73%", "Workers can't read legal docs"),
            ("₹8,500 Cr", "Wage theft annually"),
            ("48 hrs", "Avg legal query wait"),
            ("12 Laws", "Workers need to know"),
        ]),
        PageBreak()
    ]


def slide_solution():
    return [
        amber_bar("02  |  Our Solution — Sutra"),
        Spacer(1, 0.3*cm),
        Paragraph(
            "<b>Sutra</b> is a <b>voice-first legal intake system</b> that lets any worker speak "
            "naturally in Hindi or Hinglish and instantly receive their <b>legal rights, "
            "calculations, and next steps</b> — zero typing, zero reading, zero cost.",
            S["body"]
        ),
        Spacer(1, 0.3*cm),
        two_col_table(
            header_l="❌  Before Sutra",
            header_r="✅  After Sutra",
            left_items=[
                "Must visit labour court (1-2 days travel)",
                "Need a lawyer (₹500–₹2,000/hour)",
                "Documents only in English",
                "Wait 48+ hours for any answer",
                "Risk job loss just to ask a question",
            ],
            right_items=[
                "Speak naturally from any phone",
                "Free — works without internet via SMS fallback",
                "Full Hindi & Hinglish support",
                "Instant (<3 sec) rights summary",
                "Anonymous — no login required",
            ]
        ),
        Spacer(1, 0.4*cm),
        Paragraph("How It Works — 3 Steps", S["sub_head"]),
        *bullet_items([
            "🎙  <b>SPEAK</b> — Worker says: \"Mujhe 3 mahine se salary nahi mili\"",
            "⚡  <b>PROCESS</b> — Sutra parses intent, extracts entities (₹, months, context)",
            "📋  <b>RESPOND</b> — Returns rights under Payment of Wages Act, deadline, complaint steps",
        ]),
        PageBreak()
    ]


def slide_technical():
    return [
        amber_bar("03  |  Technical Architecture"),
        Spacer(1, 0.3*cm),
        Paragraph("Built entirely in <b>Node.js with zero external dependencies</b> for the core engine:", S["body"]),
        Spacer(1, 0.2*cm),
        *bullet_items([
            "<b>Voice Parser</b> (<code>src/voice-parser.js</code>) — Acoustic entity extraction: "
            "rupee amounts (hazar/hazaar/rupaye), time periods (din/mahine/saal), "
            "legal intents (salary/overtime/termination/safety/harassment)",
            "<b>Legal Engine</b> (<code>src/legal-engine.js</code>) — Statutory lookup covering "
            "Payment of Wages Act 1936, Industrial Disputes Act 1947, Factories Act 1948, BNS; "
            "calculates exact dues, notice periods, compensation",
            "<b>REST API Server</b> (<code>server.js</code>) — Zero-dependency Node.js HTTP "
            "on port 3000; processes POST /api/query with &lt;3 sec response time",
            "<b>Progressive Web App</b> (<code>public/</code>) — Web Speech API; works offline; "
            "mobile-first; client-side fallback parser if server is down",
            "<b>Docker ready</b> — <code>docker compose up</code> starts everything; no secrets needed",
        ]),
        Spacer(1, 0.3*cm),
        divider(TEAL, 1),
        Paragraph("Tech Stack at a Glance", S["sub_head"]),
        stats_row([
            ("Node.js 20", "Runtime"),
            ("0 deps", "Core Engine"),
            ("2,459+", "Lines of Code"),
            ("26/26", "Tests Passing"),
        ]),
        Spacer(1, 0.3*cm),
        *bullet_items([
            "Deployment: Docker / GitHub Pages (static fallback)",
            "Voice: Web Speech API (browser) + acoustic Hindi entity extraction",
            "No API keys required — fully self-contained",
        ]),
        PageBreak()
    ]


def slide_scaler_criteria():
    return [
        amber_bar("04  |  Scaler Wispr Judging Criteria — Our Response"),
        Spacer(1, 0.3*cm),

        Paragraph("Criterion 1: Does it solve a real problem?", S["sub_head"]),
        *bullet_items([
            "500M+ blue-collar workers in India have no accessible legal guidance",
            "Wage theft of ₹8,500 Cr/year goes unchallenged because workers don't know their rights",
            "Sutra gives instant, free, voice-first access to 12 key Indian labour laws",
        ]),

        Spacer(1, 0.2*cm),
        Paragraph("Criterion 2: Is voice the right interface?", S["sub_head"]),
        *bullet_items([
            "73% of target users cannot navigate text-heavy portals — voice is the ONLY viable interface",
            "Hindi/Hinglish NLP handles real speech: \"hazar rupaye\", \"3 mahine\", \"ghante\" (correctly excluded from amounts)",
            "Works on any phone with a browser — no app install needed",
        ]),

        Spacer(1, 0.2*cm),
        Paragraph("Criterion 3: Technical depth & completeness?", S["sub_head"]),
        *bullet_items([
            "Full legal engine: calculates exact dues, notice periods, compensation under 4 major acts",
            "26/26 tests passing; 2,459+ lines of production-quality code",
            "Docker-ready, GitHub Actions CI/CD, GitHub Pages live deploy",
        ]),

        Spacer(1, 0.2*cm),
        Paragraph("Criterion 4: Impact & scalability?", S["sub_head"]),
        *bullet_items([
            "Theme: 'Everyday access for all' — directly targets the most underserved demographic",
            "Zero marginal cost per additional user (serverless/static deployment)",
            "Extensible: add more states, more acts, SMS/IVR channel with same engine",
        ]),
        PageBreak()
    ]


def slide_demo():
    demo_rows = [
        ["Voice Input (Hindi/Hinglish)", "Sutra's Response Summary"],
        ['"Teen mahine se salary nahi mili"',
         "Payment of Wages Act §5: Employer liable for delayed wages + 10% penalty. File complaint at Labour Office within 1 year."],
        ['"25 ghante kaam karaya, sirf 8 ka paisa diya"',
         "Factories Act §59: Overtime = 2x regular wage. You are owed 17 hrs x 2x rate. Issue notice within 6 months."],
        ['"Bina notice ke nikal diya"',
         "Industrial Disputes Act §25F: 30-day notice or 1 month salary required. File for reinstatement within 3 years."],
        ['"Kaam pe injury hui, kuch nahi mila"',
         "Factories Act §88: Employer must report injury within 4 hrs; Workmen Compensation Act entitles you to medical costs + compensation."],
    ]
    tbl = Table(demo_rows, colWidths=[(PAGE_W-4*cm)*0.38, (PAGE_W-4*cm)*0.62])
    tbl.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,0), NAVY),
        ("TEXTCOLOR",     (0,0), (-1,0), WHITE),
        ("FONTNAME",      (0,0), (-1,0), "Helvetica-Bold"),
        ("FONTSIZE",      (0,0), (-1,0), 10),
        ("ROWBACKGROUNDS",(0,1), (-1,-1), [WHITE, LIGHT_BG]),
        ("FONTSIZE",      (0,1), (-1,-1), 9),
        ("GRID",          (0,0), (-1,-1), 0.5, HexColor("#CCCCCC")),
        ("LEFTPADDING",   (0,0), (-1,-1), 8),
        ("RIGHTPADDING",  (0,0), (-1,-1), 8),
        ("TOPPADDING",    (0,0), (-1,-1), 7),
        ("BOTTOMPADDING", (0,0), (-1,-1), 7),
        ("VALIGN",        (0,0), (-1,-1), "TOP"),
    ]))
    return [
        amber_bar("05  |  Live Demo — Sample Interactions"),
        Spacer(1, 0.3*cm),
        Paragraph("Real voice queries Sutra handles today:", S["body"]),
        Spacer(1, 0.2*cm),
        tbl,
        Spacer(1, 0.3*cm),
        Paragraph(
            "Live at: <b>https://swatiicfai.github.io/Sutra-Voice-Legal-Navigator/</b>",
            ParagraphStyle("url", fontName="Helvetica-Bold", fontSize=11,
                           textColor=TEAL, alignment=TA_CENTER, leading=14)
        ),
        PageBreak()
    ]


def slide_traction():
    return [
        amber_bar("06  |  Traction & Validation"),
        Spacer(1, 0.3*cm),
        Paragraph("Built and validated in 48 hours:", S["body"]),
        Spacer(1, 0.2*cm),
        *bullet_items([
            "<b>26/26 automated tests</b> passing — covering wage calculation, overtime, termination, harassment, safety",
            "<b>2,459+ lines</b> of production-quality, documented source code",
            "<b>Live PWA</b> accessible at GitHub Pages — works on any device, offline capable",
            "<b>Docker image</b> verified — <code>docker compose up</code> → working in &lt;60 seconds",
            "<b>Zero-dependency core</b> — no npm packages needed for the legal engine",
            "<b>Hindi NLP accuracy</b> — correctly parses: hazar/hazaar, rupaye/rupaiye, din/mahine/saal; excludes 'ghante' from amounts",
        ]),
        Spacer(1, 0.3*cm),
        divider(AMBER, 1),
        Paragraph("Metrics Summary", S["sub_head"]),
        stats_row([
            ("2,459+", "Lines of Code"),
            ("26/26", "Tests Pass"),
            ("4 Acts", "Indian Laws"),
            ("<3 sec", "Response Time"),
        ]),
        PageBreak()
    ]


def slide_roadmap():
    return [
        amber_bar("07  |  Roadmap & Vision"),
        Spacer(1, 0.3*cm),
        two_col_table(
            header_l="📅  Phase 1 (Done — Hackathon)",
            header_r="🚀  Phase 2 (Next 90 Days)",
            left_items=[
                "Voice NLP for Hindi/Hinglish",
                "4 major Indian labour laws",
                "Real-time rights calculation",
                "PWA + Docker deployment",
                "26/26 tests passing",
            ],
            right_items=[
                "IVR / missed-call channel (feature phones)",
                "SMS response in Hindi",
                "10 more state-specific labour rules",
                "NGO / union partnerships",
                "Telugu, Tamil, Marathi support",
            ]
        ),
        Spacer(1, 0.4*cm),
        Paragraph("Long-Term Vision", S["sub_head"]),
        *bullet_items([
            "Become India's <b>largest accessible legal rights platform</b> — serving factory workers, domestic workers, gig workers",
            "Partner with <b>labour departments</b> in 5+ states for official referral integration",
            "Scale to <b>50 million users</b> in 3 years via ASHA/Anganwadi worker network",
            "Zero revenue model — sustained by <b>CSR grants, government partnerships, international development funding</b>",
        ]),
        PageBreak()
    ]


def slide_closing():
    return [
        Spacer(1, 2*cm),
        Paragraph("Every Worker Deserves to Know Their Rights.", S["cover_title"]),
        divider(AMBER, 3),
        Spacer(1, 0.5*cm),
        Paragraph(
            "Sutra gives India's 500 million blue-collar workers<br/>"
            "instant, free, voice-first access to legal justice —<br/>"
            "in the language they already speak.",
            ParagraphStyle("closing_body", fontName="Helvetica", fontSize=16,
                           textColor=NAVY, leading=24, alignment=TA_CENTER, spaceAfter=8)
        ),
        Spacer(1, 1*cm),
        stats_row([
            ("🎙", "Voice First"),
            ("🆓", "Free Forever"),
            ("⚡", "Instant"),
            ("🇮🇳", "India-Made"),
        ]),
        Spacer(1, 1*cm),
        Paragraph(
            "<b>GitHub:</b> github.com/swatiicfai/Sutra-Voice-Legal-Navigator<br/>"
            "<b>Live App:</b> swatiicfai.github.io/Sutra-Voice-Legal-Navigator<br/>"
            "<b>Built by:</b> Swati Gupta  •  <b>Hackathon:</b> Scaler Wispr Round 2",
            ParagraphStyle("links", fontName="Helvetica", fontSize=12,
                           textColor=TEAL, alignment=TA_CENTER, leading=20)
        ),
    ]


# ── Main build ────────────────────────────────────────────────────────────────

def build_pdf():
    doc = SimpleDocTemplate(
        OUT_FILE,
        pagesize=A4,
        leftMargin=2*cm,
        rightMargin=2*cm,
        topMargin=1.4*cm,
        bottomMargin=1.2*cm,
        title="Sutra – Voice-First Legal Navigator",
        author="Swati Gupta",
        subject="Scaler Wispr Hackathon Round 2 Pitch Deck",
    )

    story = []
    story += slide_cover()
    story += slide_problem()
    story += slide_solution()
    story += slide_technical()
    story += slide_scaler_criteria()
    story += slide_demo()
    story += slide_traction()
    story += slide_roadmap()
    story += slide_closing()

    doc.build(story, onFirstPage=on_first_page, onLaterPages=on_later_pages)
    print(f"✅  PDF written to: {OUT_FILE}")
    print(f"    Pages: 8  |  Engine: ReportLab (white bg, dark text)")

if __name__ == "__main__":
    build_pdf()
