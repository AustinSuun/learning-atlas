"""高教社公开选书目录 → 编课用事实索引。离线解析只需 Python 3.10+ 标准库。"""
from __future__ import annotations

import argparse
import json
import re
import time
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as et
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://xuanshu.hep.com.cn'
SOURCE = BASE + '/front/bibliography/findBibliographies'
CACHE = ROOT / 'tmp' / 'source'
OUTPUT = ROOT / 'content' / 'higher-ed'


def download() -> None:
    """从出版社公开的书目下载页读取当季目录，临时签名链接只在内存中使用。"""
    import requests
    CACHE.mkdir(exist_ok=True, parents=True)
    with requests.Session() as session:
        home = session.get(SOURCE, timeout=25)
        home.raise_for_status()
        raw = home.content.decode('utf-8')
        (CACHE / 'hepbooks.raw').write_bytes(home.content)
        session.headers['Referer'] = SOURCE
        for i, res in enumerate(paths(raw)):
            for attempt in range(3):
                try:
                    info = session.post(BASE + '/public/downloadResUrl',
                                        data={'resPath': res}, timeout=20)
                    info.raise_for_status()
                    target = info.json()
                    if not target.startswith('https://'):
                        raise ValueError('请核对下载地址的协议')
                    r = requests.get(target, timeout=45)
                    r.raise_for_status()
                    if not r.content.startswith(b'PK'):
                        raise ValueError('出版社文件不是工作簿')
                    (CACHE / f'hep{i}.xlsx').write_bytes(r.content)
                    break
                except requests.RequestException:
                    if attempt == 2:
                        raise RuntimeError(f'目录文件 {i} 获取失败') from None
                    time.sleep(3)
            time.sleep(1)


def paths(raw):
    return re.findall(r"downHistory\('[^']*', '(/info/[^']*?\.xlsx)'\)", raw)


def sheets(path):
    with ZipFile(path) as z:
        strings = []
        if 'xl/sharedStrings.xml' in z.namelist():
            for item in et.fromstring(z.read('xl/sharedStrings.xml')):
                strings.append(''.join(t.text or '' for t in item.findall('.//{*}t')))
        for i, tab in enumerate(et.fromstring(z.read('xl/workbook.xml')).find('{*}sheets'), 1):
            rows = []
            sheet = et.fromstring(z.read(f'xl/worksheets/sheet{i}.xml'))
            for row in sheet.find('{*}sheetData'):
                cols = {}
                for cell in row.findall('{*}c'):
                    val = cell.findtext('{*}v') or ''
                    if cell.get('t') == 's' and val:
                        val = strings[int(val)]
                    if cell.get('t') == 'inlineStr':
                        val = ''.join(t.text or '' for t in cell.findall('.//{*}t'))
                    if val.strip():
                        cols[re.sub('[0-9]', '', cell.get('r'))] = ' '.join(val.split())
                if cols:
                    rows.append(cols)
            yield tab.get('name'), rows


def valid(code):
    return bool(re.fullmatch(r'97[89][0-9]{10}', code)) and sum(
        int(digit) * (1 if i % 2 == 0 else 3) for i, digit in enumerate(code)) % 10 == 0


def build():
    raw = (CACHE / 'hepbooks.raw').read_text('utf-8')
    titles = re.findall(r'>(\d{4}[春秋]季[^<]+目录)</span>', raw)
    if len(titles) != len(paths(raw)) or not titles:
        raise ValueError('出版社页面结构变化，请人工核对目录与下载项')
    items, sources, rejected = {}, [], Counter()
    for i, name in enumerate(titles):
        used = 0
        for sheet, rows in sheets(CACHE / f'hep{i}.xlsx'):
            digital = rows[0]['F'] == 'ISBN'
            if rows[0]['D'] != '书名' or not digital and rows[0]['C'] != '书号':
                raise ValueError('需检查列名 ' + sheet)
            for record in rows[1:]:
                isbn = re.sub(r'[\s-]', '', record.get('F' if digital else 'C', ''))
                if not valid(isbn) or not record.get('D'):
                    rejected[name] += 1
                    continue
                used += 1
                item = items.setdefault((isbn, record['D']), {
                    'isbn': isbn, 'title': record['D'], 'author': record.get('E', ''),
                    'subject': record.get('H' if digital else 'F', ''),
                    'level': record.get('G' if digital else 'M', ''),
                    'sources': []
                })
                if i not in item['sources']:
                    item['sources'].append(i)
        sources.append({'name': name, 'rowsWithValidIsbn': used, 'excluded': rejected[name]})
    numbers = Counter(k[0] for k in items)
    report = {'source': SOURCE, 'publisher': '高等教育出版社', 'catalogs': sources,
              'records': len(items), 'distinctIsbns': len(numbers),
              'multipleTitlesPerIsbn': sum(n > 1 for n in numbers.values())}
    OUTPUT.mkdir(exist_ok=True, parents=True)
    with (OUTPUT / 'titles.jsonl').open('w', encoding='utf-8', newline='\n') as f:
        for key in sorted(items):
            f.write(json.dumps(items[key], ensure_ascii=False, separators=(',', ':')) + '\n')
    (OUTPUT / 'manifest.json').write_text(json.dumps(report, indent=2, ensure_ascii=False) + '\n',
                                         encoding='utf-8', newline='\n')
    print(len(items), '个书号与题名组合，', len(numbers), '个不同的 ISBN，', sum(rejected.values()), '行未入库')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--download', action='store_true', help='获取高教社当前公开选书目录')
    if parser.parse_args().download:
        download()
    build()
