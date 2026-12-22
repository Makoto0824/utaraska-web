/**
 * Creators API の掲載スナップショット。
 * 画像ファイルは保存せず、商品情報と画像URLだけを最大24時間保持する。
 * Vercel では Runtime Cache を使い、ページ表示のたびに Amazon へ取りに行かない。
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { unstable_cache } from 'next/cache';
import { getCache } from '@vercel/functions';
import {
  AMAZON_CREATORS_PICK_CATEGORIES,
  emptyAmazonCreatorsPicksSnapshot,
  fetchAmazonCreatorsPicksSnapshot,
  isSnapshotFresh,
  type AmazonCreatorsPicksSnapshot,
} from '@/lib/designshelf/amazonCreatorsPicks';

const CACHE_FILE = join(tmpdir(), 'utaraska-odd-amazon-creators-picks.json');
const RUNTIME_CACHE_KEY = 'odd-amazon-creators-picks';
const RUNTIME_CACHE_TAG = 'odd-picks';

let memorySnapshot: AmazonCreatorsPicksSnapshot | null = null;
let refreshInFlight: Promise<AmazonCreatorsPicksSnapshot> | null = null;

function isExpectedSnapshot(parsed: AmazonCreatorsPicksSnapshot | null): parsed is AmazonCreatorsPicksSnapshot {
  if (!parsed || !Array.isArray(parsed.categories) || typeof parsed.expiresAt !== 'string') return false;
  const names = parsed.categories.map((category) => category.category);
  return names.join(',') === AMAZON_CREATORS_PICK_CATEGORIES.join(',');
}

function snapshotTtlSeconds(snapshot: AmazonCreatorsPicksSnapshot): number {
  const remainingMs = Date.parse(snapshot.expiresAt) - Date.now();
  return Math.max(60, Math.min(24 * 60 * 60, Math.floor(remainingMs / 1000)));
}

async function readRuntimeSnapshot(): Promise<AmazonCreatorsPicksSnapshot | null> {
  try {
    const cached = await getCache().get(RUNTIME_CACHE_KEY);
    if (!cached || typeof cached !== 'object') return null;
    const parsed = cached as AmazonCreatorsPicksSnapshot;
    return isExpectedSnapshot(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeRuntimeSnapshot(snapshot: AmazonCreatorsPicksSnapshot): Promise<void> {
  try {
    await getCache().set(RUNTIME_CACHE_KEY, snapshot, {
      ttl: snapshotTtlSeconds(snapshot),
      tags: [RUNTIME_CACHE_TAG],
      name: 'odd-picks-snapshot',
    });
  } catch {
    // Runtime Cache が使えない環境でもページ表示は続ける
  }
}

async function readDiskSnapshot(): Promise<AmazonCreatorsPicksSnapshot | null> {
  try {
    const raw = await readFile(CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as AmazonCreatorsPicksSnapshot;
    return isExpectedSnapshot(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeDiskSnapshot(snapshot: AmazonCreatorsPicksSnapshot): Promise<void> {
  try {
    await mkdir(tmpdir(), { recursive: true });
    await writeFile(CACHE_FILE, JSON.stringify(snapshot), 'utf8');
  } catch {
    // キャッシュ書き込み失敗でもページ表示は続ける
  }
}

async function persistSnapshot(snapshot: AmazonCreatorsPicksSnapshot): Promise<void> {
  memorySnapshot = snapshot;
  await Promise.all([writeRuntimeSnapshot(snapshot), writeDiskSnapshot(snapshot)]);
}

async function readFreshSnapshot(): Promise<AmazonCreatorsPicksSnapshot | null> {
  const runtime = await readRuntimeSnapshot();
  if (runtime && isSnapshotFresh(runtime)) {
    memorySnapshot = runtime;
    return runtime;
  }
  const disk = await readDiskSnapshot();
  if (disk && isSnapshotFresh(disk)) {
    memorySnapshot = disk;
    await writeRuntimeSnapshot(disk);
    return disk;
  }
  if (memorySnapshot && isExpectedSnapshot(memorySnapshot) && isSnapshotFresh(memorySnapshot)) return memorySnapshot;
  return null;
}

export async function refreshAmazonCreatorsPicksSnapshot(): Promise<AmazonCreatorsPicksSnapshot> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    const snapshot = await fetchAmazonCreatorsPicksSnapshot();
    await persistSnapshot(snapshot);
    return snapshot;
  })();

  try {
    return await refreshInFlight;
  } finally {
    refreshInFlight = null;
  }
}

export async function getAmazonCreatorsPicksSnapshot(): Promise<AmazonCreatorsPicksSnapshot> {
  const fresh = await readFreshSnapshot();
  if (fresh) return { ...fresh, source: 'cache' };

  try {
    return await refreshAmazonCreatorsPicksSnapshot();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Amazon Creators API の取得に失敗しました。';
    // 規約上、価格・画像URLなどの商品情報は24時間を超えて表示しない
    return emptyAmazonCreatorsPicksSnapshot(message);
  }
}

export const getCachedAmazonCreatorsPicksSnapshot = unstable_cache(
  async () => getAmazonCreatorsPicksSnapshot(),
  ['odd-amazon-creators-picks-v1'],
  { revalidate: 3600, tags: ['odd-picks'] },
);
