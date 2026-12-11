#!/usr/bin/env node
/**
 * Extract Amazon ASIN references from lib/ and app/odd for link validation.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');

const SCAN_DIRS = ['lib/designshelf', 'app/odd'];
const ASIN_RE = /\b(B0[A-Z0-9]{8,9})\b/g;
const JP_DP_RE = /amazon\.co\.jp\/dp\/(B0[A-Z0-9]{8,9})/gi;
const US_DP_RE = /amazon\.com\/dp\/(B0[A-Z0-9]{8,9})/gi;

/** @type {Map<string, { market: 'jp'|'us', files: Set<string>, lines: number[] }>} */
const byKey = new Map();

function add(market, asin, file, lineNo) {
  const key = `${market}:${asin}`;
  if (!byKey.has(key)) byKey.set(key, { market, asin, files: new Set(), lines: [] });
  const e = byKey.get(key);
  e.files.add(path.relative(root, file));
  e.lines.push(lineNo);
}

function scanFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    const lineNo = i + 1;
    let m;
    JP_DP_RE.lastIndex = 0;
    while ((m = JP_DP_RE.exec(line))) add('jp', m[1], file, lineNo);
    US_DP_RE.lastIndex = 0;
    while ((m = US_DP_RE.exec(line))) add('us', m[1], file, lineNo);
    if (/enUsOffers|en\/page|hoeruToraAmazonUs|usTee|asin:/.test(line) || rel.includes('enUsOffers')) {
      ASIN_RE.lastIndex = 0;
      while ((m = ASIN_RE.exec(line))) {
        if (line.includes('asin:') || line.includes('usTee(')) add('us', m[1], file, lineNo);
      }
    }
    if (rel.includes('yuruStyleJapanGap') || rel.includes('hoeruToraAmazon.ts') || rel.includes('OddCatalog')) {
      if (line.includes('jpAmazonDp') || line.includes('amazon.co.jp') || line.includes('amzn.')) {
        ASIN_RE.lastIndex = 0;
        while ((m = ASIN_RE.exec(line))) add('jp', m[1], file, lineNo);
      }
    }
  });
}

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === 'node_modules' || ent.name === '.next') continue;
      walk(p);
    } else if (/\.(ts|tsx|mjs)$/.test(ent.name)) scanFile(p);
  }
}

for (const d of SCAN_DIRS.map((x) => path.join(root, x))) walk(d);

const rows = [...byKey.values()].sort((a, b) =>
  a.market === b.market ? a.asin.localeCompare(b.asin) : a.market.localeCompare(b.market),
);
console.log(JSON.stringify(rows, null, 2));