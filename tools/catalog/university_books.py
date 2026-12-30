"""Index the January 2026 draft list, preserving sets and separate volumes."""

import re
from collections import Counter
from xml.etree import ElementTree
from zipfile import ZipFile

from common import fetch, save

NOTICE = "https://jyj.guiyang.gov.cn/newsite/xwzx/jyyw/202601/t20260120_89313709.html"
DOCUMENT = "https://jyj.guiyang.gov.cn/newsite/xwzx/jyyw/202601/P020260120351299251561.xlsx"
CHECKSUM = "cb5d1b11100b30bb0568f39b4c99db47acbd6981a7ad8488b771f535d6f23ecb"
TITLE = "“十四五”普通高等教育本科国家级规划教材拟入选名单"


def load_sheet(path):
    with ZipFile(path) as archive:
        text = ElementTree.fromstring(archive.read("xl/sharedStrings.xml"))
        shared = ["".join(item.itertext()) for item in text]
        sheet = ElementTree.fromstring(archive.read("xl/worksheets/sheet1.xml"))
    cells = {}
    for cell in sheet.findall(".//{*}c"):
        value = cell.findtext("{*}v")
        if value:
            if cell.get("t") == "s":
                value = shared[int(value)]
            cells[cell.get("r")] = value.strip()
    headers = [cells[col + "3"] for col in "ABCDE"]
    if cells["A2"] != TITLE or headers != ["序号", "教材名称", "主要编者", "申报单位", "出版单位"]:
        raise ValueError("Unexpected spreadsheet layout or list version")
    # Fill only explicitly merged vertical cells (A, C or D in this edition).
    for merge in sheet.findall(".//{*}mergeCell"):
        section = merge.get("ref")
        if section == "A2:E2":
            continue
        match = re.fullmatch(r"([ACD])(\d+):\1(\d+)", section)
        if not match:
            raise ValueError(f"Unexpected merge: {section}")
        column, top, bottom = match.groups()
        for row in range(int(top) + 1, int(bottom) + 1):
            cells[column + str(row)] = cells[column + top]
    return cells


def extract(path):
    cells = load_sheet(path)
    counts = Counter()
    rows = []
    for row in range(4, 3858):
        serial, title, editors, institution, publisher = (
            cells[col + str(row)] for col in "ABCDE"
        )
        counts[serial] += 1
        # The ordinal within a set preserves the original row order. It need
        # not be the volume number printed on the book.
        ident = f"moe-draft-202601-{serial}-{counts[serial]}"
        rows.append(dict(id=ident, serial=int(serial), sheetRow=row, title=title,
                         editors=editors, institution=institution, publisher=publisher))
    if list(counts) != [str(i) for i in range(1, 3405)]:
        raise ValueError("Unexpected numbering in the draft list")
    return rows


if __name__ == "__main__":
    metadata = dict(title=TITLE, year=2026, status="拟入选公示", stage="大学",
                    source="教育部高等教育司（贵阳市教育局转载）",
                    url=NOTICE, documentUrl=DOCUMENT, sha256=CHECKSUM)
    save("university-books", metadata, extract(fetch("gys.xlsx", DOCUMENT, CHECKSUM)))
