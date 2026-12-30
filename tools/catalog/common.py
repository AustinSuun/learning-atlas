"""Utilities for the offline research catalog. Keep downloaded sources out of Git."""

import json
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TEMP = ROOT / "tmp/catalog"
OUT = ROOT / "content/catalog"
AS_OF = "2026-12-30"


def fetch(filename, url, checksum=None):
    import requests

    TEMP.mkdir(parents=True, exist_ok=True)
    path = TEMP / filename
    if not path.exists():
        response = requests.get(url, timeout=50)
        response.raise_for_status()
        if checksum and sha256(response.content).hexdigest() != checksum:
            raise ValueError(f"Unexpected source at {url}. Verify the new release first.")
        path.write_bytes(response.content)
    if checksum and sha256(path.read_bytes()).hexdigest() != checksum:
        raise ValueError(f"Source has changed: {path}")
    return path


def save(name, metadata, records):
    """One object per line to make diffs and editorial review practical."""
    def serialize(row):
        return json.dumps(row, ensure_ascii=False, separators=(",", ":"))

    if not records:
        raise ValueError(f"No records: {name}")
    head = serialize({**metadata, "checkedAt": AS_OF})[:-1]
    body = ",\n".join(serialize(row) for row in records)
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / (name + ".json")
    path.write_text(head + ',"items":[\n' + body + "\n]}\n", "utf-8", newline="\n")
    print(name, len(records))
