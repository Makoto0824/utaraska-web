/**
 * /odd/picks 向けの Amazon Creators API カタログ。
 * 検索結果の並びは候補集めにだけ使い、掲載順はカテゴリー別 SalesRank で決める。
 */

import {
  AmazonCreatorsError,
  getAmazonCreatorsAccessToken,
  readAmazonCreatorsConfig,
  searchAmazonCreatorsItems,
  sleep,
  type AmazonCreatorsItem,
  type AmazonCreatorsNodeRank,
} from '@/lib/designshelf/amazonCreatorsClient';

export const AMAZON_CREATORS_PICK_CATEGORIES = ['Tシャツ', 'パーカー', 'ダウンパーカー', 'スウェット'] as const;
export type AmazonCreatorsPickCategory = (typeof AMAZON_CREATORS_PICK_CATEGORIES)[number];

export const AMAZON_CREATORS_PICK_TARGET_COUNT = 20;
const SEARCH_PAGE_LIMIT = 8;
const SEARCH_INDEX = 'Apparel';
const REQUEST_GAP_MS = 1100;
const SNAPSHOT_MAX_AGE_MS = 24 * 60 * 60 * 1000;

export type AmazonCreatorsPickProduct = {
  asin: string;
  parentAsin: string | null;
  title: string;
  imageUrl: string | null;
  price: string | null;
  detailPageUrl: string;
  categorySalesRank: number | null;
  categorySalesRankName: string | null;
  websiteSalesRank: number | null;
};

export type AmazonCreatorsPickCategoryResult = {
  category: AmazonCreatorsPickCategory;
  products: AmazonCreatorsPickProduct[];
  fetchedCount: number;
  uniqueCount: number;
};

export type AmazonCreatorsPicksSnapshot = {
  updatedAt: string;
  expiresAt: string;
  source: 'api' | 'cache';
  categories: AmazonCreatorsPickCategoryResult[];
  error: string | null;
};

type CategoryQuery = {
  category: AmazonCreatorsPickCategory;
  keywords: string;
  browseNodeId?: string;
  preferredRankNames: string[];
  secondaryRankNames: string[];
  include: (title: string) => boolean;
};

const CATEGORY_QUERIES: CategoryQuery[] = [
  {
    category: 'Tシャツ',
    keywords: 'Tシャツ',
    browseNodeId: '2131436051',
    preferredRankNames: ['Tシャツ・カットソー', 'Tシャツ'],
    secondaryRankNames: ['アクティブシャツ・Tシャツ'],
    include: (title) =>
      /Tシャツ|Ｔシャツ|T-shirt|\bTee\b/i.test(title) &&
      !/インナー|肌着|アンダーシャツ|タンクトップ|キッズ|子供|ベビー/.test(title),
  },
  {
    category: 'パーカー',
    keywords: 'パーカー',
    browseNodeId: '10353072051',
    preferredRankNames: ['パーカー'],
    secondaryRankNames: ['トレーナー・パーカー'],
    include: (title) => /パーカー|パーカ|フーディ|hoodie/i.test(title) && !/ダウン/.test(title),
  },
  {
    category: 'ダウンパーカー',
    keywords: 'ダウンパーカー',
    preferredRankNames: ['ダウンジャケット', 'ダウンパーカー', 'ダウンコート', 'ダウンベスト'],
    secondaryRankNames: ['パーカー', 'コート・ジャケット'],
    include: (title) => /ダウン/.test(title) && /パーカー|パーカ|フーディ|フード|hoodie/i.test(title),
  },
  {
    category: 'スウェット',
    keywords: 'スウェット',
    preferredRankNames: ['スウェット', 'トレーナー'],
    secondaryRankNames: ['トレーナー・パーカー'],
    include: (title) =>
      /スウェット|トレーナー/.test(title) &&
      !/パジャマ|ルームウェア|上下セット|パーカー|フーディ|フード付き|パンツ|ズボン|ジョガー/.test(title),
  },
];

