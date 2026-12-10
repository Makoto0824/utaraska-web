/** Amazon.com「Roaring Tiger」系（/odd/en 用） */
import { usAmazonDp } from '@/lib/designshelf/amazonLinks';
import type { EnOffer } from '@/lib/designshelf/enUsOffers';

/** odd id 337 … TIGER 白文字相当（明るい文字） */
export const HOERU_TORA_US_WHITE_OFFERS: EnOffer[] = [
  { name: 'T-Shirt', price: '$18.99', asin: 'B0HTG6JSYW', category: 'tshirt' },
  { name: 'Heavyweight T-Shirt', price: '$21.99', asin: 'B0HTV9L1HZ', category: 'other' },
  { name: 'Long Sleeve', price: '$21.99', asin: 'B0HTTXWQWD', category: 'longsleeve' },
  { name: 'Sweatshirt', price: '$31.99', asin: 'B0HTV9HBYT', category: 'sweat' },
  { name: 'Hoodie', price: '$31.99', asin: 'B0HTV42S3X', category: 'hoodie' },
];

/** odd id 338 … TIGER 黒文字相当 */
export const HOERU_TORA_US_BLACK_OFFERS: EnOffer[] = [
  { name: 'T-Shirt', price: '$18.99', asin: 'B0HTG15831', category: 'tshirt' },
  { name: 'Heavyweight T-Shirt', price: '$21.99', asin: 'B0HTV6S8RR', category: 'other' },
  { name: 'Long Sleeve', price: '$21.99', asin: 'B0HTV4VGBN', category: 'longsleeve' },
  { name: 'Sweatshirt', price: '$31.99', asin: 'B0HTTRCG6K', category: 'sweat' },
  { name: 'Hoodie', price: '$31.99', asin: 'B0HTTZJJS4', category: 'hoodie' },
  { name: 'Zip Hoodie', price: '$33.99', asin: 'B0HTV2NCLF', category: 'ziphoodie' },
];

export const hoeruToraUsPrimaryLink = {
  white: usAmazonDp('B0HTG6JSYW'),
  black: usAmazonDp('B0HTG15831'),
} as const;