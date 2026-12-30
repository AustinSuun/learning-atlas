"""Collect bibliographic facts and links to the visible SmartEdu selector only.

No reader is opened. Do not download covers, textbooks, or embedded resources.
"""

import json
import time
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
DIR = ROOT / "tmp/catalog"
INDEX = "https://basic.smartedu.cn/tchMaterial"
STAGES = ["小学", "初中", "小学（五•四学制）", "初中（五•四学制）", "高中"]
GROUPS = ".fish-radio-group"
PROVIDER = '[data-testid="topic-source"]'


def options(page, idx):
    return page.locator(GROUPS).nth(idx).locator("label").all_text_contents()


def choose(page, idx, label):
    group = page.locator(GROUPS).nth(idx)
    current = group.locator('input:checked').locator("xpath=ancestor::label")
    if current.inner_text().strip() != label:
        group.get_by_text(label, exact=True).first.click()
        page.wait_for_timeout(300)
        if current.inner_text().strip() != label:
            raise ValueError(f"Unselected filter {label} at {page.url}")


def current_rows(page, selected):
    # Keep the public filtered page URL, not a resource or temporary reader URL.
    flags = page.locator(GROUPS + " input:checked").evaluate_all("xs=>xs.map(x=>x.value)")
    path = parse_qs(urlsplit(page.url).query)["defaultTag"][0].split("/")
    if path[1:] != flags or len(flags) != len(selected) - 1:
        raise ValueError(f"URL and filters disagree: {selected} {path} {flags}")
    providers = page.locator(PROVIDER)
    if not providers.count():
        page.wait_for_timeout(1500)
    books = providers.evaluate_all(
        """els=>els.map(el=>[
            el.closest('li').querySelector('span[title]').title, el.textContent.trim()
        ])"""
    )
    if not books:
        print("No bibliography at", selected, flush=True)
    labels = page.locator(GROUPS).evaluate_all("gs => gs.map(g=>g.previousSibling.textContent)")
    return {"selection": selected, "labels": labels, "sourceUrl": page.url, "books": books}


def get_leaves(page, selected):
    """Some editions add a fourth filter only for certain grades."""
    depth = len(selected) - 1
    if depth == page.locator(GROUPS).count():
        yield current_rows(page, selected)
        return
    for label in options(page, depth):
        choose(page, depth, label)
        yield from get_leaves(page, [*selected, label])


def collect(page, stage, idx):
    page.get_by_text(stage, exact=True).first.click()
    page.wait_for_timeout(600)
    labels = page.locator(GROUPS).evaluate_all("gs => gs.map(g=>g.previousSibling.textContent)")
    if not labels or labels[0] != "学科":
        raise ValueError(f"Check updated filter groups: {labels}")
    subjects = options(page, 0)
    for n, subject in enumerate(subjects):
        target = DIR / f"smart-{idx}-{n:02d}.json"
        if target.exists():
            snapshot = json.loads(target.read_text("utf8"))
            if snapshot[0]["selection"][:2] != [stage, subject]:
                raise ValueError("Clear old smart-*.json snapshots before rebuilding")
            continue
        choose(page, 0, subject)
        rows = list(get_leaves(page, [stage, subject]))
        if not rows:
            raise ValueError(f"No filters for {stage} {subject}")
        target.write_text(json.dumps(rows, ensure_ascii=False, indent=2), "utf8")
        print(stage, subject, len(rows), sum(len(x["books"]) for x in rows), flush=True)
        time.sleep(0.5)


if __name__ == "__main__":
    DIR.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as runtime:
        browser = runtime.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.route("**/*", lambda route: route.abort() if route.request.resource_type
                   in {"image", "media", "font"} else route.continue_())
        page.goto(INDEX, wait_until="domcontentloaded")
        page.locator(PROVIDER).first.wait_for()
        for index, stage in enumerate(STAGES):
            collect(page, stage, index)
        browser.close()
