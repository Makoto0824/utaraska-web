/**
 * Amazon Creators API クライアント。
 * 秘密情報はログに出さない。
 */

const TOKEN_URL_BY_VERSION: Record<string, string> = {
  '3.1': 'https://api.amazon.com/auth/o2/token',
  '3.2': 'https://api.amazon.co.uk/auth/o2/token',
  '3.3': 'https://api.amazon.co.jp/auth/o2/token',
};

const SEARCH_ITEMS_URL = 'https://creatorsapi.amazon/catalog/v1/searchItems';
const GET_ITEMS_URL = 'https://creatorsapi.amazon/catalog/v1/getItems';
const OAUTH_SCOPE = 'creatorsapi::default';
const REQUEST_TIMEOUT_MS = 15000;

export type AmazonCreatorsConfig = {
  credentialId: string;
  credentialSecret: string;
  partnerTag: string;
  credentialVersion: string;
  marketplace: string;
};

export type AmazonCreatorsNodeRank = {
  id: string | null;
  name: string | null;
  salesRank: number;
};

export type AmazonCreatorsItem = {
  asin: string;
  parentAsin: string | null;
  title: string | null;
  imageUrl: string | null;
  price: string | null;
  detailPageUrl: string | null;
  websiteSalesRank: number | null;
  nodeRanks: AmazonCreatorsNodeRank[];
};

export class AmazonCreatorsError extends Error {
  readonly httpStatus?: number;
  readonly reason?: string;

  constructor(message: string, httpStatus?: number, reason?: string) {
    super(message);
    this.name = 'AmazonCreatorsError';
    this.httpStatus = httpStatus;
    this.reason = reason;
  }
}

type TokenCache = {
  accessToken: string;
  expiresAt: number;
};

let tokenCache: TokenCache | null = null;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : null;
}

function readDisplayValue(value: unknown): string | null {
  const record = asRecord(value);
  const displayValue = record?.displayValue;
  return typeof displayValue === 'string' && displayValue.length > 0 ? displayValue : null;
}

function readImageUrl(images: unknown): string | null {
  const record = asRecord(images);
  const primary = asRecord(record?.primary);
  for (const size of ['large', 'medium', 'small'] as const) {
    const image = asRecord(primary?.[size]);
    const url = image?.url;
    if (typeof url === 'string' && url.length > 0) return url;
  }
  return null;
}

function readPrice(offersV2: unknown): string | null {
  const listings = asRecord(offersV2)?.listings;
  if (!Array.isArray(listings) || listings.length === 0) return null;
  const listing = asRecord(listings[0]);
  const money = asRecord(asRecord(listing?.price)?.money);
  const displayAmount = money?.displayAmount;
  if (typeof displayAmount === 'string' && displayAmount.length > 0) return displayAmount;
  const amount = money?.amount;
  const currency = money?.currency;
  if (typeof amount === 'number' && typeof currency === 'string') return `${amount} ${currency}`;
  return null;
}

function readNodeRanks(browseNodeInfo: unknown): AmazonCreatorsNodeRank[] {
  const nodes = asRecord(browseNodeInfo)?.browseNodes;
  if (!Array.isArray(nodes)) return [];
  const ranks: AmazonCreatorsNodeRank[] = [];
  for (const node of nodes) {
    const record = asRecord(node);
    if (!record || typeof record.salesRank !== 'number') continue;
    ranks.push({
      id: typeof record.id === 'string' ? record.id : null,
      name:
        typeof record.displayName === 'string'
          ? record.displayName
          : typeof record.contextFreeName === 'string'
            ? record.contextFreeName
            : null,
      salesRank: record.salesRank,
    });
  }
  return ranks;
}

export function parseAmazonCreatorsItem(value: unknown): AmazonCreatorsItem | null {
  const record = asRecord(value);
  if (!record || typeof record.asin !== 'string' || record.asin.length === 0) return null;
  const website = asRecord(asRecord(record.browseNodeInfo)?.websiteSalesRank);
  return {
    asin: record.asin,
    parentAsin: typeof record.parentASIN === 'string' ? record.parentASIN : null,
    title: readDisplayValue(asRecord(record.itemInfo)?.title),
    imageUrl: readImageUrl(record.images),
    price: readPrice(record.offersV2),
    detailPageUrl: typeof record.detailPageURL === 'string' ? record.detailPageURL : null,
    websiteSalesRank: typeof website?.salesRank === 'number' ? website.salesRank : null,
    nodeRanks: readNodeRanks(record.browseNodeInfo),
  };
}

