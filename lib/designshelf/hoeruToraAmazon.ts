/** 「虎 トラ 和柄 スカジャン風 吠える猛虎 おもしろ かわいいイラスト」Amazon 掲載用 */

export const HOERU_TORA_TITLE_BASE = '虎 トラ 和柄 スカジャン風 吠える猛虎 おもしろ かわいいイラスト';

const HOERU_TORA_BRAND_RH =
  'p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3';

/** イラスト下「TIGER」の文字色（50_tiger2a＝黒文字 / 50_tiger2b＝白文字） */
export type HoeruToraTigerTextColor = 'black' | 'white';

type MerchSlot = 'tshirt' | 'longsleeve' | 'sweat' | 'hoodie' | 'ziphoodie';

export function hoeruToraMerchLink(asin: string, customId: string): string {
  return `https://www.amazon.co.jp/dp/${asin}?customId=${customId}&customizationToken=MC_Assembly_1%23${customId}&th=1&psc=1&linkCode=ll2&tag=designshelf-22`;
}

export function hoeruToraTitleSearchLink(garmentSuffix: string): string {
  const k = encodeURIComponent(`${HOERU_TORA_TITLE_BASE} ${garmentSuffix}`);
  return `https://www.amazon.co.jp/s?k=${k}&rh=${HOERU_TORA_BRAND_RH}`;
}

/** ほえる虎（白文字）公式 Instagram */
export const HOERU_TORA_WHITE_INSTAGRAM =
  'https://www.instagram.com/p/DghzP47E2od/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==';

/**
 * Amazon 掲載。型ごとに ASIN が分かれ、黒文字／白文字で customId が別。
 * （ユーザー確認済み URL より）
 */
const HOERU_TORA_MERCH: Record<
  MerchSlot,
  Record<HoeruToraTigerTextColor, { asin: string; customId: string }>
> = {
  tshirt: {
    white: { asin: 'B0HTFYQH5G', customId: 'B0FJKL4LWG' },
    black: { asin: 'B0HTGB4BGV', customId: 'B0FJL7RLK9' },
  },
  longsleeve: {
    white: { asin: 'B0HTG9HPVL', customId: 'B078RWLY49' },
    black: { asin: 'B0HTG25M1P', customId: 'B078RWTFSV' },
  },
  sweat: {
    white: { asin: 'B0HTG5DLH4', customId: 'B078RZCQZR' },
    black: { asin: 'B0HTGFD9Y4', customId: 'B0FHPK3XWN' },
  },
  hoodie: {
    white: { asin: 'B0HTQWJ8ZV', customId: 'B078RXQC7K' },
    black: { asin: 'B0HTFZV9H3', customId: 'B0FHTJ9SL4' },
  },
  ziphoodie: {
    white: { asin: 'B0HTQYR46K', customId: 'B07P7YGFHL' },
    black: { asin: 'B0HTV9Z2RK', customId: 'B07PC7MJKM' },
  },
};

const MERCH_SLOT_BY_OFFER_NAME: Record<string, MerchSlot> = {
  Tシャツ: 'tshirt',
  長袖Tシャツ: 'longsleeve',
  トレーナー: 'sweat',
  パーカー: 'hoodie',
  ジップパーカー: 'ziphoodie',
};

function merchFor(slot: MerchSlot, tigerText: HoeruToraTigerTextColor): string {
  const { asin, customId } = HOERU_TORA_MERCH[slot][tigerText];
  return hoeruToraMerchLink(asin, customId);
}

function offersFor(tigerText: HoeruToraTigerTextColor) {
  const rows = [
    { name: 'Tシャツ', price: '¥2,300' },
    { name: '長袖Tシャツ', price: '¥2,750' },
    { name: 'トレーナー', price: '¥3,960' },
    { name: 'パーカー', price: '¥4,400' },
    { name: 'ジップパーカー', price: '¥4,600' },
  ] as const;

  return rows.map((row) => ({
    ...row,
    amazonLink: merchFor(MERCH_SLOT_BY_OFFER_NAME[row.name], tigerText),
  }));
}

/** odd id 337 … 50_tiger2b／TIGER 白文字 */
export const HOERU_TORA_WHITE_OFFERS = offersFor('white');

/** odd id 338 … 50_tiger2a／TIGER 黒文字 */
export const HOERU_TORA_BLACK_OFFERS = offersFor('black');

export const hoeruToraPrimaryMerchLink = {
  white: merchFor('tshirt', 'white'),
  black: merchFor('tshirt', 'black'),
} as const;

/** 壁紙・関連グッズ導線（シリーズ一覧） */
export const HOERU_TORA_SERIES_SEARCH = `https://www.amazon.co.jp/s?k=${encodeURIComponent(HOERU_TORA_TITLE_BASE)}&rh=${HOERU_TORA_BRAND_RH}`;