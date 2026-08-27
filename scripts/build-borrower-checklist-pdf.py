from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


OUTPUT = Path("output/pdf/sba-life-insurance-borrower-checklist.pdf")

INK = HexColor("#102A2C")
DEEP = HexColor("#092124")
CREAM = HexColor("#F6F1E7")
PAPER = HexColor("#FFFDF8")
BRASS = HexColor("#A98543")
MUTED = HexColor("#485A57")
LINE = HexColor("#D5CEC0")


SECTIONS = [
    (
        "1  LENDER CONDITION",
        [
            "Written requirement received",
            "Insured person(s) confirmed",
            "Minimum death benefit confirmed",
            "Required duration confirmed",
            "Evidence deadline recorded",
            "Assignment instructions received",
        ],
    ),
    (
        "2  EXISTING COVERAGE",
        [
            "Owner, insured, and status verified",
            "Death benefit and remaining term checked",
            "Loans or prior assignments identified",
            "Carrier assignment process confirmed",
            "Existing coverage kept in force",
        ],
    ),
    (
        "3  UNDERWRITING PLAN",
        [
            "Coverage purpose and deadline shared",
            "Available underwriting paths reviewed",
            "Traditional review contingency planned",
            "Sensitive records use secure channels only",
        ],
    ),
    (
        "4  POLICY + ASSIGNMENT",
        [
            "Policy reaches lender-required status",
            "Carrier-approved assignment completed",
            "Form differences resolved",
            "Carrier acknowledgment obtained",
            "Ownership and beneficiary details reviewed",
        ],
    ),
    (
        "5  CLOSING EVIDENCE",
        [
            "Evidence sent through approved channel",
            "Lender acceptance confirmed in writing",
            "Remaining requirements documented",
            "Copies retained with closing records",
        ],
    ),
    (
        "6  AFTER CLOSING",
        [
            "Required premiums kept current",
            "Policy changes discussed before action",
            "Release requested at payoff/refinance",
            "Carrier release processing confirmed",
        ],
    ),
]


def draw_wrapped(c: canvas.Canvas, text: str, x: float, y: float, width: float, font: str, size: float, leading: float, color=MUTED) -> float:
    c.setFont(font, size)
    c.setFillColor(color)
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if stringWidth(candidate, font, size) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    for line in lines:
        c.drawString(x, y, line)
        y -= leading
    return y


def draw_section(c: canvas.Canvas, title: str, items: list[str], x: float, y: float, width: float) -> float:
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 8.2)
    c.drawString(x, y, title)
    c.setStrokeColor(BRASS)
    c.setLineWidth(1.2)
    c.line(x, y - 5, x + width, y - 5)
    y -= 18
    for item in items:
        c.setStrokeColor(BRASS)
        c.setLineWidth(0.8)
        c.rect(x, y - 1, 7, 7, stroke=1, fill=0)
        y = draw_wrapped(c, item, x + 13, y, width - 13, "Helvetica", 7.5, 9.4)
        y -= 3.4
    return y - 4


def build_pdf(output: Path = OUTPUT) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    width, height = letter
    c = canvas.Canvas(str(output), pagesize=letter, pageCompression=1)
    c.setTitle("SBA Loan Life Insurance Borrower Checklist")
    c.setAuthor("Shoreline Brokerage Services LLC")
    c.setSubject("Borrower checklist for lender-requested life insurance and collateral assignment")

    c.setFillColor(CREAM)
    c.rect(0, 0, width, height, stroke=0, fill=1)
    c.setFillColor(DEEP)
    c.rect(0, height - 132, width, 132, stroke=0, fill=1)

    c.setFillColor(BRASS)
    c.setFont("Helvetica-Bold", 7.5)
    c.drawString(36, height - 35, "SHORELINE BROKERAGE SERVICES LLC")
    c.setFillColor(PAPER)
    c.setFont("Times-Roman", 23)
    c.drawString(36, height - 66, "SBA Loan Life Insurance")
    c.drawString(36, height - 92, "Borrower Checklist")
    c.setFillColor(HexColor("#CBD7CE"))
    c.setFont("Helvetica", 7.8)
    c.drawString(36, height - 112, "Washington borrower edition  |  Reviewed August 27, 2026  |  SOP 50 10 8")

    field_y = height - 151
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 7)
    fields = [("BORROWER", 36, 166), ("LENDER", 220, 166), ("EVIDENCE DEADLINE", 404, 172)]
    for label, x, line_width in fields:
        c.drawString(x, field_y, label)
        c.setStrokeColor(LINE)
        c.setLineWidth(0.8)
        c.line(x, field_y - 9, x + line_width, field_y - 9)

    margin = 36
    gutter = 26
    column_width = (width - (2 * margin) - gutter) / 2
    top_y = height - 188
    left_y = top_y
    right_y = top_y

    for title, items in SECTIONS[:3]:
        left_y = draw_section(c, title, items, margin, left_y, column_width)
    for title, items in SECTIONS[3:]:
        right_y = draw_section(c, title, items, margin + column_width + gutter, right_y, column_width)

    note_y = 104
    c.setFillColor(HexColor("#E9E2D4"))
    c.roundRect(36, note_y, width - 72, 52, 3, stroke=0, fill=1)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 7.4)
    c.drawString(48, note_y + 36, "KEEP SENSITIVE INFORMATION IN APPROVED CHANNELS")
    draw_wrapped(
        c,
        "Do not send medical records, tax returns, Social Security numbers, identity documents, financial statements, or policy files through the Shoreline website.",
        48,
        note_y + 23,
        width - 96,
        "Helvetica",
        7.2,
        9.2,
    )

    c.setStrokeColor(LINE)
    c.line(36, 84, width - 36, 84)
    footer_text = (
        "The lender defines and accepts its closing condition. The insurer controls underwriting, policy issuance, and assignment recording. "
        "This checklist is educational and does not guarantee coverage, assignment acceptance, or a closing date."
    )
    draw_wrapped(c, footer_text, 36, 71, width - 72, "Helvetica", 6.4, 8.1)
    c.setFont("Helvetica", 6.2)
    c.setFillColor(MUTED)
    c.drawString(36, 35, "shorelinebrokerageservices.com/resources")
    c.drawRightString(width - 36, 35, "WA entity license 1373256  |  Samuel G. Johnson WA license 1363896")
    c.save()


if __name__ == "__main__":
    build_pdf()
