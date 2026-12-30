"""Rebuild the course standard index from the public notices and file indexes."""

import json
import re
from pathlib import Path
from urllib.parse import urljoin
from zipfile import ZipFile

from bs4 import BeautifulSoup

from common import fetch, save

MOE = "https://www.moe.gov.cn/srcsite/"
PRESCHOOL = MOE + "A06/s3327/201210/t20121009_143254.html"
SPECIAL = MOE + "A06/s3331/201612/t20161213_291722.html"
COMPULSORY = MOE + "A26/s8001/202204/t20220420_619921.html"
HIGH = MOE + "A26/s8001/202006/t20200603_462199.html"
UPDATE = "https://jnsyz.jinan-edu.cn/colqsy422/art/2025/art_qsy422_qsy{}.html"
TOPICS = json.loads(Path(__file__).with_name("anchors.json").read_text("utf-8"))
SPECIAL_SUMS = [
    "870f364a6c796444d52d9dc06a354210095008aafd28e5efd8311d46ccb6028a",
    "cb35a0715b04eb017749837db26c4c7edcaff42196f4518ef477b121d500eea6",
    "73d1e1d31fc17513a089d42e91fc1748d7a7955497bd945166c5f75646cb845a",
]
HIGH_SUM = "30204dfd2357c6d6f3bd66e55538f1fbb62a952459aff9c0293e3e2d608d004f"


def links(name, source, kind, count):
    doc = BeautifulSoup(fetch(name, source).read_text("utf-8"), "html.parser")
    result = [(a.get_text(strip=True), urljoin(source, a["href"]))
              for a in doc.select(f'a[href$=".{kind}"]')]
    if len(result) != count:
        raise ValueError(f"Check attachment count for {source}")
    return result


def pdf_names(archive):
    with ZipFile(archive, metadata_encoding="gbk") as z:
        return sorted(name.split("/")[-1] for name in z.namelist() if name.endswith(".pdf"))


def extract():
    [(title, url)] = links("child", PRESCHOOL, "doc", 1)
    yield dict(id="guide-2012", stage="幼儿园", subject="学习与发展", year=2012,
               title=title.removesuffix(".doc"), url=PRESCHOOL, documentUrl=url,
               domains=TOPICS["2012"])

    for i, (title, url) in enumerate(links("primary", COMPULSORY, "pdf", 17), 1):
        subject = title.removeprefix("义务教育").split("课程")[0] or "课程方案"
        stages = ["初中"] if subject in {"历史", "地理", "物理", "化学", "生物学", "日语", "俄语"} else ["小学", "初中"]
        yield dict(id=f"basic-2022-{i}", stage="义务教育", stages=stages, year=2022,
                   subject=subject, title=title, url=COMPULSORY, documentUrl=url,
                   printedPages=TOPICS["2022"][subject])

    [(title, url)] = links("high", HIGH, "zip", 1)
    names = pdf_names(fetch("high.zip", url, HIGH_SUM))
    for name in sorted(names, key=lambda x: int(x.split(".")[0])):
        index, full_name = name.split(".", 1)
        title = full_name.removesuffix(".pdf")
        subject = title.removeprefix("普通高中").split("课程")[0] or "课程方案"
        yield dict(id=f"high-2020-{index}", stage="高中", year=2020,
                   subject=subject, title=title, url=HIGH, documentUrl=url, file=name)

    # Links from 山东省济南第十一中学 → 课程设置 → 国家课程. The attachment
    # names on this school site are abbreviations. Use PDF cover titles.
    for number, subject in enumerate(TOPICS["2025"], 299292):
        source = UPDATE.format(number)
        [(_, url)] = links(f"l{number}", source, "pdf", 1)
        yield dict(id=f"high-2025-{number}", stage="高中", subject=subject, year=2025,
                   title=f"普通高中{subject}课程标准日常修订版（2017年版2025年修订）",
                   source="山东省济南第十一中学·国家课程", url=source, documentUrl=url,
                   printedPages=TOPICS["2025"][subject])

    for i, (_, url) in enumerate(links("specialnote", SPECIAL, "zip", 3), 1):
        path = fetch(f"specialnote{i}.zip", url, SPECIAL_SUMS[i - 1])
        for n, name in enumerate(pdf_names(path), 1):
            title = name.removesuffix(".pdf").strip()
            school, part = title.split("义务教育")
            subject = part.split("课程标准")[0]
            yield dict(id=f"special-2016-{i}-{n}", stage="特殊教育", year=2016,
                       school=school, subject=subject, title=title, url=SPECIAL,
                       documentUrl=url, file=name)


if __name__ == "__main__":
    metadata = dict(title="基础教育课程方案、课程标准与学前发展指南",
                    year=2026, source="教育部及学校公开的修订版", url=COMPULSORY)
    save("standards", metadata, list(extract()))
