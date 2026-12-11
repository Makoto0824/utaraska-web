#!/usr/bin/env python3
"""Validate Amazon product pages for ASINs used in utaraska-web. Reusable batch checker."""
from __future__ import annotations

import json
import re
import sys
import time
import urllib.error
import urllib.request
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SCAN_ROOTS = [ROOT / "lib" / "designshelf", ROOT / "app" / "odd"]
ASIN_RE = re.compile(r"\b(B0[A-Z0-9]{8,9})\b")
JP_DP = re.compile(r"amazon\.co\.jp/dp/(B0[A-Z0-9]{8,9})", re.I)
US_DP = re.compile(r"amazon\.com/dp/(B0[A-Z0-9]{8,9})", re.I)

USER_AGENT = (
    "Mozilla/5.0 (compatible; UtaraskaLinkValidator/1.0; +https://www.utaraska.co.jp/odd)"
)


def classify_file(path: Path) -> str | None:
    rel = path.as_posix()
    if "enUsOffers" in path.name or "hoeruToraAmazonUs" in path.name:
        return "us_catalog"
    if path.name == "page.tsx" and "/odd/en/" in rel:
        return "us_page"
    if "yuruStyleJapanGap" in path.name or "hoeruToraAmazon.ts" in path.name:
        return "jp_catalog"
    if path.name == "OddCatalog.tsx":
        return "jp_catalog"
    return None


def extract_entries() -> list[dict]:
    refs: dict[tuple[str, str], dict] = {}
    for scan_root in SCAN_ROOTS:
        for path in scan_root.rglob("*"):
            if path.suffix not in {".ts", ".tsx"}:
                continue
            kind = classify_file(path)
            text = path.read_text(encoding="utf-8", errors="ignore")
            rel = str(path.relative_to(ROOT))
            for i, line in enumerate(text.splitlines(), 1):
                for m in JP_DP.finditer(line):
                    key = ("jp", m.group(1))
                    refs.setdefault(key, {"market": "jp", "asin": m.group(1), "sources": []})[
                        "sources"
                    ].append({"file": rel, "line": i})
                for m in US_DP.finditer(line):
                    key = ("us", m.group(1))
                    refs.setdefault(key, {"market": "us", "asin": m.group(1), "sources": []})[
                        "sources"
                    ].append({"file": rel, "line": i})
                if kind in {"us_catalog", "us_page"} and ("asin:" in line or "usTee(" in line):
                    for m in ASIN_RE.finditer(line):
                        key = ("us", m.group(1))
                        refs.setdefault(key, {"market": "us", "asin": m.group(1), "sources": []})[
                            "sources"
                        ].append({"file": rel, "line": i})
                if kind == "jp_catalog" and (
                    "jpAmazonDp" in line or "amazon.co.jp" in line or "amzn." in line
                ):
                    for m in ASIN_RE.finditer(line):
                        key = ("jp", m.group(1))
                        refs.setdefault(key, {"market": "jp", "asin": m.group(1), "sources": []})[
                            "sources"
                        ].append({"file": rel, "line": i})
    return sorted(refs.values(), key=lambda x: (x["market"], x["asin"]))


def check_asin(market: str, asin: str) -> dict:
    host = "www.amazon.co.jp" if market == "jp" else "www.amazon.com"
    url = f"https://{host}/dp/{asin}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            body = resp.read(350_000).decode("utf-8", errors="ignore")
            status = resp.status
    except urllib.error.HTTPError as e:
        return {
            "url": url,
            "status": "http_error",
            "http_code": e.code,
            "ok": False,
            "reason": f"HTTP {e.code}",
        }
    except Exception as e:
        return {
            "url": url,
            "status": "verify_failed",
            "ok": None,
            "reason": type(e).__name__ + ": " + str(e)[:120],
        }

    lower = body.lower()
    not_found = (
        "page not found" in lower
        or "sorry! we couldn't find that page" in lower
        or "お探しのページは見つかりません" in body
        or "商品は現在取り扱いできません" in body
        and "title" not in lower[:5000]
    )
    has_product = "productTitle" in body or "title" in lower and asin.lower() in lower
    if not_found and not has_product:
        return {"url": url, "status": "not_found", "http_code": status, "ok": False, "reason": "page_not_found"}
    if has_product or status == 200:
        return {"url": url, "status": "ok", "http_code": status, "ok": True, "reason": "product_signals"}
    return {
        "url": url,
        "status": "ambiguous",
        "http_code": status,
        "ok": None,
        "reason": "could_not_confirm_product",
    }


def main() -> int:
    entries = extract_entries()
    out_dir = ROOT / "scripts" / "amazon_links" / "reports"
    out_dir.mkdir(parents=True, exist_ok=True)
    backup_name = time.strftime("%Y%m%d-%H%M%S")
    report_path = out_dir / f"validation-{backup_name}.json"

    results = []
    unique = len(entries)
    ok = bad = unknown = 0
    for i, entry in enumerate(entries):
        market = entry["market"]
        asin = entry["asin"]
        check = check_asin(market, asin)
        row = {**entry, "check": check}
        results.append(row)
        if check["ok"] is True:
            ok += 1
        elif check["ok"] is False:
            bad += 1
        else:
            unknown += 1
        if i < len(entries) - 1:
            time.sleep(0.35)
        print(f"[{i+1}/{unique}] {market} {asin} -> {check['status']}", flush=True)

    summary = {
        "total_unique_asin_market_pairs": unique,
        "ok": ok,
        "not_ok": bad,
        "verify_failed": unknown,
        "generated_at": backup_name,
    }
    payload = {"summary": summary, "results": results}
    report_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, indent=2))
    print(f"Report: {report_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())