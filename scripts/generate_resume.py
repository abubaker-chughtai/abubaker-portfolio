from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "Abubaker-Chughtai-Resume.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

# "Engineer's Notebook" palette tokens
INK = colors.HexColor("#141413")
SECONDARY = colors.HexColor("#55534E")
MUTED = colors.HexColor("#6E6B64")
ACCENT = colors.HexColor("#B53D22")
LINE = colors.HexColor("#D8D4CB")

styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        name="Name",
        parent=styles["Heading1"],
        fontName="Times-Bold",
        fontSize=22,
        leading=24,
        textColor=INK,
        spaceAfter=2,
    )
)
styles.add(
    ParagraphStyle(
        name="Role",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.8,
        leading=12.5,
        textColor=ACCENT,
    )
)
styles.add(
    ParagraphStyle(
        name="Contact",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.0,
        leading=10.8,
        textColor=SECONDARY,
    )
)
styles.add(
    ParagraphStyle(
        name="Section",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=8.8,
        leading=11,
        textColor=ACCENT,
        spaceBefore=5.5,
        spaceAfter=2.5,
    )
)
styles.add(
    ParagraphStyle(
        name="Job",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=8.8,
        leading=10.8,
        textColor=INK,
    )
)
styles.add(
    ParagraphStyle(
        name="Meta",
        parent=styles["Normal"],
        fontName="Courier",
        fontSize=7.8,
        leading=10,
        textColor=MUTED,
        alignment=TA_RIGHT,
    )
)
styles.add(
    ParagraphStyle(
        name="Body",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.2,
        leading=10.4,
        textColor=INK,
    )
)
styles.add(
    ParagraphStyle(
        name="ResumeBullet",
        parent=styles["Body"],
        leftIndent=8,
        firstLineIndent=-7,
        spaceAfter=1.2,
        textColor=SECONDARY,
    )
)
styles.add(
    ParagraphStyle(
        name="Small",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=7.8,
        leading=9.8,
        textColor=SECONDARY,
    )
)


def section(title):
    return [
        Paragraph(title.upper(), styles["Section"]),
        HRFlowable(width="100%", thickness=0.6, color=LINE, spaceAfter=3.5),
    ]


def role_row(title, org, dates):
    left = Paragraph(f"{title}<br/><font color='#55534E'>{org}</font>", styles["Job"])
    right = Paragraph(dates, styles["Meta"])
    table = Table([[left, right]], colWidths=[142 * mm, 38 * mm])
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
            ]
        )
    )
    return table


story = []
header_left = [
    Paragraph("Abubaker Chughtai", styles["Name"]),
    Paragraph(
        "Full-Stack Developer | Next.js, TypeScript, Supabase | BS Software Engineering @ UMT",
        styles["Role"],
    ),
]
header_right = Paragraph(
    "Lahore, Punjab, Pakistan<br/>"
    "0323 1011927 | mabubakerchughtai120@gmail.com<br/>"
    "<link href='https://www.linkedin.com/in/abubaker-chughtai-a386aa337' color='#B53D22'>LinkedIn</link> | "
    "<link href='https://github.com/abubaker-chughtai' color='#B53D22'>GitHub</link> | "
    "<link href='https://www.npmjs.com/package/buildcalcs' color='#B53D22'>npm</link> | "
    "<link href='https://abubakerchughtai.me/' color='#B53D22'>abubakerchughtai.me</link>",
    styles["Contact"],
)
header = Table([[header_left, header_right]], colWidths=[106 * mm, 74 * mm])
header.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ALIGN", (1, 0), (1, 0), "RIGHT"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]
    )
)
story.extend([header, Spacer(1, 3.5)])

story += section("Profile")
story.append(
    Paragraph(
        "Full-stack developer and BS Software Engineering student at UMT Lahore. Co-founder and technical lead of SchoolOS AI, a school management platform for private schools in Pakistan, co-founder of SkyBizz Technologies, and builder of BuildCalcs, a free set of 36 home-improvement calculators for US homeowners. Builds with Next.js, TypeScript, Supabase and PostgreSQL, with a focus on tests, accessibility, speed and clear interfaces.",
        styles["Body"],
    )
)

story += section("Technical Skills")
story.append(
    Paragraph(
        "<b>Full-stack:</b> Next.js, React, TypeScript, Tailwind CSS, Node.js, FastAPI<br/>"
        "<b>Data and cloud:</b> Supabase, PostgreSQL, row-level security, Cloudflare Pages and D1, Vercel, SQL<br/>"
        "<b>Quality and SEO:</b> Vitest, Playwright, accessibility (WCAG, axe), Lighthouse, technical SEO, structured data<br/>"
        "<b>AI and languages:</b> AI assistants (Gemini, Claude), DistilBERT, Python, JavaScript, C++<br/>"
        "<b>Professional:</b> Requirements engineering, system design, customer service, CRM, Google Workspace",
        styles["Body"],
    )
)

