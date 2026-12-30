"""Offline bibliography search for authors. No requests or browser needed."""

import argparse
import json
import re
import unicodedata

from common import OUT


def clean(text):
    return re.sub(r"[\s·•]", "", unicodedata.normalize("NFKC", text).casefold())


def describe(row):
    if "code" in row:
        fields = ["code", "category", "group", "name", "degree", "previousCode"]
    else:
        fields = ["id", "stage", "system", "subject", "edition", "grade", "title",
                  "editors", "institution", "publisher"]
    result = [str(row[f]) for f in fields if row.get(f)]
    if "pdfPage" in row:
        result.append(f"PDF 第 {row['pdfPage']} 页")
    if "sheetRow" in row:
        result.append(f"表格第 {row['sheetRow']} 行")
    if "file" in row:
        result.append(row["file"])
    for key, page in row.get("printedPages", {}).items():
        result.append(f"{key} p.{page}")
    for key, topics in row.get("domains", {}).items():
        result.append(f"{key} · {'、'.join(topics)}")
    return " | ".join(result)


def main():
    sources = sorted(p.stem for p in OUT.glob("*.json"))
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("keyword", nargs="+")
    parser.add_argument("--in", dest="source", choices=sources)
    parser.add_argument("--limit", type=int, default=5, help="Results per source")
    args = parser.parse_args()
    for name in [args.source] if args.source else sources:
        catalog = json.loads((OUT / (name + ".json")).read_text("utf-8"))
        hits = 0
        for row in catalog["items"]:
            line = describe(row)
            if not all(clean(word) in clean(line) for word in args.keyword):
                continue
            if hits == 0:
                print(catalog["title"])
            hits += 1
            if hits <= args.limit:
                print(" ", line)
                print(" ", row.get("sourceUrl") or row.get("url") or catalog["url"])
        if hits:
            print(f"共查到 {hits} 条，显示 {min(hits, max(0, args.limit))} 条。")


if __name__ == "__main__":
    main()
