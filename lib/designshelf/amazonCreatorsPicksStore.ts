/**
 * Creators API の掲載スナップショット。
 * 画像ファイルは保存せず、商品情報と画像URLだけを最大24時間保持する。
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  AMAZON_CREATORS_PICK_CATEGORIES,
  emptyAmazonCreatorsPicksSnapshot,
  fetchAmazonCreatorsPicksSnapshot,
  isSnapshotFresh,
  type AmazonCreatorsPicksSnapshot,
} from '@/lib/designshelf/amazonCreatorsPicks';

const CACHE_FILE = join(tmpdir(), 'utaraska-odd-amazon-creators-picks.json');

let memorySnapshot: AmazonCreatorsPicksSnapshot | null = null;
let refreshInFlight: Promise<AmazonCreatorsPicksSnapshot> | null = null;

function isExpectedSnapshot(parsed: AmazonCreatorsPicksSnapshot | null): parsed is AmazonCreatorsPicksSnapshot {
  if (!parsed || !Array.isArray(parsed.categories) || typeof parsed.expiresAt !== 'string') return false;
  const names = parsed.categories.map((category) => category.category);
  return names.join(',') === AMAZON_CREATORS_PICK_CATEGORIES.join(',');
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

async function readFreshSnapshot(): Promise<AmazonCreatorsPicksSnapshot | null> {
  const disk = await readDiskSnapshot();
  if (disk && isSnapshotFresh(disk)) {
    memorySnapshot = disk;
    return disk;
  }
  if (memorySnapshot && isExpectedSnapshot(memorySnapshot) && isSnapshotFresh(memorySnapshot)) return memorySnapshot;
  return null;
}

export async function refreshAmazonCreatorsPicksSnapshot(): Promise<AmazonCreatorsPicksSnapshot> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    const snapshot = await fetchAmazonCreatorsPicksSnapshot();
    memorySnapshot = snapshot;
    await writeDiskSnapshot(snapshot);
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
