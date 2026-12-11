/**
 * Amazon 商品 URL 生成（マーケット別 ASIN を混在させないこと）。
 * - JP: amazon.co.jp の ASIN のみ jpAmazonDp に渡す
 * - US: amazon.com の ASIN のみ usAmazonDp に渡す
 */
export const JP_AMAZON_TAG = 'designshelf-22';

const ASIN_RE = /^B0[A-Z0-9]{8,9}$/;

function assertAsin(asin: string, market: 'JP' | 'US'): void {
  if (process.env.NODE_ENV === 'development' && !ASIN_RE.test(asin)) {
    console.warn(`[amazonLinks] Invalid ${market} ASIN format: ${asin}`);
  }
}

export function jpAmazonDp(asin: string): string {
  assertAsin(asin, 'JP');
  return `https://www.amazon.co.jp/dp/${asin}?tag=${JP_AMAZON_TAG}&linkCode=ll2`;
}

export function usAmazonDp(asin: string): string {
  assertAsin(asin, 'US');
  return `https://www.amazon.com/dp/${asin}`;
}