type RankedCandidate = AmazonCreatorsItem & {
  searchOrder: number;
  categorySalesRank: number | null;
  categorySalesRankName: string | null;
  rankPriority: number;
};

function affiliateUrl(item: AmazonCreatorsItem, partnerTag: string): string {
  if (item.detailPageUrl && item.detailPageUrl.includes('tag=')) return item.detailPageUrl;
  return `https://www.amazon.co.jp/dp/${item.asin}?tag=${encodeURIComponent(partnerTag)}&linkCode=ll2`;
}

function pickNodeRank(
  ranks: AmazonCreatorsNodeRank[],
  names: string[],
): AmazonCreatorsNodeRank | null {
  const matches = ranks.filter((rank) => rank.name && names.includes(rank.name));
  if (matches.length === 0) return null;
  return matches.reduce((best, current) => (current.salesRank < best.salesRank ? current : best));
}

export function assignCategorySalesRank(
  item: AmazonCreatorsItem,
  query: Pick<CategoryQuery, 'preferredRankNames' | 'secondaryRankNames'>,
): Pick<RankedCandidate, 'categorySalesRank' | 'categorySalesRankName' | 'rankPriority'> {
  const preferred = pickNodeRank(item.nodeRanks, query.preferredRankNames);
  if (preferred) {
    return {
      categorySalesRank: preferred.salesRank,
      categorySalesRankName: preferred.name,
      rankPriority: 0,
    };
  }
  const secondary = pickNodeRank(item.nodeRanks, query.secondaryRankNames);
  if (secondary) {
    return {
      categorySalesRank: secondary.salesRank,
      categorySalesRankName: secondary.name,
      rankPriority: 1,
    };
  }
  return {
    categorySalesRank: null,
    categorySalesRankName: null,
    rankPriority: 2,
  };
}

function titleDedupeKey(title: string | null): string | null {
  if (!title) return null;
  const normalized = title
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/\b(?:XXS|XS|S|M|L|XL|XXL|XXXL|[2-9]XL|[2-9]L)(?:-(?:XXS|XS|S|M|L|XL|XXL|XXXL|[2-9]XL|[2-9]L))?\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  return normalized.length >= 12 ? normalized : null;
}

export function dedupeByParentAsin<T extends { asin: string; parentAsin: string | null; title?: string | null }>(
  items: T[],
): T[] {
  const seenParents = new Set<string>();
  const seenTitles = new Set<string>();
  const unique: T[] = [];
  for (const item of items) {
    const parentKey = item.parentAsin || item.asin;
    const titleKey = titleDedupeKey(item.title ?? null);
    if (seenParents.has(parentKey)) continue;
    if (titleKey && seenTitles.has(titleKey)) continue;
    seenParents.add(parentKey);
    if (titleKey) seenTitles.add(titleKey);
    unique.push(item);
  }
  return unique;
}

export function sortByCategorySalesRank<T extends {
  rankPriority: number;
  categorySalesRank: number | null;
  websiteSalesRank: number | null;
  searchOrder: number;
}>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    if (a.rankPriority !== b.rankPriority) return a.rankPriority - b.rankPriority;
    if (a.categorySalesRank != null && b.categorySalesRank != null && a.categorySalesRank !== b.categorySalesRank) {
      return a.categorySalesRank - b.categorySalesRank;
    }
    if (a.categorySalesRank != null && b.categorySalesRank == null) return -1;
    if (a.categorySalesRank == null && b.categorySalesRank != null) return 1;
    if (a.websiteSalesRank != null && b.websiteSalesRank != null && a.websiteSalesRank !== b.websiteSalesRank) {
      return a.websiteSalesRank - b.websiteSalesRank;
    }
    if (a.websiteSalesRank != null && b.websiteSalesRank == null) return -1;
    if (a.websiteSalesRank == null && b.websiteSalesRank != null) return 1;
    return a.searchOrder - b.searchOrder;
  });
}

