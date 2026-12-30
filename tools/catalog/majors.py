"""Extract and validate the 2026 Ministry of Education directory of majors."""

import re

from pypdf import PdfReader

from common import fetch, save

NOTICE = "https://www.moe.gov.cn/srcsite/A08/moe_1034/s3882/202604/t20260427_1434931.html"
PDF = "https://www.moe.gov.cn/srcsite/A08/moe_1034/s3882/202604/W020260427440749576927.pdf"
MIRROR = "https://www.gov.cn/zhengce/zhengceku/202604/P020260428673459589422.pdf"
CHECKSUM = "51026248004546171620678895e991a6f0ada1ebf0de6498fe8c563873b43f11"


def lines(reader):
    for number, page in enumerate(reader.pages[2:], start=3):
        entries = []
        for text in page.extract_text(extraction_mode="layout").splitlines():
            text = "".join(text.split())
            if not text or re.fullmatch(r"—\d+—", text):
                continue
            if text[0].isdigit():
                entries.append(text)
            elif entries and "（注：" in entries[-1] and not entries[-1].endswith("）"):
                entries[-1] += text
            else:
                raise ValueError(f"Unexpected continuation on PDF page {number}: {text}")
        for entry in entries:
            yield number, entry


def extract(path):
    rows = []
    category_code = category = group_code = group = ""
    for page, line in lines(PdfReader(path)):
        if match := re.fullmatch(r"(\d{2})学科门类：(.+)", line):
            category_code, category = match.groups()
            group_code = group = ""
            continue
        if match := re.fullmatch(r"(\d{4})([\u4e00-\u9fff]+类)", line):
            group_code, group = match.groups()
            continue
        match = re.fullmatch(
            r"(\d{6,7}(?:TK?|K)?)([\u4e00-\u9fff、]+)"
            r"(?:（注：(?:原专业代码为(\d{6}[TK]+)。)?(?:可授|授予)(.+)学士学位）)?",
            line,
        )
        if not match:
            raise ValueError(f"Check PDF page {page}: {line}")
        code, name, previous, degree = match.groups()
        if not code.startswith(category_code) or not code.startswith(group_code):
            raise ValueError(f"Check major hierarchy: {line}")
        # Section 14 has majors directly under the category. Do not invent a
        # group. Study duration is determined by institutions in this edition.
        row = dict(code=code, name=name, categoryCode=category_code, category=category,
                   groupCode=group_code, group=group, degree=degree or category,
                   years="", pdfPage=page)
        if previous:
            row["previousCode"] = previous
        rows.append(row)
    totals = (len({r["categoryCode"] for r in rows}),
              len({r["groupCode"] for r in rows if r["groupCode"]}),
              len({r["code"] for r in rows}), len(rows))
    if totals != (13, 92, 883, 883):
        raise ValueError(f"Differs from the Ministry's published counts: {totals}")
    return rows


if __name__ == "__main__":
    metadata = dict(title="普通高等学校本科专业目录（2026年）", year=2026,
                    source="教育部", url=NOTICE, documentUrl=PDF, mirrorUrl=MIRROR,
                    sha256=CHECKSUM)
    save("majors", metadata, extract(fetch("major26.pdf", PDF, CHECKSUM)))
