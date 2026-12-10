export const JP_AMAZON_TAG = 'designshelf-22';

export function jpAmazonDp(asin: string): string {
  return `https://www.amazon.co.jp/dp/${asin}?tag=${JP_AMAZON_TAG}&linkCode=ll2`;
}

export function usAmazonDp(asin: string): string {
  return `https://www.amazon.com/dp/${asin}`;
}