export function readAmazonCreatorsConfig(): AmazonCreatorsConfig | null {
  const credentialId = process.env.AMAZON_CREATORS_CREDENTIAL_ID?.trim() ?? '';
  const credentialSecret = process.env.AMAZON_CREATORS_CREDENTIAL_SECRET?.trim() ?? '';
  const partnerTag = process.env.AMAZON_CREATORS_PARTNER_TAG?.trim() ?? '';
  const credentialVersion = process.env.AMAZON_CREATORS_CREDENTIAL_VERSION?.trim() || '3.3';
  const marketplace = process.env.AMAZON_CREATORS_MARKETPLACE?.trim() || 'www.amazon.co.jp';
  if (!credentialId || !credentialSecret || !partnerTag) return null;
  if (!TOKEN_URL_BY_VERSION[credentialVersion]) return null;
  return { credentialId, credentialSecret, partnerTag, credentialVersion, marketplace };
}

async function fetchJson(url: string, init: RequestInit): Promise<{ status: number; body: unknown }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, { ...init, signal: controller.signal, cache: 'no-store' });
    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }
    return { status: response.status, body };
  } finally {
    clearTimeout(timer);
  }
}

function apiError(status: number, body: unknown, fallback: string): AmazonCreatorsError {
  const record = asRecord(body);
  const errors = record?.errors;
  const first = Array.isArray(errors) ? asRecord(errors[0]) : null;
  const reason =
    (typeof record?.reason === 'string' && record.reason) ||
    (typeof first?.code === 'string' && first.code) ||
    (typeof record?.type === 'string' && record.type) ||
    undefined;
  const message =
    (typeof record?.message === 'string' && record.message) ||
    (typeof first?.message === 'string' && first.message) ||
    fallback;
  return new AmazonCreatorsError(message, status, reason);
}

export async function getAmazonCreatorsAccessToken(config: AmazonCreatorsConfig): Promise<string> {
  const now = Date.now();
  if (tokenCache && tokenCache.expiresAt > now + 60_000) return tokenCache.accessToken;

  const tokenUrl = TOKEN_URL_BY_VERSION[config.credentialVersion];
  const { status, body } = await fetchJson(tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'client_credentials',
      client_id: config.credentialId,
      client_secret: config.credentialSecret,
      scope: OAUTH_SCOPE,
    }),
  });
  const record = asRecord(body);
  const accessToken = record?.access_token;
  if (status >= 200 && status < 300 && typeof accessToken === 'string' && accessToken.length > 0) {
    const expiresIn = typeof record?.expires_in === 'number' ? record.expires_in : 3600;
    tokenCache = { accessToken, expiresAt: now + expiresIn * 1000 };
    return accessToken;
  }
  throw apiError(status, body, 'アクセストークンの取得に失敗しました。');
}

const ITEM_RESOURCES = [
  'itemInfo.title',
  'images.primary.medium',
  'images.primary.large',
  'offersV2.listings.price',
  'browseNodeInfo.browseNodes.salesRank',
  'browseNodeInfo.websiteSalesRank',
  'parentASIN',
];

export async function searchAmazonCreatorsItems(
  config: AmazonCreatorsConfig,
  accessToken: string,
  params: {
    keywords: string;
    searchIndex: string;
    itemPage: number;
    itemCount?: number;
    browseNodeId?: string;
  },
): Promise<AmazonCreatorsItem[]> {
  const { status, body } = await fetchJson(SEARCH_ITEMS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'x-marketplace': config.marketplace,
    },
    body: JSON.stringify({
      partnerTag: config.partnerTag,
      marketplace: config.marketplace,
      keywords: params.keywords,
      searchIndex: params.searchIndex,
      itemCount: params.itemCount ?? 10,
      itemPage: params.itemPage,
      ...(params.browseNodeId ? { browseNodeId: params.browseNodeId } : {}),
      resources: ITEM_RESOURCES,
    }),
  });

  if (status < 200 || status >= 300) {
    throw apiError(status, body, 'SearchItems に失敗しました。');
  }

  const items = asRecord(asRecord(body)?.searchResult)?.items;
  if (!Array.isArray(items)) return [];
  return items.map(parseAmazonCreatorsItem).filter((item): item is AmazonCreatorsItem => item !== null);
}

export async function getAmazonCreatorsItems(
  config: AmazonCreatorsConfig,
  accessToken: string,
  asins: string[],
): Promise<AmazonCreatorsItem[]> {
  if (asins.length === 0) return [];
  const { status, body } = await fetchJson(GET_ITEMS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'x-marketplace': config.marketplace,
    },
    body: JSON.stringify({
      partnerTag: config.partnerTag,
      marketplace: config.marketplace,
      itemIds: asins.slice(0, 10),
      resources: ITEM_RESOURCES,
    }),
  });

  if (status < 200 || status >= 300) {
    throw apiError(status, body, 'GetItems に失敗しました。');
  }

  const items = asRecord(asRecord(body)?.itemsResult)?.items;
  if (!Array.isArray(items)) return [];
  return items.map(parseAmazonCreatorsItem).filter((item): item is AmazonCreatorsItem => item !== null);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