function toProduct(item: RankedCandidate, partnerTag: string): AmazonCreatorsPickProduct | null {
  if (!item.title) return null;
  return {
    asin: item.asin,
    parentAsin: item.parentAsin,
    title: item.title,
    imageUrl: item.imageUrl,
    price: item.price,
    detailPageUrl: affiliateUrl(item, partnerTag),
    categorySalesRank: item.categorySalesRank,
    categorySalesRankName: item.categorySalesRankName,
    websiteSalesRank: item.websiteSalesRank,
  };
}

async function collectCategoryCandidates(
  query: CategoryQuery,
  accessToken: string,
  config: NonNullable<ReturnType<typeof readAmazonCreatorsConfig>>,
): Promise<{ candidates: RankedCandidate[]; fetchedCount: number }> {
  const candidates: RankedCandidate[] = [];
  let fetchedCount = 0;

  for (let page = 1; page <= SEARCH_PAGE_LIMIT; page += 1) {
    if (page > 1) await sleep(REQUEST_GAP_MS);
    const items = await searchAmazonCreatorsItems(config, accessToken, {
      keywords: query.keywords,
      searchIndex: SEARCH_INDEX,
      browseNodeId: query.browseNodeId,
      itemPage: page,
      itemCount: 10,
    });
    fetchedCount += items.length;
    items.forEach((item, index) => {
      const title = item.title ?? '';
      if (!query.include(title)) return;
      const rank = assignCategorySalesRank(item, query);
      candidates.push({
        ...item,
        searchOrder: (page - 1) * 10 + index + 1,
        ...rank,
      });
    });

    if (dedupeByParentAsin(candidates).length >= AMAZON_CREATORS_PICK_TARGET_COUNT) break;
    if (items.length === 0) break;
  }

  return { candidates, fetchedCount };
}

export function emptyAmazonCreatorsPicksSnapshot(error: string | null): AmazonCreatorsPicksSnapshot {
  const now = new Date();
  return {
    updatedAt: now.toISOString(),
    expiresAt: now.toISOString(),
    source: 'cache',
    categories: AMAZON_CREATORS_PICK_CATEGORIES.map((category) => ({
      category,
      products: [],
      fetchedCount: 0,
      uniqueCount: 0,
    })),
    error,
  };
}

export function isSnapshotFresh(snapshot: AmazonCreatorsPicksSnapshot, now = Date.now()): boolean {
  const expiresAt = Date.parse(snapshot.expiresAt);
  return Number.isFinite(expiresAt) && expiresAt > now;
}

export async function fetchAmazonCreatorsPicksSnapshot(): Promise<AmazonCreatorsPicksSnapshot> {
  const config = readAmazonCreatorsConfig();
  if (!config) {
    throw new AmazonCreatorsError('Amazon Creators API の環境変数が設定されていません。');
  }

  const accessToken = await getAmazonCreatorsAccessToken(config);
  const categories: AmazonCreatorsPickCategoryResult[] = [];

  for (const [index, query] of CATEGORY_QUERIES.entries()) {
    if (index > 0) await sleep(REQUEST_GAP_MS);
    const { candidates, fetchedCount } = await collectCategoryCandidates(query, accessToken, config);
    const ranked = sortByCategorySalesRank(dedupeByParentAsin(candidates));
    const products = ranked
      .map((item) => toProduct(item, config.partnerTag))
      .filter((item): item is AmazonCreatorsPickProduct => item !== null)
      .slice(0, AMAZON_CREATORS_PICK_TARGET_COUNT);

    categories.push({
      category: query.category,
      products,
      fetchedCount,
      uniqueCount: products.length,
    });
  }

  const updatedAt = new Date();
  return {
    updatedAt: updatedAt.toISOString(),
    expiresAt: new Date(updatedAt.getTime() + SNAPSHOT_MAX_AGE_MS).toISOString(),
    source: 'api',
    categories,
    error: null,
  };
}
