# Gera public/samples/the-first-free-year-april.pdf: a amostra grátis (abril em página dupla + quatro folhas semanais).
# FICTÍCIO: modelo até existir o PDF real do planner (09). Precisa de fpdf2 (pip install fpdf2).
# Rodar da raiz: python scripts/make-sample.py
import os

from fpdf import FPDF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples", "the-first-free-year-april.pdf")

INK = (0, 58, 68)
APRICOT = (255, 188, 140)
LINE = (199, 217, 219)
TEAL = (0, 124, 137)

DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
PARTS = ["Morning", "Afternoon", "Evening"]


def header(pdf, title, sub):
    pdf.set_text_color(*INK)
    pdf.set_font("Times", style="BI", size=26)
    pdf.text(14, 22, title)
    pdf.set_font("Helvetica", size=9)
    pdf.text(14, 29, sub)


def month_page(pdf, first, days):
    pdf.add_page()
    header(pdf, "April", "The First Free Year - month spread - sample")
    x0, y0, w, h = 14, 40, (297 - 28) / 7, 30
    pdf.set_font("Helvetica", style="B", size=9)
    for i, d in enumerate(DAYS):
        pdf.text(x0 + i * w + 2, y0 - 2, d)
    pdf.set_draw_color(*LINE)
    pdf.set_line_width(0.3)
    cell = 0
    for r in range(5):
        for c in range(7):
            x, y = x0 + c * w, y0 + r * h
            pdf.rect(x, y, w, h)
            n = cell - first + 1
            if 1 <= n <= days:
                pdf.set_font("Helvetica", size=9)
                pdf.text(x + 2, y + 5, str(n))
            cell += 1


def week_page(pdf, n, dates):
    pdf.add_page()
    header(pdf, f"Week {n}", dates)
    x0, y0, label = 14, 40, 26
    w = (297 - 28 - label) / 7
    h = (210 - y0 - 14) / 3
    pdf.set_draw_color(*LINE)
    pdf.set_line_width(0.3)
    pdf.set_font("Times", style="I", size=11)
    for i, d in enumerate(DAYS):
        pdf.text(x0 + label + i * w + 2, y0 - 2, d)
    for p, part in enumerate(PARTS):
        y = y0 + p * h
        pdf.line(x0, y, 297 - 14, y)
        pdf.text(x0, y + 7, part)
        for i in range(7):
            pdf.line(x0 + label + i * w, y, x0 + label + i * w, y + h)


def build():
    pdf = FPDF(orientation="L", format="A4")
    pdf.set_auto_page_break(False)
    pdf.set_title("The First Free Year - April sample")
    pdf.set_author("Bright Chapter")

    # Capa da amostra
    pdf.add_page()
    pdf.set_fill_color(*TEAL)
    pdf.rect(0, 0, 297, 210, style="F")
    pdf.set_fill_color(*APRICOT)
    pdf.rect(14, 150, 90, 12, style="F")
    pdf.set_text_color(255, 255, 255)
    pdf.set_font("Times", style="B", size=40)
    pdf.text(14, 60, "The First Free Year")
    pdf.set_font("Times", style="I", size=22)
    pdf.text(14, 80, "Free sample: April")
    pdf.set_font("Helvetica", size=10)
    pdf.text(14, 195, "Bright Chapter - brightchapterstore.com - a planning tool, not financial or medical advice")

    month_page(pdf, first=3, days=30)
    for n, dates in [(14, "April 5-11"), (15, "April 12-18"), (16, "April 19-25"), (17, "April 26 - May 2")]:
        week_page(pdf, n, dates)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    pdf.output(OUT)
    print(OUT, pdf.page_no(), "pages")


if __name__ == "__main__":
    build()
