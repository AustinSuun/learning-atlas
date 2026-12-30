"""Offline checks for the public-source catalog. Standard library only."""

import json
import re
import unittest
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

from common import OUT


def read(name):
    return json.loads((OUT / (name + ".json")).read_text("utf-8"))["items"]


class TestCatalog(unittest.TestCase):
    def test_identifiers_and_links(self):
        ids = set()
        for name in ["majors", "books", "smartedu", "university-books", "standards"]:
            for row in read(name):
                key = row.get("id", row.get("code"))
                self.assertTrue(key)
                self.assertNotIn(key, ids)
                ids.add(key)
                for attr in ["url", "sourceUrl", "documentUrl"]:
                    if row.get(attr):
                        ref = urlsplit(row[attr])
                        self.assertEqual(ref.scheme, "https")
                        self.assertIn(ref.hostname, {"www.moe.gov.cn", "jnsyz.jinan-edu.cn",
                                                     "jc.pep.com.cn", "book.pep.com.cn",
                                                     "basic.smartedu.cn"})

    def test_majors(self):
        rows = read("majors")
        self.assertEqual(len(rows), 883)
        self.assertEqual(len({r["name"] for r in rows}), 883)
        self.assertEqual(len({r["category"] for r in rows}), 13)
        self.assertEqual(len({r["group"] for r in rows if r["group"]}), 92)
        self.assertEqual(sum(not r["group"] for r in rows), 15)
        self.assertEqual(sum("previousCode" in r for r in rows), 11)
        self.assertEqual(sum(len(r["code"].rstrip("TK")) == 7 for r in rows), 8)
        for row in rows:
            self.assertRegex(row["code"], r"^\d{6,7}(?:TK?|K)?$")
            self.assertTrue(row["code"].startswith(row["categoryCode"]))
            self.assertTrue(row["code"].startswith(row["groupCode"]))
            self.assertEqual(not row["group"], row["categoryCode"] == "14")
            self.assertTrue(row["degree"].endswith("学"))
            self.assertEqual(row["years"], "")
            self.assertIn(row["pdfPage"], range(3, 32))

    def test_university(self):
        rows = read("university-books")
        self.assertEqual([r["sheetRow"] for r in rows], list(range(4, 3858)))
        self.assertEqual(sorted({r["serial"] for r in rows}), list(range(1, 3405)))
        self.assertEqual(rows[1349 - 4]["editors"], rows[1348 - 4]["editors"])
        self.assertEqual(rows[653 - 4]["institution"], rows[646 - 4]["institution"])
        for row in rows:
            self.assertTrue(all(row.values()))

    def test_pep(self):
        rows = read("books")
        self.assertEqual(len(rows), 780)
        self.assertEqual(len({r["url"] for r in rows}), 780)
        self.assertEqual(sum(r["stage"] == "特殊教育" for r in rows), 406)
        self.assertEqual(sum("教师用书" in r["title"] for r in rows), 15)
        for row in rows:
            self.assertEqual(row["id"], "pep-" + row["url"].strip("/").split("/")[-1])
            if row["grade"] == "六年级" and row["stage"] != "特殊教育":
                self.assertEqual(row["stage"], "初中" if "五四" in row["edition"] else "小学")

    def test_smartedu(self):
        rows = read("smartedu")
        self.assertEqual(Counter(r["stage"] for r in rows), {"小学": 1073, "初中": 889, "高中": 516})
        self.assertEqual(len({r["subject"] for r in rows}), 28)
        self.assertEqual(len({r["sourceUrl"] for r in rows}), 1003)
        for row in rows:
            self.assertTrue(row["publisher"].strip())
            self.assertTrue(row["title"].strip())
            self.assertFalse(row["url"])
            if row["grade"]:
                grades = re.findall(r"[一二三四五六七八九]年级(?!起点)", row["title"])
                if grades:
                    self.assertEqual(row["grade"], grades[-1])

    def test_standards(self):
        rows = read("standards")
        self.assertEqual(Counter(r["year"] for r in rows),
                         {2012: 1, 2016: 42, 2020: 21, 2022: 17, 2025: 10})
        self.assertEqual(len(rows[0]["domains"]), 5)
        for row in rows:
            if row["year"] in {2022, 2025}:
                pages = list(row["printedPages"].values())
                self.assertTrue(pages and min(pages) > 0 and pages == sorted(pages))
            elif row["year"] in {2016, 2020}:
                self.assertIn(row["subject"], row["file"])
        anchors = json.loads(Path(__file__).with_name("anchors.json").read_text("utf-8"))
        for year in ["2022", "2025"]:
            indexed = {r["subject"]: r["printedPages"] for r in rows if str(r["year"]) == year}
            self.assertEqual(indexed, anchors[year])


if __name__ == "__main__":
    unittest.main(verbosity=2)