story += section("Projects")
projects = [
    (
        "BuildCalcs - buildcalcs.app",
        "Next.js, TypeScript, Cloudflare Pages and D1, Vitest, Playwright",
        "36 free home-improvement calculators with ft-in input, metric mode and printable shopping lists. Formulas checked against manufacturer data and building codes; 853 unit tests, 102 end-to-end tests, zero accessibility violations, Lighthouse 97-100.",
    ),
    (
        "SchoolOS AI - schoolosai.com",
        "Next.js, TypeScript, Supabase (PostgreSQL), Vercel",
        "Multi-school management platform for private schools in Pakistan, with an AI assistant that answers in English, Urdu and Roman Urdu.",
    ),
    (
        "buildcalcs - open-source npm package",
        "JavaScript, npm (v0.1.1)",
        "Zero-dependency estimators for concrete, paint, tile, drywall, flooring, mulch, roofing and fences.",
    ),
    (
        "Sentiment Analysis and LibTrack",
        "Python, FastAPI, DistilBERT, SQL",
        "DistilBERT review classifier served through FastAPI, and a 3NF library database with EER diagrams and stored procedures.",
    ),
]
for title, tech, result in projects:
    story.append(
        KeepTogether(
            [
                role_row(title, tech, ""),
                Paragraph(f"- {result}", styles["ResumeBullet"]),
            ]
        )
    )

story += section("Experience")
experience = [
    (
        "Co-Founder and Technical Lead",
        "SchoolOS AI - Lahore",
        "Aug 2026 - Present",
        [
            "Lead product and engineering for a school management platform for private schools in Pakistan.",
            "Built admissions, attendance with fingerprint devices, timetable, fees and challans in PKR, results and parent portals, plus an AI assistant that answers in English, Urdu and Roman Urdu.",
            "Set up multi-school data with role-based access, row-level security, automated tests and nightly backups.",
        ],
    ),
    (
        "Co-Founder",
        "SkyBizz Technologies - Lahore",
        "Aug 2026 - Present",
        [
            "Co-founded an AI-native software house with Muhammad Aazib Shahbaz that builds custom software for clients and its own business products.",
            "SkyBizz Desktop: sales, purchase, stock and ledger software in daily use at a distribution business. Building SkyBizz Cloud for shops, marts, distributors and pharmacies.",
        ],
    ),
    (
        "Customer Service Sales Representative",
        "Pakistan Law Bot - Pixel PK",
        "Jan 2026 - Nov 2026",
        ["Supported Pakistan LawBot customers and maintained lead records in CRM and Google Sheets."],
    ),
    (
        "Educational Consultant",
        "Four partner schools, Lahore",
        "Jan 2024 - Present",
        [
            "Coordinate school registration, BISE Lahore affiliation and 9th and 10th grade admissions across four institutions."
        ],
    ),
    (
        "Account Manager",
        "Unique Science Academy - Shama Chapter",
        "Jul 2024 - Dec 2025",
        ["Managed academy accounts, administration and records."],
    ),
]
for title, org, dates, bullets in experience:
    block = [role_row(title, org, dates)] + [
        Paragraph(f"- {bullet}", styles["ResumeBullet"]) for bullet in bullets
    ]
    story.append(KeepTogether(block))

story += section("Education and Research")
education = Table(
    [
        [
            Paragraph(
                "<b>BS Software Engineering</b><br/><font color='#55534E'>University of Management and Technology (UMT), Lahore</font>",
                styles["Body"],
            ),
            Paragraph("Oct 2024 - Present", styles["Meta"]),
        ],
        [
            Paragraph(
                "<b>ICS (Physics)</b><br/><font color='#55534E'>Crescent Model Higher Secondary School</font>",
                styles["Body"],
            ),
            Paragraph("Aug 2022 - Apr 2024", styles["Meta"]),
        ],
    ],
    colWidths=[142 * mm, 38 * mm],
)
education.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 1),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
        ]
    )
)
story.append(education)
story.append(
    Paragraph(
        "<b>Course research:</b> Effect of Incomplete Requirements on Software Quality - co-authored with Arbab Rasool and formatted to the IJSRP double-column template.",
        styles["Small"],
    )
)

doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=A4,
    rightMargin=15 * mm,
    leftMargin=15 * mm,
    topMargin=12 * mm,
    bottomMargin=11 * mm,
    title="Abubaker Chughtai - Resume",
    author="Abubaker Chughtai",
)
doc.build(story)
print(OUTPUT)
