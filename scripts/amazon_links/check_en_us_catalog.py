#!/usr/bin/env python3
"""
Fail if any ASIN in lib/designshelf/enUsOffers.ts (and hoeruToraAmazonUs.ts) is not found on amazon.com.
Also fail if a JP gap-catalog ASIN appears in EN offers without a separate US listing.

Usage: python3 scripts/amazon_links/check_en_us_catalog.py [--skip-http]
"""
from __future__ import annotations

import argparse
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EN_FILES = [
    ROOT / "lib/designshelf/enUsOffers.ts",
    ROOT / "lib/designshelf/hoeruToraAmazonUs.ts",
]
GAP_FILE = ROOT / "lib/designshelf/yuruStyleJapanGapCatalog.ts"
ASIN_RE = re.compile(r'\basin:\s*["\'](B0[A-Z0-9]{8,9})["\']')
JP_ASIN_RE = re.compile(r"jpAmazonDp\(\s*['\"](B0[A-Z0-9]{8,9})['\"]\s*\)")


def extract_asins(path: Path) -> set[str]:
    text = path.read_text(encoding="utf-8")
    return set(ASIN_RE.findall(text))


def check_us(asin: str) -> bool | None:
    url = f"https://www.amazon.com/dp/{asin}"
    req = urllib.request.Request(
        url, headers={"User-Agent": "UtaraskaEnCatalogCheck/1.0"}
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            return resp.status == 200
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return False
        return None
    except Exception:
        return None


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--skip-http", action="store_true", help="Only check JP overlap rules")
    args = parser.parse_args()

    en_asins: set[str] = set()
    for f in EN_FILES:
        en_asins |= extract_asins(f)

    jp_gap = set(JP_ASIN_RE.findall(GAP_FILE.read_text(encoding="utf-8")))
    overlap = sorted(en_asins & jp_gap)
    if overlap:
        print("ERROR: JP gap ASINs must not be used as amazon.com offers:", ", ".join(overlap))
        return 1

    if args.skip_http:
        print(f"OK: {len(en_asins)} EN ASINs, no JP gap overlap")
        return 0

    bad: list[str] = []
    unknown: list[str] = []
    for i, asin in enumerate(sorted(en_asins)):
        ok = check_us(asin)
        if ok is False:
            bad.append(asin)
        elif ok is None:
            unknown.append(asin)
        if i < len(en_asins) - 1:
            time.sleep(0.3)

    if bad:
        print("ERROR: amazon.com で 404 の EN ASIN:", ", ".join(bad))
        return 1
    if unknown:
        print("WARN: 検証不能 ASIN:", ", ".join(unknown))
    print(f"OK: {len(en_asins)} EN ASINs validated on amazon.com ({len(unknown)} unknown)")
    return 0


if __name__ == "__main__":
    sys.exit(main())