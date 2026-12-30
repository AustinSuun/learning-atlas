"""Read the public People's Education Press index through its normal filters.

No textbook page or reader session is requested. Images, fonts and media are
skipped because only the names and public links on the index are needed.
"""

import json
import re
from pathlib import Path

from playwright.sync_api import sync_playwright

INDEX = "https://jc.pep.com.cn/"
ROOT = Path(__file__).resolve().parents[2]
SNAPSHOT = ROOT / "tmp/catalog/pep-index.json"


def number(text):
    return int(re.search(r"\d+", text)[0])


def read_index():
    rows = []
    with sync_playwright() as runtime:
        browser = runtime.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.route("**/*", lambda route: route.abort() if route.request.resource_type
                   in {"image", "media", "font"} else route.continue_())
        page.goto(INDEX, wait_until="domcontentloaded")
        page.locator("a.read").first.wait_for()
        filters = page.locator(".page_pc_btm_period_body .body_type")
        sections = filters.nth(0).locator("li")
        subjects = filters.nth(1).locator("li")
        total = page.locator(".el-pagination__total").first
        for section_index, section in enumerate(sections.all_text_contents()):
            sections.nth(section_index).click()
            expected = number(total.inner_text())
            start = len(rows)
            for i, subject in enumerate(subjects.all_text_contents()):
                if subject.strip() == "全部":
                    continue
                subjects.nth(i).click()
                count = number(total.inner_text())
                found = []
                while count > len(found):
                    anchors = page.locator("a.read").evaluate_all(
                        "els => els.map(a => [a.title, a.href])"
                    )
                    if not anchors or anchors[0] in found:
                        raise ValueError(f"Unexpected pagination in {section} {subject}")
                    found.extend(anchors)
                    if len(found) < count:
                        page.locator(".el-pagination .btn-next").first.click()
                if count != len(found):
                    raise ValueError(f"Expected {count} books, found {len(found)}")
                rows.extend([section.strip(), subject.strip(), title, url] for title, url in found)
            print(section.strip(), len(rows) - start, "/", expected, flush=True)
            if len(rows) - start != expected:
                raise ValueError(f"Subject totals differ from stage total for {section}")
        browser.close()
    return rows


if __name__ == "__main__":
    SNAPSHOT.parent.mkdir(parents=True, exist_ok=True)
    SNAPSHOT.write_text(json.dumps(read_index(), ensure_ascii=False, indent=2), "utf-8")
