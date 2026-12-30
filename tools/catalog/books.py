"""Normalize the public publisher and national education catalog metadata."""

import json
import re
from hashlib import sha256

from common import TEMP, save

PEP_URL = "https://jc.pep.com.cn/"
SMART_URL = "https://basic.smartedu.cn/tchMaterial"


def pep_stage(section, title):
    numbers = "一二三四五六七八九"
    # Ignore labels such as 三年级起点 when parsing a sixth-grade English book.
    found = re.findall(f"[{numbers}]年级(?!起点)|[低高]年级|[35]至[46]年级", title)
    grade = found[-1] if found else ""
    if section == "高中":
        return "高中", grade
    if not section.startswith("义务教育"):
        return "特殊教育", grade
    if grade and grade[0] in numbers:
        primary = 5 if "五四" in section else 6
        return ("小学" if numbers.index(grade[0]) < primary else "初中"), grade
    if grade:
        return "小学", grade
    if "历史" in title:
        return "初中", ""
    if "教师用书" in title:
        return "义务教育", ""
    raise ValueError(f"Ambiguous grade assignment: {title}")


def pep_rows():
    snapshot = json.loads((TEMP / "pep-index.json").read_text("utf-8"))
    rows = []
    for section, subject, title, url in snapshot:
        title = " ".join(title.split())
        stage, grade = pep_stage(section, title)
        match = re.fullmatch(r"https://book\.pep\.com\.cn/(\d+)/", url)
        if not match:
            raise ValueError(f"Unexpected reader URL: {url}")
        edition = section
        if section == "高中" and subject == "数学":
            edition = re.search(r"（([AB]版)）", title)[1]
        rows.append(dict(id="pep-" + match[1], stage=stage, subject=subject, title=title,
                         grade=grade, edition=edition, publisher="人民教育出版社",
                         url=url, sourceUrl=PEP_URL))
    return rows


def smart_rows():
    rows = []
    seen = set()
    for path in sorted(TEMP.glob("smart-*-*.json")):
        for entry in json.loads(path.read_text("utf-8")):
            stage, *selection = entry["selection"]
            labels = entry["labels"]
            filters = dict(zip(labels, selection, strict=True))
            if set(filters) - {"学科", "版本", "年级", "册次"}:
                raise ValueError(f"Unknown groups: {filters}")
            link = entry["sourceUrl"]
            if link in seen or not link.startswith(SMART_URL + "?defaultTag="):
                raise ValueError(f"Unexpected link: {link}")
            seen.add(link)
            for title, publisher in entry["books"]:
                title = " ".join(title.split())
                # Distinct records can have the same book title. Scope IDs to
                # each public filter URL and the stated source organization.
                key = "\n".join((link, title, publisher))
                ident = "smart-" + sha256(key.encode()).hexdigest()[:20]
                row = dict(id=ident, stage=stage.split("（")[0], subject=filters["学科"],
                           title=title, grade=filters.get("年级", ""), edition=filters.get("版本", ""),
                           publisher=publisher, url="", sourceUrl=link)
                if "五•四" in stage:
                    row["system"] = "五四学制"
                if "册次" in filters:
                    row["volume"] = filters["册次"]
                rows.append(row)
    return rows


if __name__ == "__main__":
    save("books", dict(title="中小学教材电子版", year=2026, source="人民教育出版社",
                       url=PEP_URL), pep_rows())
    save("smartedu", dict(title="电子教材", year=2026, source="国家中小学智慧教育平台",
                          url=SMART_URL), smart_rows())
