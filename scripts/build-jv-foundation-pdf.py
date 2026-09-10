import json
from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import BaseDocTemplate, Frame, PageBreak, PageTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.platypus.tableofcontents import TableOfContents


ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "lib/jv-foundation-guide.json").read_text())
OUTPUT = ROOT / "public/downloads/jv-foundation-guide.pdf"
WIDTH, HEIGHT = letter
MARGIN = 53
CONTENT_WIDTH = WIDTH - MARGIN * 2
INK = colors.HexColor("#202b29")
MUTED = colors.HexColor("#515b59")
LINK = colors.HexColor("#214e44")
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="GuideCover", fontName="Times-Roman", fontSize=39, leading=43, textColor=INK, spaceAfter=28))
styles.add(ParagraphStyle(name="GuideSubtitle", fontName="Helvetica", fontSize=14, leading=21, textColor=MUTED, spaceAfter=20))
styles.add(ParagraphStyle(name="GuideChapter", fontName="Times-Roman", fontSize=25, leading=29, textColor=INK, spaceAfter=20, keepWithNext=True))
styles.add(ParagraphStyle(name="GuideHeading", fontName="Helvetica-Bold", fontSize=11.5, leading=15, textColor=INK, spaceBefore=12, spaceAfter=8, keepWithNext=True))
styles.add(ParagraphStyle(name="GuideBody", fontName="Helvetica", fontSize=10.5, leading=15, textColor=INK, spaceAfter=9, allowWidows=0, allowOrphans=0))
styles.add(ParagraphStyle(name="GuideBullet", parent=styles["GuideBody"], leftIndent=12, firstLineIndent=-9, spaceAfter=6))
styles.add(ParagraphStyle(name="GuideSmall", parent=styles["GuideBody"], fontSize=9, leading=13, textColor=MUTED))
styles.add(ParagraphStyle(name="GuideCell", parent=styles["GuideBody"], fontSize=9.3, leading=12.7, spaceAfter=0))
styles.add(ParagraphStyle(name="GuideCellHead", parent=styles["GuideCell"], fontName="Helvetica-Bold"))
styles.add(ParagraphStyle(name="GuideURL", parent=styles["GuideSmall"], fontSize=8.2, leading=11, splitLongWords=True, spaceAfter=14))


class GuideDocument(BaseDocTemplate):
    def afterFlowable(self, flowable):
        if isinstance(flowable, Paragraph) and hasattr(flowable, "chapter_key"):
            self.canv.bookmarkPage(flowable.chapter_key)
            self.canv.addOutlineEntry(flowable.getPlainText(), flowable.chapter_key, 0, False)
            self.notify("TOCEntry", (0, flowable.getPlainText(), self.page, flowable.chapter_key))


def page_number(canvas, document):
    if document.page > 1:
        canvas.saveState()
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(MUTED)
        canvas.drawRightString(WIDTH - MARGIN, 30, str(document.page))
        canvas.restoreState()


def references(numbers):
    return " " + " ".join(f'<link href="#source-{number}" color="#214e44">[{number}]</link>' for number in numbers) if numbers else ""


def heading(title, key):
    paragraph = Paragraph(escape(title), styles["GuideChapter"])
    paragraph.chapter_key = key
    return paragraph


def build():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = GuideDocument(str(OUTPUT), pagesize=letter, leftMargin=MARGIN, rightMargin=MARGIN, topMargin=49, bottomMargin=49, title=DATA["title"], author="Samuel Johnson | Shoreline Brokerage Services", subject=DATA["description"])
    frame = Frame(MARGIN, 49, CONTENT_WIDTH, HEIGHT - 98, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    document.addPageTemplates(PageTemplate(id="guide", frames=frame, onPage=page_number))
    story = [Spacer(1, 100), Paragraph(escape(DATA["title"]), styles["GuideCover"]), Paragraph(escape(DATA["description"]), styles["GuideSubtitle"]), Spacer(1, 32), Paragraph("Understand the structure. Ask better questions.", styles["GuideBody"]), Paragraph("Charitable ownership · Governance · Liquidity · Life insurance", styles["GuideSmall"]), PageBreak()]
    story.extend([Paragraph("About this guide", styles["GuideChapter"]), Paragraph("Samuel Johnson<br/>Shoreline Brokerage Services<br/>First edition · September 9, 2026", styles["GuideSmall"]), Paragraph(escape(DATA["scope"]), styles["GuideBody"]), Paragraph('Read and search the web edition at <link href="https://shorelinebrokerageservices.com/jv-foundation/guide" color="#214e44">shorelinebrokerageservices.com/jv-foundation/guide</link>. Numbered references link to the source register. The sources distinguish statutes and regulations from fact-specific rulings and nonprecedential advice. Private client records and confidential opinions are not reproduced.', styles["GuideSmall"]), Paragraph("Contents", styles["GuideHeading"])])
    contents = TableOfContents()
    contents.levelStyles = [ParagraphStyle(name="GuideTOC", fontName="Helvetica", fontSize=9.5, leading=13, spaceBefore=6, leftIndent=0, firstLineIndent=0, textColor=INK, alignment=TA_LEFT)]
    story.extend([contents, PageBreak()])
    for section_index, section in enumerate(DATA["sections"]):
        if section_index:
            story.append(PageBreak())
        story.append(heading(section["title"], section["id"]))
        for block in section["blocks"]:
            suffix = references(block.get("refs", []))
            if block["type"] == "paragraph":
                story.append(Paragraph(escape(block["text"]) + suffix, styles["GuideBody"]))
            elif block["type"] == "heading":
                story.append(Paragraph(escape(block["text"]), styles["GuideHeading"]))
            elif block["type"] == "list":
                for item in block["items"]:
                    story.append(Paragraph("- " + escape(item), styles["GuideBullet"]))
                if suffix:
                    story.append(Paragraph(suffix, styles["GuideSmall"]))
            else:
                rows = [[Paragraph(escape(cell), styles["GuideCellHead"]) for cell in block["headers"]]]
                rows.extend([[Paragraph(escape(cell), styles["GuideCell"]) for cell in row] for row in block["rows"]])
                column_count = len(block["headers"])
                widths = [CONTENT_WIDTH * .30, CONTENT_WIDTH * .70] if column_count == 2 else [CONTENT_WIDTH / column_count] * column_count
                table = Table(rows, colWidths=widths, repeatRows=1, hAlign="LEFT", spaceAfter=9)
                table.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#eeeeea")), ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 8), ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7), ("LINEBELOW", (0, 0), (-1, -1), .4, colors.HexColor("#d7dcd9"))]))
                story.append(table)
                if suffix:
                    story.append(Paragraph(suffix, styles["GuideSmall"]))
    story.extend([PageBreak(), heading("Sources and legal authorities", "sources"), Paragraph("Source register for this edition. Read the complete authority and recheck current law with your advisers. The notes describe scope, not approval of a particular transaction.", styles["GuideBody"])])
    for source in DATA["sources"]:
        url = escape(source["url"], quote=True)
        story.append(Paragraph(f'<a name="source-{source["id"]}"/><link href="{url}" color="#214e44">[{source["id"]}] {escape(source["title"])}</link>', styles["GuideHeading"]))
        story.append(Paragraph(escape(source["publisher"] + ". " + source["note"]), styles["GuideSmall"]))
        story.append(Paragraph(f'<link href="{url}" color="#214e44">{url}</link>', styles["GuideURL"]))
    document.multiBuild(story)
    print(OUTPUT)


if __name__ == "__main__":
    build()
