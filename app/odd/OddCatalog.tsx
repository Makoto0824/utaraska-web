'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { UtaraskaCorporateLink } from '@/lib/designshelf/UtaraskaCorporateLink';
import { ShopRegionSwitch } from '@/lib/designshelf/ShopRegionSwitch';
import { ORIGINAL_ART_CATALOG, ORIGINAL_ART_PRODUCT_IDS, type OriginalArtCatalogEntry } from '@/lib/designshelf/originalArtCatalog';
import {
  BASE_FIGURE_PIN_ORDER,
  BASE_FIGURE_PRODUCTS,
  BASE_FIGURE_PRODUCT_IDS,
} from '@/lib/designshelf/baseFiguresCatalog';
import {
  ODD_HOOPERS_PIN_ORDER,
  ODD_HOOPERS_PRODUCTS,
  ODD_HOOPERS_PRODUCT_IDS,
} from '@/lib/designshelf/oddHoopersCatalog';
import {
  HOERU_TORA_BLACK_OFFERS,
  HOERU_TORA_WHITE_INSTAGRAM,
  HOERU_TORA_WHITE_OFFERS,
  hoeruToraPrimaryMerchLink,
} from '@/lib/designshelf/hoeruToraAmazon';
import { jpAmazonDp } from '@/lib/designshelf/amazonLinks';
import {
  YURU_STYLE_JP_GAP_PRODUCTS,
  YURU_STYLE_JP_NEW_PRODUCT_IDS,
} from '@/lib/designshelf/yuruStyleJapanGapCatalog';
import {
  trackCouponLineClick,
  type CouponLineButtonLocation,
} from '@/lib/designshelf/couponLineAnalytics';
import { MakingJournalSection } from './MakingJournalSection';
import { OddNoteNavLink } from './OddNoteNavLink';

function isBaseStoreLink(link: string): boolean {
  return link.includes('store.utaraska.co.jp');
}

function getPurchaseLinkMeta(link: string, itemName: string) {
  if (isBaseStoreLink(link)) {
    return {
      ariaLabel: `BASEストアで${itemName}を見る`,
      buttonClass: 'base-btn',
      label: (
        <>
          BASE
          <br />
          で見る
        </>
      ),
    };
  }
  return {
    ariaLabel: `Amazonで${itemName}を見る`,
    buttonClass: 'amazon-btn',
    label: (
      <>
        Amazon
        <br />
        で見る
      </>
    ),
  };
}

function buildOriginalArtProduct(entry: OriginalArtCatalogEntry) {
  const root = `/designshelf/images/original/${entry.folder}`;
  const imageFile = `figure.${entry.imageExt}`;
  const imageUrl = `${root}/${imageFile}`;
  const storeUrl = `https://store.utaraska.co.jp/items/${entry.baseItemId}`;

  return {
    id: entry.id,
    title: entry.title,
    brand: entry.brand ?? 'utaraska odd',
    image: imageUrl,
    designImage: imageUrl,
    price: entry.price,
    amazonLink: storeUrl,
    jpAssets: {
      root,
      design: imageFile,
      slots: {
        original: imageFile,
      },
    },
    carouselImages: [imageUrl],
    features: [...entry.features],
    description: entry.description,
    variations: [
      {
        name: '原画',
        price: entry.price,
        amazonLink: storeUrl,
      },
    ],
  };
}

const ORIGINAL_ART_PRODUCTS = ORIGINAL_ART_CATALOG.map(buildOriginalArtProduct);

const ODD_TOY_FIGURE_FEATURES = [
  '手のひらサイズのオリジナルフィギュア。3Dプリントと手塗りで、一点ずつ手作業で仕上げています。',
  '頭部にボールチェーン付き。置いて飾るほか、バッグチャームとしても使えます。',
] as const;

const ODD_TOY_FIGURE_DESCRIPTION = `オリジナルキャラクターを立体化した、手のひらサイズのフィギュアです。

キャラクターデザインから3Dモデルの調整、3Dプリント、塗装まで、一点ずつ手作業で仕上げています。

頭部にはボールチェーンが付いているため、バッグなどに取り付けたり、フックに掛けて飾ったりすることもできます。フィギュアとして置いて楽しむだけでなく、チャームとしても使用できます。

3Dプリンターならではの積層跡や、手塗りによる色ムラ、筆跡などがあります。量産品にはない個体差も含めて、作品の風合いとしてお楽しみください。

【商品詳細】
サイズ：高さ約8cm
素材：PLA、金属製ボールチェーン
制作方法：3Dプリント、手作業による塗装
付属品：ボールチェーン
数量：1点`;

type OddToyFigureProductOptions = {
  ballChain?: boolean;
  price?: string;
  features?: readonly string[];
  description?: string;
};

const ODD_TOY_FIGURE_STANDALONE_BODY = `キャラクターデザインから3Dモデルの調整、3Dプリント、塗装まで、一点ずつ手作業で仕上げています。

3Dプリンターならではの積層跡や、手塗りによる色ムラ、筆跡などがあります。量産品にはない個体差も含めて、作品の風合いとしてお楽しみください。

【商品詳細】
サイズ：高さ約10cm
素材：PLA
制作方法：3Dプリント、手作業による塗装
数量：1点`;

function buildOddToySamuraiFigureOptions(characterName: string): OddToyFigureProductOptions {
  return {
    ballChain: false,
    price: '¥9,800',
    features: [
      `戦国武将 ${characterName} の手のひらサイズフィギュア。3Dプリントと手塗りで、一点ずつ手作業で仕上げています。`,
    ],
    description: `戦国武将 ${characterName} 手のひらサイズのフィギュアです。

${ODD_TOY_FIGURE_STANDALONE_BODY}`,
  };
}

const BURABURA_FIGURE_DESCRIPTION_1 =
  'ぶらぶらシリーズ　＃1手のひらサイズのフィギュアです。キャラクターデザインから3Dモデルの調整、3Dプリント、塗装まで、一点ずつ手作業で仕上げています。3Dプリンターならではの積層跡や、手塗りによる色ムラ、筆跡などがあります。量産品にはない個体差も含めて、作品の風合いとしてお楽しみください。【商品詳細】サイズ：高さ約6cm　幅約5cm素材：PLA制作方法：3Dプリント、手作業による塗装【ご購入前にご確認ください】・強い力を加えたり、落下させたりすると破損する場合があります。・高温になる場所や、直射日光の当たる場所での保管はお避けください。・写真と実物では、画面環境により色味が多少異なる場合があります。・細かな造形や塗装状態は掲載写真をご確認ください。';

const BURABURA_FIGURE_DESCRIPTION_2 =
  'ぶらぶらシリーズ　＃2手のひらサイズのフィギュアです。キャラクターデザインから3Dモデルの調整、3Dプリント、塗装まで、一点ずつ手作業で仕上げています。3Dプリンターならではの積層跡や、手塗りによる色ムラ、筆跡などがあります。量産品にはない個体差も含めて、作品の風合いとしてお楽しみください。【商品詳細】サイズ：高さ約6cm　幅約5cm素材：PLA制作方法：3Dプリント、手作業による塗装【ご購入前にご確認ください】・強い力を加えたり、落下させたりすると破損する場合があります。・高温になる場所や、直射日光の当たる場所での保管はお避けください。・写真と実物では、画面環境により色味が多少異なる場合があります。・細かな造形や塗装状態は掲載写真をご確認ください。';

const BURABURA_FIGURE_DESCRIPTION_3 =
  'ぶらぶらシリーズ　＃3手のひらサイズのフィギュアです。キャラクターデザインから3Dモデルの調整、3Dプリント、塗装まで、一点ずつ手作業で仕上げています。3Dプリンターならではの積層跡や、手塗りによる色ムラ、筆跡などがあります。量産品にはない個体差も含めて、作品の風合いとしてお楽しみください。【商品詳細】サイズ：高さ約6cm　幅約5cm素材：PLA制作方法：3Dプリント、手作業による塗装【ご購入前にご確認ください】・強い力を加えたり、落下させたりすると破損する場合があります。・高温になる場所や、直射日光の当たる場所での保管はお避けください。・写真と実物では、画面環境により色味が多少異なる場合があります。・細かな造形や塗装状態は掲載写真をご確認ください。';

const BURABURA_FIGURE_DESCRIPTION_4 =
  'ぶらぶらシリーズ　＃4手のひらサイズのフィギュアです。キャラクターデザインから3Dモデルの調整、3Dプリント、塗装まで、一点ずつ手作業で仕上げています。3Dプリンターならではの積層跡や、手塗りによる色ムラ、筆跡などがあります。量産品にはない個体差も含めて、作品の風合いとしてお楽しみください。【商品詳細】サイズ：高さ約6cm　幅約5cm素材：PLA制作方法：3Dプリント、手作業による塗装【ご購入前にご確認ください】・強い力を加えたり、落下させたりすると破損する場合があります。・高温になる場所や、直射日光の当たる場所での保管はお避けください。・写真と実物では、画面環境により色味が多少異なる場合があります。・細かな造形や塗装状態は掲載写真をご確認ください。';

function buildOddToyBuraburaFigureOptions(seriesNumber: number, description: string): OddToyFigureProductOptions {
  return {
    ballChain: false,
    price: '¥3,500',
    features: [
      `ぶらぶらシリーズ #${seriesNumber}。手のひらサイズのフィギュア。3Dプリントと手塗りで、一点ずつ手作業で仕上げています。`,
      '高さ約6cm・幅約5cm。PLA素材の3Dプリントと手作業による塗装。',
    ],
    description,
  };
}

const OSUWARI_TOY_010_DESCRIPTION =
  'おすわりシリーズ　タイガー手のひらサイズのフィギュアです。キャラクターデザインから3Dモデルの調整、3Dプリント、塗装まで、一点ずつ手作業で仕上げています。3Dプリンターならではの積層跡や、手塗りによる色ムラ、筆跡などがあります。量産品にはない個体差も含めて、作品の風合いとしてお楽しみください。【商品詳細】サイズ：高さ約5cm素材：PLA制作方法：3Dプリント、手作業による塗装【ご購入前にご確認ください】・強い力を加えたり、落下させたりすると破損する場合があります。・高温になる場所や、直射日光の当たる場所での保管はお避けください。・写真と実物では、画面環境により色味が多少異なる場合があります。・細かな造形や塗装状態は掲載写真をご確認ください。';

function buildOddToyOsuwariFigureOptions(description: string): OddToyFigureProductOptions {
  return {
    ballChain: false,
    price: '¥2,800',
    features: [
      'おすわりシリーズ タイガー。手のひらサイズのフィギュア。3Dプリントと手塗りで、一点ずつ手作業で仕上げています。',
      '高さ約5cm。PLA素材の3Dプリントと手作業による塗装。',
    ],
    description,
  };
}

function buildOddToyFigureProduct(
  id: number,
  toyNumber: string,
  folderNum: number,
  baseItemId: string,
  photoCount = 5,
  options: OddToyFigureProductOptions = {},
) {
  const price = options.price ?? '¥3,500';
  const features = options.features ?? ODD_TOY_FIGURE_FEATURES;
  const description = options.description ?? ODD_TOY_FIGURE_DESCRIPTION;
  const root = `/designshelf/images/toys/${folderNum}`;
  const carouselImages = Array.from({ length: photoCount }, (_, index) => {
    if (index === 0) return `${root}/figure.jpg`;
    return `${root}/photo-${index + 1}.jpg`;
  });
  const designPhoto = photoCount <= 1 ? 'figure.jpg' : `photo-${photoCount}.jpg`;
  const storeUrl = `https://store.utaraska.co.jp/items/${baseItemId}`;
  const title = `utaraska odd toys ${toyNumber}`;

  return {
    id,
    title,
    brand: 'utaraska odd',
    image: `${root}/figure.jpg`,
    designImage: `${root}/photo-2.jpg`,
    price,
    amazonLink: storeUrl,
    jpAssets: {
      root,
      design: designPhoto,
      slots: {
        figure: 'figure.jpg',
      },
    },
    carouselImages,
    features: [...features],
    description,
    variations: [
      {
        name: 'フィギュア',
        price,
        amazonLink: storeUrl,
      },
    ],
  };
}

/** タップ時はカルーセル表示中の画像をシンプル拡大（風神雷神などと同じ） */
const SIMPLE_IMAGE_POPUP_PRODUCT_IDS = new Set([
  102, 103, 104, 105, 106, 107, 108, 112, 113, 114, 117, 128, 129, 130, 131, 132, 133, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 263, 264, 265, 266, 267, 268, 271, 272, 273, 274, 275,   276,
  323,
  324,
  325,
  337,
  338,
  339,
  340,
  341,
  342,
  343,
  344,
  345,
  346,
  347,
  348,
  349,
  350,
  351,
  352,
  353,
  354,
  355,
  ...ORIGINAL_ART_CATALOG.map((entry) => entry.id),
  ...ODD_HOOPERS_PRODUCT_IDS,
  ...BASE_FIGURE_PRODUCT_IDS,
]);

/** 期間限定以外で NEW バッジを付ける商品（Amazon 差分追加分のみ） */
const NEW_BADGE_PRODUCT_IDS = new Set<number>(YURU_STYLE_JP_NEW_PRODUCT_IDS);

/** 売り切れ表示（#002 / #004 / #006 / #007 / #009 / #011-2） */
const SOLD_OUT_PRODUCT_IDS = new Set([149, 151, 264, 265, 267, 272]);

function isSoldOutProduct(product: { id: number }): boolean {
  return SOLD_OUT_PRODUCT_IDS.has(product.id);
}

function showsNewBadge(product: { id: number; endDate?: string }): boolean {
  if (product.endDate) return false;
  if (isSoldOutProduct(product)) return false;
  return NEW_BADGE_PRODUCT_IDS.has(product.id);
}

/** バリエーションに videoUrl がなくても商品単位のリールを一覧末尾に1本出す対象 */
const PRODUCT_REEL_FALLBACK_IDS = new Set([128, 129, 130, 131, 132, 133, 325]);

/** 長袖Tシャツ3商品（102・132・133）。長袖フィルタ時は一覧末尾の共有リールを出さない（132・133でフォールバックが出ていた） */
const NO_SHARED_REEL_WHEN_LONGSLEEVE_FILTER_IDS = new Set([102, 132, 133]);

/** トレーナーフィルタ時は一覧末尾の共有リールを出さない（132 はトレーナー行に video がなくフォールバックで出ていた） */
const NO_SHARED_REEL_WHEN_SWEAT_FILTER_IDS = new Set([132]);

type ClothingSlot = 'tshirt' | 'longsleeve' | 'sweat' | 'hoodie' | 'ziphoodie';
type WearFilterId = 'all' | ClothingSlot | 'figure' | 'original';

/** public/designshelf/images 配下の統一構成: root + design + jp/slots */
type JpAssetsConfig = {
  root: string;
  design: string;
  slots: Partial<Record<ClothingSlot | 'figure' | 'original', string>>;
  /** 「すべて」絞り込み時、スロット画像より前に挿入する URL（サイトルートからの絶対パス） */
  carouselPrefix?: string[];
  /** 「すべて」絞り込み時、このスロットを先頭にする */
  leadSlotInAll?: ClothingSlot;
  /** 型別フィルタ時、スロット画像の前に挿入（root からの相対ファイル名） */
  carouselPrefixByWear?: Partial<Record<ClothingSlot, string[]>>;
};

const JP_SLOT_ORDER: ClothingSlot[] = ['tshirt', 'longsleeve', 'sweat', 'hoodie', 'ziphoodie'];

const WEAR_FILTER_OPTIONS: { id: WearFilterId; label: string }[] = [
  { id: 'all', label: 'すべて' },
  { id: 'tshirt', label: 'Tシャツ' },
  { id: 'longsleeve', label: '長袖Tシャツ' },
  { id: 'sweat', label: 'トレーナー' },
  { id: 'hoodie', label: 'パーカー' },
  { id: 'ziphoodie', label: 'ジップパーカー' },
  { id: 'figure', label: 'フィギュア' },
  { id: 'original', label: '原画' },
];

const DEFAULT_WEAR_FILTER: WearFilterId = 'tshirt';

const WEAR_FILTER_ID_SET = new Set<WearFilterId>(WEAR_FILTER_OPTIONS.map((option) => option.id));

function parseWearFilterFromCategoryParam(param: string | null): WearFilterId {
  if (param && WEAR_FILTER_ID_SET.has(param as WearFilterId)) {
    return param as WearFilterId;
  }
  return DEFAULT_WEAR_FILTER;
}

function buildOddCategoryHref(filter: WearFilterId): string {
  if (filter === DEFAULT_WEAR_FILTER) return '/odd';
  return `/odd?category=${filter}`;
}

type WearTagSource = {
  title: string;
  variations?: { name: string }[];
  jpAssets?: JpAssetsConfig;
};

const CLOTHING_SLOT_TO_WEAR: Record<ClothingSlot, WearFilterId> = {
  tshirt: 'tshirt',
  longsleeve: 'longsleeve',
  sweat: 'sweat',
  hoodie: 'hoodie',
  ziphoodie: 'ziphoodie',
};

function wearTagsFromJpAssetSlots(jp: JpAssetsConfig): Set<WearFilterId> {
  const tags = new Set<WearFilterId>();
  for (const slot of JP_SLOT_ORDER) {
    const file = jp.slots[slot];
    if (file && file !== jp.design) {
      tags.add(CLOTHING_SLOT_TO_WEAR[slot]);
    }
  }
  return tags;
}

function getProductWearTags(product: WearTagSource): Set<WearFilterId> {
  const tags = new Set<WearFilterId>();
  const vars = product.variations;
  if (vars && vars.length > 0) {
    for (const v of vars) {
      const n = v.name;
      if (n === 'Tシャツ') tags.add('tshirt');
      if (n.includes('長袖')) tags.add('longsleeve');
      if (n === 'トレーナー') tags.add('sweat');
      if (n === 'パーカー') tags.add('hoodie');
      if (n === 'ジップパーカー') tags.add('ziphoodie');
      if (n === 'フィギュア' || n.includes('フィギュア')) tags.add('figure');
      if (n === '原画' || n.includes('原画')) tags.add('original');
    }
  } else {
    const t = product.title;
    if (t.includes('フィギュア')) {
      tags.add('figure');
    } else if (t.includes('KAO CLUB') || t.startsWith('SHAREZOH')) {
      tags.add('original');
    } else if (t.includes('トレーナー')) {
      tags.add('sweat');
    } else if (t.includes('パーカー') || t.includes('パーカ')) {
      tags.add('hoodie');
    } else {
      tags.add('tshirt');
    }
  }
  if (product.jpAssets) {
    for (const tag of wearTagsFromJpAssetSlots(product.jpAssets)) {
      tags.add(tag);
    }
  }
  if (tags.size === 0) tags.add('tshirt');
  return tags;
}

function matchesWearFilter(tags: Set<WearFilterId>, filter: WearFilterId): boolean {
  if (filter === 'all') return true;
  return tags.has(filter);
}

function getResolvedCarouselImages(
  product: { carouselImages?: string[]; jpAssets?: JpAssetsConfig },
  wearFilter: WearFilterId
): string[] {
  const fallback = product.carouselImages ?? [];
  const jp = product.jpAssets;
  if (wearFilter === 'figure' || wearFilter === 'original') {
    if (fallback.length > 0) return fallback;
    const slotKey = wearFilter === 'figure' ? 'figure' : 'original';
    if (jp?.slots?.[slotKey]) {
      const primaryUrl = `${jp.root}/${jp.slots[slotKey]}`;
      const designUrl = jp.design ? `${jp.root}/${jp.design}` : null;
      return designUrl && designUrl !== primaryUrl ? [primaryUrl, designUrl] : [primaryUrl];
    }
    return fallback;
  }
  if (!jp?.slots || !jp.design) return fallback;
  const designUrl = `${jp.root}/${jp.design}`;
  const slotUrl = (s: ClothingSlot | 'figure' | 'original') => (jp.slots[s] ? `${jp.root}/${jp.slots[s]}` : null);
  if (wearFilter === 'all') {
    const prefix = jp.carouselPrefix ?? [];
    const slotOrder = jp.leadSlotInAll
      ? [jp.leadSlotInAll, ...JP_SLOT_ORDER.filter((s) => s !== jp.leadSlotInAll)]
      : JP_SLOT_ORDER;
    const chain = slotOrder.flatMap((s) => {
      const u = slotUrl(s);
      return u ? [u] : [];
    });
    if (chain.length === 0 && prefix.length === 0) return fallback;
    const seen = new Set<string>();
    return [...prefix, ...chain, designUrl].filter((url) => {
      if (!url || seen.has(url)) return false;
      seen.add(url);
      return true;
    });
  }
  const one = slotUrl(wearFilter);
  if (one) {
    // wearFilter は all / figure / original を除外済みのため ClothingSlot
    const prefixFiles = jp.carouselPrefixByWear?.[wearFilter as ClothingSlot];
    const prefixByWear = prefixFiles?.map((file) => `${jp.root}/${file}`);
    const prefix =
      prefixByWear ?? (wearFilter === 'tshirt' ? (jp.carouselPrefix ?? []) : []);
    const seen = new Set<string>();
    return [...prefix, one, designUrl].filter((url) => {
      if (!url || seen.has(url)) return false;
      seen.add(url);
      return true;
    });
  }
  return fallback;
}

function variationNameToWearFilter(name: string): WearFilterId | null {
  if (name === 'Tシャツ') return 'tshirt';
  if (name.includes('長袖')) return 'longsleeve';
  if (name === 'トレーナー') return 'sweat';
  if (name === 'パーカー') return 'hoodie';
  if (name === 'ジップパーカー') return 'ziphoodie';
  if (name === 'フィギュア' || name.includes('フィギュア')) return 'figure';
  if (name === '原画' || name.includes('原画')) return 'original';
  return null;
}

const FILTER_LABEL_BY_WEAR: Record<Exclude<WearFilterId, 'all'>, string> = {
  tshirt: 'Tシャツ',
  longsleeve: '長袖Tシャツ',
  sweat: 'トレーナー',
  hoodie: 'パーカー',
  ziphoodie: 'ジップパーカー',
  figure: 'フィギュア',
  original: '原画',
};

type ProductListRow = {
  name: string;
  price: string;
  amazonLink: string;
  videoUrl?: string;
  /** true のとき「Instagramで見る」の代わりに準備中表示 */
  instagramPreparing?: boolean;
  /** true のときリンクなしでアイコン＋「Instagramで見る」を表示 */
  instagramLabelOnly?: boolean;
};

type ProductListSource = {
  title: string;
  price: string;
  amazonLink: string;
  videoUrl?: string;
  variations?: ProductListRow[];
  jpAssets?: JpAssetsConfig;
};

/** 商品一覧アコーディオン用。フィルタ時は該当バリエーションのみ */
function getProductListRows(product: ProductListSource, filter: WearFilterId): ProductListRow[] {
  if (filter === 'all') {
    if (product.variations && product.variations.length > 0) {
      return product.variations;
    }
    return [{ name: '商品', price: product.price, amazonLink: product.amazonLink, videoUrl: product.videoUrl }];
  }

  if (!product.variations || product.variations.length === 0) {
    if (!getProductWearTags(product).has(filter)) return [];
    return [
      {
        name: FILTER_LABEL_BY_WEAR[filter],
        price: product.price,
        amazonLink: product.amazonLink,
        videoUrl: product.videoUrl,
      },
    ];
  }

  const filtered = product.variations.filter((v) => variationNameToWearFilter(v.name) === filter);
  if (filtered.length > 0) return filtered;
  if (!getProductWearTags(product).has(filter)) return [];
  return [
    {
      name: FILTER_LABEL_BY_WEAR[filter],
      price: product.price,
      amazonLink: product.amazonLink,
      videoUrl: product.videoUrl,
    },
  ];
}

export default function OddCatalog({ category }: { category: string | null }) {
  const router = useRouter();
  const wearFilter = useMemo(
    () => parseWearFilterFromCategoryParam(category),
    [category],
  );
  const selectWearFilter = useCallback(
    (id: WearFilterId) => {
      router.replace(buildOddCategoryHref(id), { scroll: false });
    },
    [router],
  );
  const [expandedDetails, setExpandedDetails] = useState<number | null>(null);
  const [expandedProductList, setExpandedProductList] = useState<number | null>(null);
  const [currentBanner, setCurrentBanner] = useState(0);
  const [popupImage, setPopupImage] = useState<string | null>(null);
  const [popupId, setPopupId] = useState<string | null>(null);
  const [currentImageType, setCurrentImageType] = useState<'product' | 'design' | 'model'>('product');
  const [isZoomed, setIsZoomed] = useState(false);
  const [carouselIndices, setCarouselIndices] = useState<Record<number, number>>({});
  const [simpleImagePopup, setSimpleImagePopup] = useState<{
    productId: number;
    slideIndex: number;
  } | null>(null);

  const ALL_DESIGNS_AMAZON_URL = 'https://www.amazon.co.jp/s?rh=n%3A352484011%2Cp_4%3A%25E3%2582%2586%25E3%2582%258B%25E3%2582%25B9%25E3%2582%25BF%25E3%2582%25A4%25E3%2583%25AB%25E3%2583%25BB%25E3%2582%25B8%25E3%2583%25A3%25E3%2583%2591%25E3%2583%25B3&ascsubtag=srctok-3bee69cc4fac0610&btn_ref=srctok-3bee69cc4fac0610&btn_type=ss&linkCode=ll2&tag=designshelf-22&linkId=9e7a5228d35fe46fc7cac6a70f46ae9a&ref_=as_li_ss_tl';

  type OddBanner = {
    src: string;
    alt: string;
    link: string;
    couponLineButtonLocation?: CouponLineButtonLocation;
  };

  const banners: OddBanner[] = [
    { src: "/designshelf/images/banner6.png", alt: "らくがきT 投稿企画", link: "/odd/rakugaki" },
    {
      src: "/designshelf/images/banner7_toys.jpg",
      alt: "utaraska odd toys 販売開始",
      link: "https://store.utaraska.co.jp/categories/7472318",
    },
    {
      src: "/designshelf/images/banner10.jpg",
      alt: "LINE公式",
      link: "https://lin.ee/nvAIOb1",
      couponLineButtonLocation: "banner10",
    },
    {
      src: "/designshelf/images/banner9.jpeg",
      alt: "オーダーメイド3Dフィギュア",
      link: "https://store.utaraska.co.jp/items/165965919",
    },
    {
      src: "/designshelf/images/banner8_rkc.jpg",
      alt: "RAKUGAKI KAO CLUB 原画",
      link: "https://store.utaraska.co.jp/categories/6336616",
    },
  ];

  // バナーごとのアスペクト比（画像読み込み時に更新）。初期値は 1200/500 を仮置き
  const [bannerRatios, setBannerRatios] = useState<number[]>(() => banners.map(() => 1200 / 500));

  // バナーカルーセルの自動切り替え
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  // ESCキーでポップアップを閉じる
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (popupImage) {
          closeImagePopup();
        }
        if (simpleImagePopup) {
          setSimpleImagePopup(null);
          document.body.style.overflow = '';
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [popupImage, simpleImagePopup]);

  const toggleDetails = (index: number) => {
    setExpandedDetails(expandedDetails === index ? null : index);
  };

  const toggleProductList = (index: number) => {
    setExpandedProductList(expandedProductList === index ? null : index);
  };

  const openImagePopup = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      const carouselSlides = getResolvedCarouselImages(product, wearFilter);
      if (SIMPLE_IMAGE_POPUP_PRODUCT_IDS.has(productId) && carouselSlides.length > 0) {
        const currentImageIndex = carouselIndices[productId] ?? 0;
        const currentImage = carouselSlides[currentImageIndex] ?? carouselSlides[0];
        setSimpleImagePopup({
          productId,
          slideIndex: currentImageIndex,
        });
        document.body.style.overflow = 'hidden';
        return;
      }
      // その他の商品は既存のモーダルを使用
      setPopupImage(product.image);
      setPopupId(`imagePopup${productId}`);
      setCurrentImageType('product');
      setIsZoomed(false);
      document.body.style.overflow = 'hidden';
    }
  };

  const closeImagePopup = () => {
    setPopupImage(null);
    setPopupId(null);
    setIsZoomed(false);
    document.body.style.overflow = '';
  };

  const switchImageType = (type: 'product' | 'design' | 'model') => {
    if (!popupId) return;
    const productId = parseInt(popupId.replace('imagePopup', ''));
    const product = products.find(p => p.id === productId);
    if (product) {
      setCurrentImageType(type);
      setPopupImage(
        type === 'product'
          ? product.image
          : type === 'design'
            ? product.designImage
            : (product.modelImage ?? product.image)
      );
      setIsZoomed(false);
    }
  };

  // 現在ポップアップ中の商品（ボタン表示制御用）
  // 注: products定義の後に評価されるよう、下に再定義

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  // カウントダウンコンポーネント
  const CountdownTimer = ({ endDate }: { endDate: string }) => {
    const [timeLeft, setTimeLeft] = useState({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      expired: false
    });

    useEffect(() => {
      const calculateTimeLeft = () => {
        const now = new Date().getTime();
        const end = new Date(endDate).getTime();
        const difference = end - now;

        if (difference <= 0) {
          return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
        }

        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
          expired: false
        };
      };

      setTimeLeft(calculateTimeLeft());
      const timer = setInterval(() => {
        setTimeLeft(calculateTimeLeft());
      }, 1000);

      return () => clearInterval(timer);
    }, [endDate]);

    if (timeLeft.expired) {
      return (
        <div className="bg-red-100 border border-red-300 rounded-lg p-3 mb-4">
          <p className="text-red-700 font-bold text-sm text-center">販売終了</p>
        </div>
      );
    }

    return (
      <div className="bg-orange-50 border border-orange-300 rounded-lg p-3 mb-1 h-[120px] flex flex-col justify-between overflow-hidden">
        <div className="flex-shrink-0">
          <p className="text-orange-800 font-bold text-xs text-center mb-1">期間限定商品</p>
          <p className="text-orange-700 text-xs text-center mb-2">販売終了: 2025年12月26日 00:00</p>
        </div>
        <div className="flex justify-center items-center gap-1 text-center flex-shrink-0">
          <div className="bg-white rounded px-1.5 py-1 min-w-[40px] max-w-[45px]">
            <div className="text-orange-800 font-bold text-sm leading-tight">{String(timeLeft.days).padStart(2, '0')}</div>
            <div className="text-orange-600 text-[10px] leading-tight">日</div>
          </div>
          <div className="text-orange-800 font-bold text-sm">:</div>
          <div className="bg-white rounded px-1.5 py-1 min-w-[40px] max-w-[45px]">
            <div className="text-orange-800 font-bold text-sm leading-tight">{String(timeLeft.hours).padStart(2, '0')}</div>
            <div className="text-orange-600 text-[10px] leading-tight">時</div>
          </div>
          <div className="text-orange-800 font-bold text-sm">:</div>
          <div className="bg-white rounded px-1.5 py-1 min-w-[40px] max-w-[45px]">
            <div className="text-orange-800 font-bold text-sm leading-tight">{String(timeLeft.minutes).padStart(2, '0')}</div>
            <div className="text-orange-600 text-[10px] leading-tight">分</div>
          </div>
          <div className="text-orange-800 font-bold text-sm">:</div>
          <div className="bg-white rounded px-1.5 py-1 min-w-[40px] max-w-[45px]">
            <div className="text-orange-800 font-bold text-sm leading-tight">{String(timeLeft.seconds).padStart(2, '0')}</div>
            <div className="text-orange-600 text-[10px] leading-tight">秒</div>
          </div>
        </div>
      </div>
    );
  };

  type ProductVariation = {
    name: string;
    price: string;
    amazonLink: string;
    videoUrl?: string;
    instagramPreparing?: boolean;
    instagramLabelOnly?: boolean;
  };

  type Product = {
    id: number;
    title: string;
    image: string;
    designImage: string;
    price: string;
    amazonLink: string;
    brand?: string;
    features: string[];
    description: string;
    modelImage?: string;
    videoUrl?: string;
    endDate?: string; // ISO形式の日時文字列（例: "2025-12-25T23:59:59"）
    variations?: ProductVariation[]; // 商品バリエーション（Tシャツ、パーカーなど）
    carouselImages?: string[]; // jpAssets で足りないスロット時のフォールバック
    jpAssets?: JpAssetsConfig;
    /** 設定時、商品名がこの内部パスへリンク（特設LPなど） */
    featurePageHref?: string;
  };

  const yuruStyleJapanGapProducts: Product[] = YURU_STYLE_JP_GAP_PRODUCTS.map((p) => {
    const root = p.designImage.slice(0, p.designImage.lastIndexOf('/'));
    const designFile = p.designImage.slice(p.designImage.lastIndexOf('/') + 1);
    const thumbFile = p.image.slice(p.image.lastIndexOf('/') + 1);
    const carouselPrefix =
      p.modelImage && p.image !== p.designImage
        ? [p.image, p.modelImage].filter((url, index, arr) => arr.indexOf(url) === index)
        : undefined;
    const variations = p.variations.map((row) => ({ ...row }));
    return {
      ...p,
      variations,
      jpAssets: p.jpAssets ?? {
        root,
        design: designFile,
        slots: { tshirt: thumbFile },
        ...(carouselPrefix?.length ? { carouselPrefix } : {}),
      },
    };
  });

  // 商品データ（完全な商品説明付き）
  const products: Product[] = [
    buildOddToyFigureProduct(274, '#011-4', 13, '157417096', 4, buildOddToyBuraburaFigureOptions(4, BURABURA_FIGURE_DESCRIPTION_4)),
    buildOddToyFigureProduct(273, '#011-3', 12, '157417058', 4, buildOddToyBuraburaFigureOptions(3, BURABURA_FIGURE_DESCRIPTION_3)),
    buildOddToyFigureProduct(272, '#011-2', 11, '157417024', 4, buildOddToyBuraburaFigureOptions(2, BURABURA_FIGURE_DESCRIPTION_2)),
    buildOddToyFigureProduct(271, '#011-1', 10, '157416956', 4, buildOddToyBuraburaFigureOptions(1, BURABURA_FIGURE_DESCRIPTION_1)),
    buildOddToyFigureProduct(275, '#010', 14, '156638680', 7, buildOddToyOsuwariFigureOptions(OSUWARI_TOY_010_DESCRIPTION)),
    ...BASE_FIGURE_PRODUCTS,
    ...ODD_HOOPERS_PRODUCTS,
    {
      id: 276,
      title: '向かい合う龍',
      image: '/designshelf/images/45_dragondragon3/desgin.png',
      designImage: '/designshelf/images/45_dragondragon3/desgin.png',
      modelImage: '/designshelf/images/45_dragondragon3/swet_model.png',
      price: '¥2,300',
      amazonLink:
        'https://www.amazon.co.jp/dp/B0HSJLPWXG?tag=designshelf-22&linkCode=ll2&linkId=98445369ffea7f922cf757d37e523ba7',
      jpAssets: {
        root: '/designshelf/images/45_dragondragon3',
        design: 'desgin.png',
        slots: {
          tshirt: 'desgin.png',
          longsleeve: 'desgin.png',
          sweat: 'swet_model.png',
          hoodie: 'desgin.png',
          ziphoodie: 'desgin.png',
        },
      },
      features: [
        '左右に向かい合う二体の龍を、太めの輪郭とゆるいタッチで描いた双龍モチーフ。シンメトリー構図で視認性が高く、一目で龍の対峙が伝わるデザインです。',
        '和風の象徴である龍をポップなイラストで再解釈。アジアンテイスト、ストリート系、アートファッションに幅広く合うキャッチーなビジュアルです。',
      ],
      description:
        '向かい合う二体の龍（ドラゴン）を中心に据えた、左右対称のグラフィックデザインです。伝統的な双龍の構図を、デフォルメされた表情と明瞭な輪郭線で現代的に表現し、縮小表示でも龍の存在感が伝わるよう設計しています。日本文化やオリエンタルモチーフを取り入れたコーデや、個性的なワンポイントを楽しみたい方におすすめの一枚です。',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥2,300',
          amazonLink:
            'https://www.amazon.co.jp/dp/B0HSJLPWXG?tag=designshelf-22&linkCode=ll2&linkId=98445369ffea7f922cf757d37e523ba7',
        },
        {
          name: '長袖Tシャツ',
          price: '¥2,750',
          amazonLink:
            'https://www.amazon.co.jp/dp/B0HSJGP24L?tag=designshelf-22&linkCode=ll2&linkId=4726210f284f2825b6a713a8554b1e20',
        },
        {
          name: 'トレーナー',
          price: '¥3,960',
          amazonLink:
            'https://www.amazon.co.jp/dp/B0HSJPSN9P?tag=designshelf-22&linkCode=ll2&linkId=bce9b41b20541b8ac027eff5365a2444',
          videoUrl:
            'https://www.instagram.com/reel/DgEBcwnhsHB/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
        },
        {
          name: 'パーカー',
          price: '¥4,400',
          amazonLink: 'https://www.amazon.co.jp/dp/B0HSXYCD4W?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'ジップパーカー',
          price: '¥4,600',
          amazonLink: 'https://www.amazon.co.jp/dp/B0HT3QZK84?tag=designshelf-22&linkCode=ll2',
        },
      ],
      carouselImages: ['/designshelf/images/45_dragondragon3/desgin.png'],
    },
    {
      id: 268,
      title: 'ゆるい虎と虎 2',
      featurePageHref: '/odd/tiger-t-shirts',
      image: '/designshelf/images/42_tigertiger2/tshirt_model.jpg',
      designImage: '/designshelf/images/42_tigertiger2/desgin.png',
      modelImage: '/designshelf/images/42_tigertiger2/hoodie_model.jpg',
      price: '¥2,300',
      amazonLink: 'https://www.amazon.co.jp/dp/B0HG7VFLX6?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-6950b1029ee1377e&btn_type=ss&btn_ref=srctok-6950b1029ee1377e&psc=1&linkCode=ll2&tag=designshelf-22&linkId=797e613d9f715345e294de70a88bb8ea&ref_=as_li_ss_tl',
      jpAssets: {
        root: '/designshelf/images/42_tigertiger2',
        design: 'desgin.png',
        leadSlotInAll: 'hoodie',
        slots: {
          tshirt: 'tshirt_model.jpg',
          longsleeve: 'desgin.png',
          sweat: 'desgin.png',
          hoodie: 'hoodie_model.jpg',
          ziphoodie: 'desgin.png',
        },
      },
      features: [
        '大きな口を開けて吠える2匹のタイガーを左右に配置。力強い表情とコミカルでポップなイラスト表現が特徴。',
        'ストリートアート、ポップアート、個性的なキャラクター、ユニークで面白い動物イラストが好きな方におすすめ。',
      ],
      description:
        '大きな口を開けて吠える2匹のタイガーを左右に配置した、ユニークなオリジナルアニマルデザインです。虎らしい力強い表情と、コミカルでポップなイラスト表現を組み合わせています。タイガーや虎などの動物モチーフが好きな方はもちろん、ストリートアート、ポップアート、個性的なキャラクター、ユニークで面白いデザインを好む方にもおすすめ。存在感のある虎のイラストを楽しみたい方や、動物好きの方へのプレゼントにも適したデザインです。',
      videoUrl:
        'https://www.instagram.com/reel/DcgDlGSkzy2/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥2,300',
          amazonLink: 'https://www.amazon.co.jp/dp/B0HG7VFLX6?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-6950b1029ee1377e&btn_type=ss&btn_ref=srctok-6950b1029ee1377e&psc=1&linkCode=ll2&tag=designshelf-22&linkId=797e613d9f715345e294de70a88bb8ea&ref_=as_li_ss_tl',
          videoUrl:
            'https://www.instagram.com/reel/DcgDlGSkzy2/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==',
        },
        {
          name: '長袖Tシャツ',
          price: '¥2,750',
          amazonLink: 'https://www.amazon.co.jp/dp/B0HG7XB57V?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'トレーナー',
          price: '¥3,960',
          amazonLink: 'https://www.amazon.co.jp/dp/B0HG7S74FC?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'パーカー',
          price: '¥4,400',
          amazonLink:
            'https://www.amazon.co.jp/dp/B0HGCT1RK4?tag=designshelf-22&linkCode=ll2&linkId=afe66aa6cb561220b9b24deb460ba300',
          videoUrl:
            'https://www.instagram.com/reel/Dd7lm_nhpz-/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        },
        {
          name: 'ジップパーカー',
          price: '¥4,600',
          amazonLink: 'https://www.amazon.co.jp/dp/B0HGD6FQ25?tag=designshelf-22&linkCode=ll2',
        },
      ],
      carouselImages: ['/designshelf/images/42_tigertiger2/desgin.png'],
    },
    {
      id: 119,
      title: 'ゆるいダルマとダルマ',
      image: '/designshelf/images/34_daruma/jp/tshirt_model.jpg',
      designImage: '/designshelf/images/34_daruma/design.png',
      price: '¥2,300',
      amazonLink: 'https://www.amazon.co.jp/dp/B0G4VTLDG8?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-2befdbd1d6a96acd&btn_type=ss&btn_ref=srctok-2befdbd1d6a96acd&psc=1&linkCode=ll2&tag=designshelf-22&linkId=3dd02ad047fad659b778efa65e1985ae&ref_=as_li_ss_tl',
      jpAssets: {
        root: '/designshelf/images/34_daruma',
        design: 'design.png',
        slots: {
          tshirt: 'jp/tshirt_model.jpg',
          longsleeve: 'design.png',
          sweat: 'design.png',
          hoodie: 'design.png',
          ziphoodie: 'design.png',
        },
      },
      features: [
        '向かい合うダルマの顔を、ゆるく丸みのあるタッチで描いた構成。太めの輪郭とシンプルな色面で、遠くからでも認識しやすいデザイン。',
        '縁起物モチーフを現代的に再解釈。背景や色の組み合わせで印象が変わる設計で、胸元ワンポイントに重ね着や小物とも組み合わせやすい。',
      ],
      description:
        '二つのダルマの顔が向かい合う、ゆるいタッチのイラストデザインです。輪郭をはっきりさせつつ表情は抑えめにまとめることで、目を引きつつ日常使いしやすいビジュアルに仕上げています。和の縁起モチーフとポップな線表現を組み合わせ、年代や性別を問わずコーデに取り入れやすい一着です。',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥2,300',
          amazonLink: 'https://www.amazon.co.jp/dp/B0G4VTLDG8?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-2befdbd1d6a96acd&btn_type=ss&btn_ref=srctok-2befdbd1d6a96acd&psc=1&linkCode=ll2&tag=designshelf-22&linkId=3dd02ad047fad659b778efa65e1985ae&ref_=as_li_ss_tl',
          instagramLabelOnly: true,
        },
        {
          name: '長袖Tシャツ',
          price: '¥2,750',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GXVFVPFV?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'トレーナー',
          price: '¥3,960',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GXVBVRDY?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'パーカー',
          price: '¥4,400',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GXVFQ15M?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'ジップパーカー',
          price: '¥4,600',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GXVHY4J6?tag=designshelf-22&linkCode=ll2',
        },
      ],
      carouselImages: ['/designshelf/images/34_daruma/design.png'],
    },
    {
      id: 269,
      title: 'ゆるい白虎',
      featurePageHref: '/odd/tiger-t-shirts',
      image: '/designshelf/images/36_whitetiger/tshirt_model.jpg',
      designImage: '/designshelf/images/36_whitetiger/desgin.jpg',
      price: '¥2,300',
      amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%83%9B%E3%83%AF%E3%82%A4%E3%83%88%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E7%99%BD%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0GCWNNK3S?dib=eyJ2IjoiMSJ9.UN-I_j49zK9K5wyy0sCy2BSEtivglF0jwakPyTl6jIkb03XEcDYLu9oQBi8ow4dnnkfy4hejlrynm2mTU-5W2hPKdSvj47Dvr-D2PUeh4MFvDuG-l0XSm6bkBPcqKItTroSuoSy00C6-3lZq_T3dqjTJ0rN-zJci7K0biNbSzfnnTB6R2cl5qI40BJ1hQ2dpzx0jFFkYjzkdZiCsBdCb3U_zPq_E64YBJM2vJO6PDVqJTdThwICIgWrxKHqKZrQrIXiX2VKtfqeCxHzHRY-nPNVePMUtKPTBWJIb6gN38O8.cklFz39VnsXPjtjhmwJxkiZU9MerlK4EPFjhNCJgAho&dib_tag=se&qid=1788048724&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-8&customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-09ef660b7a1169de&btn_type=ss&btn_ref=srctok-09ef660b7a1169de&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bfb7d64fc145a7d397531f91f69e5824&ref_=as_li_ss_tl',
      jpAssets: {
        root: '/designshelf/images/36_whitetiger',
        design: 'desgin.jpg',
        slots: {
          tshirt: 'tshirt_model.jpg',
          longsleeve: 'desgin.jpg',
          sweat: 'desgin.jpg',
          hoodie: 'desgin.jpg',
          ziphoodie: 'desgin.jpg',
        },
      },
      features: [
        '白虎の顔を和風テイストで表現した、ユニークで目を引くアートスタイル。胸元ワンポイントで存在感のあるデザイン。',
        'ゆるキャラ風のかわいらしさと、伝統的なジャパニーズタトゥーアートの要素を融合したポップな仕上がり。',
      ],
      description:
        '和風のタトゥーアートから着想を得た白虎の顔を、ポップでゆるいキャラクター風にアレンジしたデザインです。力強さと愛嬌を併せ持つモチーフは、日本文化やアジアンテイストを好む方におすすめ。個性を演出したいシーンやプレゼントにも最適です。',
      videoUrl:
        'https://www.instagram.com/reel/DcpTIgbhNlE/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥2,300',
          amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%83%9B%E3%83%AF%E3%82%A4%E3%83%88%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E7%99%BD%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0GCWNNK3S?dib=eyJ2IjoiMSJ9.UN-I_j49zK9K5wyy0sCy2BSEtivglF0jwakPyTl6jIkb03XEcDYLu9oQBi8ow4dnnkfy4hejlrynm2mTU-5W2hPKdSvj47Dvr-D2PUeh4MFvDuG-l0XSm6bkBPcqKItTroSuoSy00C6-3lZq_T3dqjTJ0rN-zJci7K0biNbSzfnnTB6R2cl5qI40BJ1hQ2dpzx0jFFkYjzkdZiCsBdCb3U_zPq_E64YBJM2vJO6PDVqJTdThwICIgWrxKHqKZrQrIXiX2VKtfqeCxHzHRY-nPNVePMUtKPTBWJIb6gN38O8.cklFz39VnsXPjtjhmwJxkiZU9MerlK4EPFjhNCJgAho&dib_tag=se&qid=1788048724&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-8&customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-09ef660b7a1169de&btn_type=ss&btn_ref=srctok-09ef660b7a1169de&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bfb7d64fc145a7d397531f91f69e5824&ref_=as_li_ss_tl',
          videoUrl:
            'https://www.instagram.com/reel/DcpTIgbhNlE/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==',
        },
        {
          name: '長袖Tシャツ',
          price: '¥2,750',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GD71XQXM?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'トレーナー',
          price: '¥3,960',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GCWTW8DC?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'パーカー',
          price: '¥4,400',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GD73LM4S?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'ジップパーカー',
          price: '¥4,600',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GD7676Y2?tag=designshelf-22&linkCode=ll2',
        },
      ],
      carouselImages: ['/designshelf/images/36_whitetiger/desgin.jpg'],
    },
    {
      id: 270,
      title: 'ゆるい白虎と白虎',
      featurePageHref: '/odd/tiger-t-shirts',
      image: '/designshelf/images/38_white_tigertiger/tshirt_model.jpg',
      designImage: '/designshelf/images/38_white_tigertiger/desgin.jpg',
      price: '¥2,300',
      amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%90%91%E3%81%8B%E3%81%84%E5%90%88%E3%81%86-%E3%83%9B%E3%83%AF%E3%82%A4%E3%83%88%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%EF%BC%88%E7%99%BD%E8%99%8E%EF%BC%89-face2face-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0GL7K9J53?dib=eyJ2IjoiMSJ9.UN-I_j49zK9K5wyy0sCy2BSEtivglF0jwakPyTl6jIkb03XEcDYLu9oQBi8ow4dnnkfy4hejlrynm2mTU-5W2hPKdSvj47Dvr-D2PUeh4MFvDuG-l0XSm6bkBPcqKItTroSuoSy00C6-3lZq_T3dqjTJ0rN-zJci7K0biNbSzfnnTB6R2cl5qI40BJ1hQ2dpzx0jFFkYjzkdZiCsBdCb3U_zPq_E64YBJM2vJO6PDVqJTdThwICIgWrxKHqKZrQrIXiX2VKtfqeCxHzHRY-nPNVePMUtKPTBWJIb6gN38O8.cklFz39VnsXPjtjhmwJxkiZU9MerlK4EPFjhNCJgAho&dib_tag=se&qid=1788048724&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-45&customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-7f6e83b6d312f973&btn_type=ss&btn_ref=srctok-7f6e83b6d312f973&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bc08ebea0e87b4d94a159b21179dc74f&ref_=as_li_ss_tl',
      jpAssets: {
        root: '/designshelf/images/38_white_tigertiger',
        design: 'desgin.jpg',
        slots: {
          tshirt: 'tshirt_model.jpg',
          longsleeve: 'desgin.jpg',
          sweat: 'desgin.jpg',
          hoodie: 'desgin.jpg',
          ziphoodie: 'desgin.jpg',
        },
      },
      features: [
        '左右対称に配置された白虎の顔がユニークな構成。シンプルなデザインに込められたインパクトとバランスが魅力。',
        '和風アートの白虎モチーフに、現代的なポップイラストのテイストを融合。ストリートファッションやアート好きに刺さるキャッチーな表現。',
      ],
      description:
        'このデザインは、白虎（ホワイトタイガー）の顔を左右対称に配置したユーモラスかつ力強いグラフィックアートです。伝統的な日本の動物モチーフに、ポップアートテイストを加えることで、アジアン×モダンな独自の世界観を表現。ミニマルな配置ながら視線を惹きつけるデザインは、和柄、アニマルデザイン、タイガーアート、ストリート系、レトロポップ、アートファッションといったジャンルに幅広く親和性があります。',
      videoUrl:
        'https://www.instagram.com/reel/DcpVaVOBZUf/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥2,300',
          amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%90%91%E3%81%8B%E3%81%84%E5%90%88%E3%81%86-%E3%83%9B%E3%83%AF%E3%82%A4%E3%83%88%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%EF%BC%88%E7%99%BD%E8%99%8E%EF%BC%89-face2face-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0GL7K9J53?dib=eyJ2IjoiMSJ9.UN-I_j49zK9K5wyy0sCy2BSEtivglF0jwakPyTl6jIkb03XEcDYLu9oQBi8ow4dnnkfy4hejlrynm2mTU-5W2hPKdSvj47Dvr-D2PUeh4MFvDuG-l0XSm6bkBPcqKItTroSuoSy00C6-3lZq_T3dqjTJ0rN-zJci7K0biNbSzfnnTB6R2cl5qI40BJ1hQ2dpzx0jFFkYjzkdZiCsBdCb3U_zPq_E64YBJM2vJO6PDVqJTdThwICIgWrxKHqKZrQrIXiX2VKtfqeCxHzHRY-nPNVePMUtKPTBWJIb6gN38O8.cklFz39VnsXPjtjhmwJxkiZU9MerlK4EPFjhNCJgAho&dib_tag=se&qid=1788048724&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-45&customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-7f6e83b6d312f973&btn_type=ss&btn_ref=srctok-7f6e83b6d312f973&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bc08ebea0e87b4d94a159b21179dc74f&ref_=as_li_ss_tl',
          videoUrl:
            'https://www.instagram.com/reel/DcpVaVOBZUf/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==',
        },
        {
          name: '長袖Tシャツ',
          price: '¥2,750',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GSW6V8XY?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'トレーナー',
          price: '¥3,960',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GSW4XJZF?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'パーカー',
          price: '¥4,400',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GSW85D4S?tag=designshelf-22&linkCode=ll2',
        },
        {
          name: 'ジップパーカー',
          price: '¥4,600',
          amazonLink: 'https://www.amazon.co.jp/dp/B0GTHSBNVG?tag=designshelf-22&linkCode=ll2',
        },
      ],
      carouselImages: ['/designshelf/images/38_white_tigertiger/desgin.jpg'],
    },
    buildOddToyFigureProduct(148, '#001', 1, '153014392'),
    buildOddToyFigureProduct(149, '#002', 2, '153018381'),
    buildOddToyFigureProduct(150, '#003', 3, '153018451'),
    buildOddToyFigureProduct(151, '#004', 4, '153018511', 3),
    buildOddToyFigureProduct(152, '#005', 5, '153018561'),
    buildOddToyFigureProduct(264, '#006', 6, '153555887'),
    buildOddToyFigureProduct(265, '#007', 7, '154163137'),
    buildOddToyFigureProduct(266, '#008', 8, '154166635', 5, buildOddToySamuraiFigureOptions('伊達政宗')),
    buildOddToyFigureProduct(267, '#009', 9, '154441462', 4, buildOddToySamuraiFigureOptions('真田幸村')),
    ...ORIGINAL_ART_PRODUCTS,
    {
      id: 146,
      title: 'タイヤがお気に入り',
      brand: 'AJIARIE',
      image: '/designshelf/images/rakugaki/5/design.jpg',
      designImage: '/designshelf/images/rakugaki/5/design.jpg',
      price: '¥2,300',
      amazonLink: 'https://www.amazon.co.jp/dp/B0H4RS2TW3?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bf791e4d889593158c3baaba319c89a4&ref_=as_li_ss_tl',
      jpAssets: {
        root: '/designshelf/images/rakugaki/5',
        design: 'design.jpg',
        slots: {
          tshirt: 'design.jpg',
        },
      },
      features: [
        'らくがきT 採用作品。本人が言うには気に入っているのはタイヤとのことです。',
        'シンプルな線と言葉のギャップが、日常着にも映えるユーモアの一着です。',
      ],
      description: '本人が言うには気に入っているのはタイヤとのことです。',
      videoUrl:
        'https://www.instagram.com/p/DZbNX4Ck3lz/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥2,300',
          amazonLink: 'https://www.amazon.co.jp/dp/B0H4RS2TW3?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bf791e4d889593158c3baaba319c89a4&ref_=as_li_ss_tl',
          videoUrl:
            'https://www.instagram.com/p/DZbNX4Ck3lz/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        },
      ],
    },
    {
      id: 147,
      title: '世界一ブサイクなゴリラ Tシャツ',
      brand: 'AJIARIE',
      image: '/designshelf/images/rakugaki/4/design.jpg',
      designImage: '/designshelf/images/rakugaki/4/design.jpg',
      price: '¥3,300',
      amazonLink: 'https://store.utaraska.co.jp/items/153136097',
      jpAssets: {
        root: '/designshelf/images/rakugaki/4',
        design: 'design.jpg',
        slots: {
          tshirt: 'design.jpg',
        },
      },
      features: [
        'らくがきT 採用作品。顔をがんばって描きました。背景をカラフルにして、元気な感じにしました。',
        '強そうだけど、やさしそうなゴリラになったので気に入っています。',
      ],
      description:
        '顔をがんばって描きました。背景をカラフルにして、元気な感じにしました。強そうだけど、やさしそうなゴリラになったので気に入っています。',
      videoUrl:
        'https://www.instagram.com/p/DZKeoIyDzit/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥3,300',
          amazonLink: 'https://store.utaraska.co.jp/items/153136097',
          videoUrl:
            'https://www.instagram.com/p/DZKeoIyDzit/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        },
      ],
    },
    {
      id: 263,
      title: 'クワガタのタモ',
      brand: 'AJIARIE',
      image: '/designshelf/images/rakugaki/6/design.jpg',
      designImage: '/designshelf/images/rakugaki/6/design.jpg',
      price: '¥3,300',
      amazonLink: 'https://store.utaraska.co.jp/items/170288054',
      jpAssets: {
        root: '/designshelf/images/rakugaki/6',
        design: 'design.jpg',
        slots: {
          tshirt: 'design.jpg',
        },
      },
      features: [
        'らくがきT 採用作品。息子が飼っているクワガタ「タモ」を描きました。',
        '昨日描いた、身近な存在が主役の一作品です。',
      ],
      description: '息子が飼っているクワガタです。名前はタモ。昨日描きました',
      videoUrl:
        'https://www.instagram.com/p/DboIH_PE3iN/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥3,300',
          amazonLink: 'https://store.utaraska.co.jp/items/170288054',
          videoUrl:
            'https://www.instagram.com/p/DboIH_PE3iN/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        },
      ],
    },
    {
      id: 145,
      title: '猫マン',
      brand: 'AJIARIE',
      image: '/designshelf/images/rakugaki/3/design.jpg',
      designImage: '/designshelf/images/rakugaki/3/design.jpg',
      price: '¥3,300',
      amazonLink: 'https://store.utaraska.co.jp/items/170287721',
      jpAssets: {
        root: '/designshelf/images/rakugaki/3',
        design: 'design.jpg',
        slots: {
          tshirt: 'design.jpg',
        },
      },
      features: [
        'らくがきT 採用作品。猫のキャラクター「猫マン」が胸元に映える、シンプルで愛らしい一着。',
        '名前どおり猫らしい表情と線のゆらぎが、そのままデザインの魅力になっています。',
      ],
      description: '猫のキャラクターで名前は『猫マン』',
      videoUrl:
        'https://www.instagram.com/p/DY_H1Drk7GN/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥3,300',
          amazonLink: 'https://store.utaraska.co.jp/items/170287721',
          videoUrl:
            'https://www.instagram.com/p/DY_H1Drk7GN/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        },
      ],
    },
    {
      id: 144,
      title: 'ユニコーン家族',
      brand: 'AJIARIE',
      image: '/designshelf/images/rakugaki/2/design.jpg',
      designImage: '/designshelf/images/rakugaki/2/design.jpg',
      price: '¥2,300',
      amazonLink: 'https://www.amazon.co.jp/AJIARIE-%E3%83%A6%E3%83%8B%E3%82%B3%E3%83%BC%E3%83%B3%E5%AE%B6%E6%97%8F-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0H2SFRJSZ?dib=eyJ2IjoiMSJ9.xQP8juZs2vSbvfIJs3hX5BZ5M6erEQISABPwzGEjIML8mUmOIFQi7B_0Od3aKdFoTfJ49xRPbPfbMT5rI8iYIRQCsCHL8W0iepRvXnnbupdXPYvOYQg-6wqR47ilpCz5CzL1tNK0EHMr29d0Asovrg.1wqi7rr-iDZLRSbu_EzVnZHibLuzsYRnF342LZwSJOg&dib_tag=se&qid=1779722997&refinements=p_4%3AAJIARIE&s=apparel&sr=1-3&customId=B0FJL1Q6SD&customizationToken=MC_Assembly_1%23B0FJL1Q6SD&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=34713cdf8a75eace2014068a518810d1&ref_=as_li_ss_tl',
      jpAssets: {
        root: '/designshelf/images/rakugaki/2',
        design: 'design.jpg',
        slots: {
          tshirt: 'design.jpg',
        },
      },
      features: [
        'らくがきT 採用作品。娘と父の会話がそのままデザインになった、ほっこりユーモアの一着。',
        '「見てぇー。」から始まる家族のやりとり。鬼の家族かな？と言われた娘のツッコミが笑える。',
      ],
      description: `娘「見てぇー。」
父「おぉー、かわいいねー。」
娘「そだよー。」
父「鬼の家族かなー？」
娘「ユ・ニ・コーン！！（怒）」
父「うっ、ご、ごめん…」`,
      videoUrl:
        'https://www.instagram.com/p/DYxGOBMk9aA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥2,300',
          amazonLink: 'https://www.amazon.co.jp/AJIARIE-%E3%83%A6%E3%83%8B%E3%82%B3%E3%83%BC%E3%83%B3%E5%AE%B6%E6%97%8F-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0H2SFRJSZ?dib=eyJ2IjoiMSJ9.xQP8juZs2vSbvfIJs3hX5BZ5M6erEQISABPwzGEjIML8mUmOIFQi7B_0Od3aKdFoTfJ49xRPbPfbMT5rI8iYIRQCsCHL8W0iepRvXnnbupdXPYvOYQg-6wqR47ilpCz5CzL1tNK0EHMr29d0Asovrg.1wqi7rr-iDZLRSbu_EzVnZHibLuzsYRnF342LZwSJOg&dib_tag=se&qid=1779722997&refinements=p_4%3AAJIARIE&s=apparel&sr=1-3&customId=B0FJL1Q6SD&customizationToken=MC_Assembly_1%23B0FJL1Q6SD&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=34713cdf8a75eace2014068a518810d1&ref_=as_li_ss_tl',
          videoUrl:
            'https://www.instagram.com/p/DYxGOBMk9aA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        },
      ],
    },
    {
      id: 143,
      title: '4歳の娘が描いた ひよこ',
      brand: 'AJIARIE',
      image: '/designshelf/images/rakugaki/1/design.jpg',
      designImage: '/designshelf/images/rakugaki/1/design.jpg',
      price: '¥3,300',
      amazonLink: 'https://store.utaraska.co.jp/items/155188692',
      jpAssets: {
        root: '/designshelf/images/rakugaki/1',
        design: 'design.jpg',
        slots: {
          tshirt: 'design.jpg',
        },
      },
      features: [
        '4歳の娘が描いたひよこのラクガキを、そのままの愛らしさで商品化した一着。らくがきT 採用作品です。',
        '長いまつ毛のお目々と、なんとも言えないくちばし、ボディライン、足——すべてが愛しいらくがき作品です。',
      ],
      description:
        '4歳の娘が描いたひよこ。長いまつ毛のお目々と、なんとも言えないくちばし、ボディライン、足全てが最高に愛しい作品です。',
      videoUrl:
        'https://www.instagram.com/p/DYuH-75EyN8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
      variations: [
        {
          name: 'Tシャツ',
          price: '¥3,300',
          amazonLink: 'https://store.utaraska.co.jp/items/155188692',
          videoUrl:
            'https://www.instagram.com/p/DYuH-75EyN8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        },
      ],
    },
    {
      id: 142,
      title: "ゆるいライオンとライオン",
      image: "/designshelf/images/35_lionlion/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/35_lionlion/design.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0G7N3GVRP?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=024682cf4d97fd24ec888162f3fd42a1&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/35_lionlion",
        design: "design.png",
        slots: { tshirt: "jp/tshirt_model.jpg" },
      },
      features: [
        "左右に並ぶ二つの獅子の顔と、中央に配した赤い印章（漢字とカタカナを組み合わせた意匠）。太い輪郭と明快な形で一目で判るモチーフにしています。",
        "胸中央を想定したバランス設計。余白を活かした構図により、明るい背景・暗い背景のいずれでも判別しやすく表示されます。",
      ],
      description:
        "伝統的な獅子（シシ）モチーフを現代的にアレンジしたデザインです。二つの獅子が向かい合い、中央の印章が和の書表現を想起させるアクセントになっています。シルエットの明瞭さとコントラストを重視しているため、胸元での視認性に優れ、近くで見ると線の表情も楽しめます。日本的なグラフィックや文字モチーフを取り入れたコレクションに適した一枚です。",
      videoUrl:
        "https://www.instagram.com/reel/DXcVSp5AcIW/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://www.amazon.co.jp/dp/B0G7N3GVRP?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=024682cf4d97fd24ec888162f3fd42a1&ref_=as_li_ss_tl",
          videoUrl:
            "https://www.instagram.com/reel/DXcVSp5AcIW/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
      ],
    },
    {
      id: 141,
      title: "ゆるい虎と虎（ドット）",
      featurePageHref: '/odd/tiger-t-shirts',
      image: "/designshelf/images/41_tigertiger_pixel/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/41_tigertiger_pixel/design.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0GV1JQV31?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=8970f31833badf2f7dcc5fd63da4e3de&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/41_tigertiger_pixel",
        design: "design.jpg",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.jpg",
          sweat: "design.jpg",
          hoodie: "design.jpg",
          ziphoodie: "design.jpg",
        },
      },
      features: [
        "左右対称に配置されたドット絵タイガーの顔がユニークな構成。シンプルなデザインに込められたインパクトとバランスが魅力。",
        "和風アートのドット絵の虎をモチーフに、現代的なポップイラストのテイストを融合。ストリートファッションやアート好きに刺さるキャッチーな表現。"
      ],
      description: "このデザインは、虎（タイガー）の顔を左右対称に配置したユーモラスかつ力強いグラフィックアートです。伝統的な日本の動物モチーフに、アメコミ風のポップアートテイストを加えることで、アジアン×モダンな独自の世界観を表現。ミニマルな配置ながら視線を惹きつけるデザインは、和柄、アニマルデザイン、タイガーアート、ストリート系、レトロポップ、アートファッションといったジャンルに幅広く親和性があります。視覚的インパクトと遊び心が共存する、唯一無二のビジュアルです。",
      videoUrl: "https://www.instagram.com/reel/DWY-Ystgf-3/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0GV1JQV31?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=8970f31833badf2f7dcc5fd63da4e3de&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWY-Ystgf-3/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/dp/B0GV4JGY2F?tag=designshelf-22&linkCode=ll2" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/dp/B0GV4XKK2H?tag=designshelf-22&linkCode=ll2" },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/dp/B0GV4VZ3R9?tag=designshelf-22&linkCode=ll2" },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: "https://www.amazon.co.jp/dp/B0HQVKY65Y?tag=designshelf-22&linkCode=ll2" },
      ],
      carouselImages: ["/designshelf/images/41_tigertiger_pixel/design.jpg"],
    },
    {
      id: 103,
      title: "ゆるい虎と虎",
      featurePageHref: '/odd/tiger-t-shirts',
      image: "/designshelf/images/7_tigertiger/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/7_tigertiger/design.png",
      modelImage: "/designshelf/images/7_tigertiger/jp/sweat_model.png",
      jpAssets: {
        root: "/designshelf/images/7_tigertiger",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "jp/sweat_model.png",
          hoodie: "jp/hoodie.png",
          ziphoodie: "design.png",
        },
      },
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0D7SSCSYQ?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=29c400ad5f2a183e31a75b6a014e2dd7&ref_=as_li_ss_tl",
      features: [
        "左右対称に配置されたタイガーの顔がユニークな構成。シンプルなデザインに込められたインパクトとバランスが魅力。",
        "和風アートの虎モチーフに、現代的なポップイラストのテイストを融合。ストリートファッションやアート好きに刺さるキャッチーな表現。"
      ],
      description: "このデザインは、虎（タイガー）の顔を左右対称に配置したユーモラスかつ力強いグラフィックアートです。伝統的な日本の動物モチーフに、アメコミ風のポップアートテイストを加えることで、アジアン×モダンな独自の世界観を表現。ミニマルな配置ながら視線を惹きつけるデザインは、和柄、アニマルデザイン、タイガーアート、ストリート系、レトロポップ、アートファッションといったジャンルに幅広く親和性があります。視覚的インパクトと遊び心が共存する、唯一無二のビジュアルです。",
      videoUrl: "https://www.instagram.com/reel/DWT8nuqgQuS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0D7SSCSYQ?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=29c400ad5f2a183e31a75b6a014e2dd7&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWT8nuqgQuS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/dp/B0FYDT65SQ?tag=designshelf-22&linkCode=ll2" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/dp/B0FY3JSSNP?customId=B078RXFXSV&customizationToken=MC_Assembly_1%23B078RXFXSV&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=c5193435ddc34678e77cab7110cecde7&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQX05pPASTA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        {
          name: "パーカー",
          price: "¥4,400",
          amazonLink:
            "https://www.amazon.co.jp/dp/B0FWD2HLB2?linkCode=ll2&tag=designshelf-22&linkId=5ee61b5294a323ca487916d150e00aba",
          videoUrl:
            "https://www.instagram.com/reel/DfOCpdnB5KJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: "https://www.amazon.co.jp/dp/B0FWCVKWB6?tag=designshelf-22&linkCode=ll2" },
      ],
      carouselImages: ["/designshelf/images/7_tigertiger/design.png"],
    },
    {
      id: 112,
      title: "ゆるい風神雷神",
      image: "/designshelf/images/1_fujin_raijin/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/1_fujin_raijin/design.png",
      modelImage: "/designshelf/images/1_fujin_raijin/jp/sweat_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/UNSTOPPABLE-%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B09JJZ7CYL?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=16BXF8JLVJYH8&dib=eyJ2IjoiMSJ9.8FGzkuSUtFcutETQj8B1F3hq6tGhcZcyvz4LVrJKBMfyV3BL94XDkQ3U5WTEcYzViI0xOqvyNG8_kM1J3F55C4wkZue7QdCPmdrlIi81nUElH2VMsaikhKYjQHiEKuS8I_E9WBvloHjgzLVgS2GAWeGGZM82lQoSMg0ecdazZfCMJumadYqxfV4FdL8iAPXGkXWzUx839s9OG0Ya1uxuMuJ7CONN6cTm882Hv6Ang1RfpXsa-SG5WBV2jXrbxq3c00HW6lqAzS2gWfC8pFHEL7O8MwBbTTaJ200JRb_0mjI.4y1az5zT80oVw_6mRH43pgeMgZGUOyJfot7742qts8Y&dib_tag=se&keywords=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E%2Bt%E3%82%B7%E3%83%A3%E3%83%84&qid=1773848900&sprefix=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9Et%E3%82%B7%E3%83%A3%E3%83%84%2Caps%2C195&sr=8-28&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5824a65a2f3273b6cd66f9bad85b8c46&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/1_fujin_raijin",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "jp/sweat_model.png",
          hoodie: "en/hoodie_model.jpg",
          ziphoodie: "jp/zip_hoodie_model.png",
        },
      },
      features: [
        "風神と雷神を可愛くデフォルメしたキャラクターアート。伝統モチーフをユーモラスに再構築した現代和風デザイン",
        "左右対称の配置とコンパクトな構図が印象的。ミニマルながらアート性が高く、ストリート系やポップアートファッションに最適"
      ],
      description: "このデザインは、日本の伝統美術に登場する「風神」と「雷神」をベースに、親しみやすいデフォルメキャラクターとして表現した和風ポップアートです。軽妙な表情とポップな色使いが特徴で、古典的な神話モチーフを現代的なスタイルへと再解釈しています。「風神雷神デザイン」「ポップアートファッション」など複数のキーワードに親和性が高く、日常着としてもギフトとしても魅力的なビジュアルアートです。",
      videoUrl: "https://www.instagram.com/reel/DWCClKQgdg2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/UNSTOPPABLE-%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B09JJZ7CYL?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=16BXF8JLVJYH8&dib=eyJ2IjoiMSJ9.8FGzkuSUtFcutETQj8B1F3hq6tGhcZcyvz4LVrJKBMfyV3BL94XDkQ3U5WTEcYzViI0xOqvyNG8_kM1J3F55C4wkZue7QdCPmdrlIi81nUElH2VMsaikhKYjQHiEKuS8I_E9WBvloHjgzLVgS2GAWeGGZM82lQoSMg0ecdazZfCMJumadYqxfV4FdL8iAPXGkXWzUx839s9OG0Ya1uxuMuJ7CONN6cTm882Hv6Ang1RfpXsa-SG5WBV2jXrbxq3c00HW6lqAzS2gWfC8pFHEL7O8MwBbTTaJ200JRb_0mjI.4y1az5zT80oVw_6mRH43pgeMgZGUOyJfot7742qts8Y&dib_tag=se&keywords=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E%2Bt%E3%82%B7%E3%83%A3%E3%83%84&qid=1773848900&sprefix=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9Et%E3%82%B7%E3%83%A3%E3%83%84%2Caps%2C195&sr=8-28&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5824a65a2f3273b6cd66f9bad85b8c46&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWCClKQgdg2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "長袖Tシャツ", price: "¥2,980", amazonLink: "https://www.amazon.co.jp/dp/B0GT1RV6N2?tag=designshelf-22&linkCode=ll2" },
        { name: "トレーナー", price: "¥3,980", amazonLink: "https://www.amazon.co.jp/%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E7%A5%9E%E3%82%AD%E3%83%A3%E3%83%A9-%E3%83%9D%E3%83%83%E3%83%97%E3%82%A2%E3%83%BC%E3%83%88%E3%83%95%E3%82%A1%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E5%92%8C%E9%A2%A8-%E3%83%88%E3%83%AC%E3%83%BC%E3%83%8A%E3%83%BC/dp/B0FVKY6GG7?dib=eyJ2IjoiMSJ9.Djs-xnpnjutTH01g4qR5a8Kdz8HIqKL8nog0hy5bJdSZj0lqkKu4hDwWogm_1LtKKvC8v0VjiAL6eFBGi8rWpmugN6OoJmJZ_yFV9CTgSvHmNcK4sHEXFx0LLc-lRmk8i4TC4A0lYRlYmTdV9nBCFtX6FhSVDO86Ya_4Hp2eDl2K1NSb3KU3VpaT4SdyH0TMz8rFrAzrxx1vt4bVitkf-zichJL21cdxc-78YtnTP2Fn5sVPVHeSQpG_ppqf7bfjlA5ycZPZgy_HtznDbBdOiIJk5wmIpXmFLlXj4H7ZkRs.4H07JeCdfFnkz-KWqppmw8x9aonL779FLfFhyLs6eLc&dib_tag=se&qid=1763080463&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-24&customId=B078RZR8ZS&customizationToken=MC_Assembly_1%23B078RZR8ZS&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=a24fb5e1016f7624c6983f8fb2c395e6&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DRBGUjCgQZ4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "パーカー", price: "¥4,300", amazonLink: "https://www.amazon.co.jp/dp/B0FVKWXFTR?tag=designshelf-22&linkCode=ll2" },
        { name: "ジップパーカー", price: "¥4,480", amazonLink: "https://www.amazon.co.jp/%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E7%A5%9E%E3%82%AD%E3%83%A3%E3%83%A9-%E3%83%9D%E3%83%83%E3%83%97%E3%82%A2%E3%83%BC%E3%83%88%E3%83%95%E3%82%A1%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E5%92%8C%E9%A2%A8-%E3%82%B8%E3%83%83%E3%83%97%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FVKQ2ZWB?dib=eyJ2IjoiMSJ9.Hp_1I66NCXAZfU-BIU7LMw9KmjqjVtdT4UKfHVpY6u14zcPP1y_0eQm4wJ8LC3jxPw6as1enhNqJ8Vj5vcHc0H6pwxJsKhocJ5mBTtGpCnaxesiM6naJR-B848K-jVNDxbfg6iZHkhj3bpiDIsEYKLHUkKupvEc4O49xGgtHjuBPlleTyiTQb_cBCYc_easGbTNmXiTBjYaUf4zhvR8KLIlrOg-j3HcPmrkKQ7jbAJNqW1JeQi7RGGep50rcp0iaEFyo4oTadXMRz7jkey7SR9NsV0GxtWswrNVyHkWdzxY.FpwaIX2BfSVriAi53IIcJkSk7UG2-7TZGM-LyNxoIPA&dib_tag=se&qid=1761380626&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-11&customId=B07PB7M4F1&customizationToken=MC_Assembly_1%23B07PB7M4F1&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=d146484ef81edc6c96c651ccbda2d107&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQOlTdWAWx8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" }
      ],
      carouselImages: ["/designshelf/images/1_fujin_raijin/design.png"],
    },
    {
      id: 102,
      title: "ゆるい龍と虎",
      featurePageHref: '/odd/tiger-t-shirts',
      image: "/designshelf/images/5_dragon_tiger/design.png",
      designImage: "/designshelf/images/5_dragon_tiger/design.png",
      modelImage: "/designshelf/images/5_dragon_tiger/jp/hoodie_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E8%99%8E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7P3W2SF?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5d3ea2ece63203560276abbaed11bb31&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/5_dragon_tiger",
        design: "design.png",
        slots: {
          tshirt: "design.png",
          longsleeve: "design.png",
          sweat: "design.png",
          hoodie: "jp/hoodie_model.png",
          ziphoodie: "design.png",
        },
      },
      features: [
        "伝説の神獣「龍」と猛獣「虎」が向かい合う、力強くもユーモラスな構図。和風×対称構図の王道をポップなイラストで再構築。",
        "キャラクター調にデフォルメされた表情が印象的。親しみやすさとエネルギーを兼ね備えた現代アジアンアートの一作。"
      ],
      description: "このデザインは、東洋の象徴的存在である「龍」と「虎」が向かい合う\"龍虎相対\"の構図を、ポップなテイストとキャラクター風の表現で現代的に再解釈したアートワークです。左右に配置された顔が視線を交わすことで、静的ながらも緊張感のある対峙を演出。伝統的な龍虎モチーフにユーモアと親しみやすさを加えることで、アートファッション・和風ポップ・ストリート系・デフォルメアニマルデザインなど多ジャンルにマッチするビジュアルに仕上がっています。文化的象徴性とデザイン性の両方を兼ね備えた作品です。",
      videoUrl: "https://www.instagram.com/reel/DV9MgQ-gXH5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E8%99%8E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7P3W2SF?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5d3ea2ece63203560276abbaed11bb31&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DV9MgQ-gXH5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/%E9%BE%8D-%E5%AF%BE%E6%B1%BA-%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E9%95%B7%E8%A2%96T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0GSRJFK8T?dib=eyJ2IjoiMSJ9.Mex1V0bjw2QE7EPrWwazmWMbneBaVOngrobJA8gvms6WrquQFpkVLvQVWKqFDuu7EBp_G0tYH-QxEsANxGEW40vbOiN3DT4oGZB8rNMMPsHJTUYVVNy298FmgcnKFmo5QQuzWb2OhmFf_q3sxg2ak41f4XS-crjRXxhM0lLiGKUsY1pw1-cZd65aLMAujOjN4aOTSj0nZrHDDRzPPJfroyAkutPUKtmqRcNULdXGvhVnyj7xRZi4XtZAceMX4vsXd7xwpcifrUiL1NlCgUoXHpZSscUVbH6HGvmCBjVsaFM.S8JijCL7VZO4n_Gc2ptZeJBoNOAStdTBdSIIXieF9rM&dib_tag=se&qid=1797729106&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-122&xpid=nJC9GDIewPQKY&customId=B078RYLLL5&customizationToken=MC_Assembly_1%23B078RYLLL5&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=d1dc771dbae98e11088f2a6798c50eaa&ref_=as_li_ss_tl" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/dp/B0FV82Q7WL?social_share=cm_sw_r_cp_ud_dp_TQAV7PRW17RZFDZ936YR&customizationToken=MC_Assembly_1%23B078RZW7F5&customId=B078RZW7F5&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=c0cf5f82dfb988c28a11b1bc478ccfbe&ref_=as_li_ss_tl" },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/%E9%BE%8D-%E5%AF%BE%E6%B1%BA-%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FV7WXNMV?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-2&customId=B078RWX7VM&customizationToken=MC_Assembly_1%23B078RWX7VM&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=32b791b263ef0ef4d934ac81f7e2bc08&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQSnANAgZiM/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: "https://www.amazon.co.jp/%E9%BE%8D-%E5%AF%BE%E6%B1%BA-%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E3%82%B8%E3%83%83%E3%83%97%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FV84ZK1C?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-3&customId=B07PC7MJKM&customizationToken=MC_Assembly_1%23B07PC7MJKM&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=85d65fdc0ec55337f344c0e7b3e41846&ref_=as_li_ss_tl" }
      ],
    },
    {
      id: 133,
      title: "カラベラドクロと漢字",
      image: "/designshelf/images/40_skull/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/40_skull/design.png",
      modelImage: "/designshelf/images/40_skull/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0GMD32D8F?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=6ae66d1a81a2547715a5468def293d9c&ref_=as_li_ss_tl",
      featurePageHref: '/odd/calavera-kanji',
      jpAssets: {
        root: "/designshelf/images/40_skull",
        design: "design.png",
        carouselPrefix: ["/designshelf/images/40_skull/jp/tshirt_model2.jpg"],
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "design.png",
          hoodie: "design.png",
          ziphoodie: "design.png",
        },
      },
      features: [
        "装飾的な模様で描かれたドクロを主役に、花や植物の要素を組み合わせた構成。カラベラ風。",
        "漢字の「骨」と「ホネ」を組みわせて、判子風にデザイン。"
      ],
      description: "装飾模様をまとったカラベラ風ドクロを中心に、花や曲線的な要素を組み合わせたイラストデザインです。ドクロは怖さよりも親しみやすさを意識した表情で描かれ、全体を明るくポップな印象にまとめています。横に配置された漢字モチーフは印章を思わせる形で、日本らしい視覚的アクセントとして機能します。ドクロ、漢字、カタカナといった要素を組み合わせ、日本文化とイラスト表現を楽しめるデザインです。",
      videoUrl: "https://www.instagram.com/reel/DVS3Lj5AR4C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://www.amazon.co.jp/dp/B0GMD32D8F?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=6ae66d1a81a2547715a5468def293d9c&ref_=as_li_ss_tl"
        },
        {
          name: "長袖Tシャツ",
          price: "¥2,750",
          amazonLink: "https://www.amazon.co.jp/dp/B0GMCV585Z?customId=B078RWLY49&customizationToken=MC_Assembly_1%23B078RWLY49&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=d7d50c8796bd8aba621d06a5ecd4caa3&ref_=as_li_ss_tl"
        },
        {
          name: "トレーナー",
          price: "¥3,960",
          amazonLink: "https://www.amazon.co.jp/dp/B0GQP4QK4H?tag=designshelf-22&linkCode=ll2"
        },
        {
          name: "パーカー",
          price: "¥4,400",
          amazonLink: "https://www.amazon.co.jp/dp/B0GQP8SCVR?tag=designshelf-22&linkCode=ll2"
        },
        {
          name: "ジップパーカー",
          price: "¥4,600",
          amazonLink: "https://www.amazon.co.jp/dp/B0GQPCVSKG?tag=designshelf-22&linkCode=ll2"
        }
      ],
      carouselImages: ["/designshelf/images/40_skull/design.png"],
    },
    {
      id: 132,
      title: "ゆるい龍と漢字と龍",
      image: "/designshelf/images/39_dragondragon2/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/39_dragondragon2/design.png",
      modelImage: "/designshelf/images/39_dragondragon2/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0GLDTGKPD?social_share=cm_sw_r_cp_ud_dp_Q8VKW3HJH6DCEQKE3TFJ&customizationToken=MC_Assembly_1%23B0FJKL4LWG&customId=B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=25c1974c02368b0e3a321f88a458bb10&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/39_dragondragon2",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "design.png",
          hoodie: "jp/hoodie_model.png",
          ziphoodie: "design.png",
        },
      },
      features: [
        "左右に向かい合う二体の龍を大胆な線で描き、中央に漢字とカタカナを組み合わせた判子風モチーフを配置。日本的な力強さと象徴性が一目で伝わる構成です。",
        "龍の表情と輪郭を際立たせたシンメトリー構図。余白を活かした配置により、縮小表示でも龍と文字の存在感が明確に伝わります。"
      ],
      description: "日本の伝承や装飾表現に着想を得た龍（ドラゴン）モチーフを、漢字とカタカナの判子デザインと組み合わせたグラフィックです。左右に向かい合う龍の構図と中央の文字要素によって、視線が自然に集まるよう設計しています。線と形を整理することで視認性を高め、日本らしさと現代的なグラフィック表現を両立させたデザインに仕上げています。日本文化や文字モチーフを取り入れたコレクションに適した一枚です。",
      videoUrl: "https://www.instagram.com/reel/DXj8AXgARbT/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://www.amazon.co.jp/dp/B0GLDTGKPD?social_share=cm_sw_r_cp_ud_dp_Q8VKW3HJH6DCEQKE3TFJ&customizationToken=MC_Assembly_1%23B0FJKL4LWG&customId=B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=25c1974c02368b0e3a321f88a458bb10&ref_=as_li_ss_tl",
          videoUrl: "https://www.instagram.com/reel/DXj8AXgARbT/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
        {
          name: "長袖Tシャツ",
          price: "¥2,750",
          amazonLink: "https://www.amazon.co.jp/dp/B0GLNZGZZJ?social_share=cm_sw_r_cp_ud_dp_C8ASF7YP7FDPEF0PVD80&customizationToken=MC_Assembly_1%23B078RWLY49&customId=B078RWLY49&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=ba32c7ddd8a355e3a4ce00d337f08d58&ref_=as_li_ss_tl"
        },
        {
          name: "トレーナー",
          price: "¥3,960",
          amazonLink: "https://www.amazon.co.jp/dp/B0GLFKWC1B?social_share=cm_sw_r_cp_ud_dp_04JG5QA95E03PZTH129Q&customizationToken=MC_Assembly_1%23B078RZCQZR&customId=B078RZCQZR&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=24acc8d5057545098cae308c0b9fbe53&ref_=as_li_ss_tl"
        },
        {
          name: "パーカー",
          price: "¥4,400",
          amazonLink: "https://www.amazon.co.jp/dp/B0GLP3RFG6?social_share=cm_sw_r_cp_ud_dp_QSSGY8SABPVA8K1FSZYC&customizationToken=MC_Assembly_1%23B078RXQC7K&customId=B078RXQC7K&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=df6b46d3641c52dd435cb342202590e2&ref_=as_li_ss_tl",
          videoUrl: "https://www.instagram.com/reel/DUeRgZpAf35/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
        {
          name: "ジップパーカー",
          price: "¥4,600",
          amazonLink: "https://www.amazon.co.jp/dp/B0GLPBSTVN?tag=designshelf-22&linkCode=ll2",
        }
      ],
      carouselImages: [
        "/designshelf/images/39_dragondragon2/jp/tshirt_model.jpg",
        "/designshelf/images/39_dragondragon2/design.png",
      ],
    },
    {
      id: 131,
      title: "ファンキーヒゲダルマ",
      image: "/designshelf/images/sharezoh/4/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/sharezoh/4/design.png",
      modelImage: "/designshelf/images/sharezoh/4/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0GM1P6XWT?social_share=cm_sw_r_cp_ud_dp_FS5GE2D6GE37C69KFTVT&customizationToken=MC_Assembly_1%23B0FJKL4LWG&customId=B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=cc5dab114571cf71cbd0af7e9ba9acb6&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/sharezoh/4",
        design: "design.png",
        slots: { tshirt: "jp/tshirt_model.jpg" },
      },
      features: [
        "ヘルメットをかぶった男を中心に、子どもとペンギンを組み合わせたキャラクター構成。異なる存在を一つの円形フレームにまとめ、視線が自然と中央に集まるデザインです。",
        "表情や小物に個性を持たせつつ、全体をシンプルな形で整理。登場人物それぞれの関係性が一目で伝わる、ストーリー性のある構図になっています。"
      ],
      description: "ヘルメットをかぶったファンキーな男を主役に、寄り添う子どもとペンギンを描いたキャラクターイラストです。異なる立場や雰囲気の存在を同じ画面に配置することで、不思議な一体感と物語性を生み出しています。円形のフレーム構成により全体のバランスを保ち、細かな表情や仕草が自然と目に入るよう設計されています。ユーモアと想像の余地を残した、印象に残るキャラクターデザインです。",
      videoUrl: "https://www.instagram.com/reel/DUcaL6ygU1P/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==",
    },
    {
      id: 130,
      title: "ネコ耳ニットキャップ青年",
      image: "/designshelf/images/sharezoh/3/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/sharezoh/3/design.png",
      modelImage: "/designshelf/images/sharezoh/3/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0GLR3K6DR?social_share=cm_sw_r_cp_ud_dp_75F8RSNF8VFCZ7BF1CKG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&customId=B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=cd83275f00df02d3f006ac5800f98f5d&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/sharezoh/3",
        design: "design.png",
        slots: { tshirt: "jp/tshirt_model.jpg" },
      },
      features: [
        "ガムを大きく膨らませた人物を主役に、河童の子供のキャラクターを組み合わせたイラスト。丸いフレーム構図が視線を中央に集め、表情の対比が印象に残ります。",
        "抑えた線の情報量と分かりやすい配色で、人物と河童それぞれの個性を明確に表現。シンプルな形で構成され、ひと目で関係性が伝わるデザインです。"
      ],
      description: "ガムを膨らませる人物と、寄り添うように描かれた河童の子供を組み合わせたキャラクターイラストです。余裕のある表情の人物と、感情の伝わる河童の仕草を対比させることで、見る人が自然と物語を想像できる構成にしています。全体を円形のフレームに収めることで画面がまとまり、キャラクターの存在感が際立つデザインに仕上げています。ユーモアと個性を感じさせるイラスト表現を好む方に向けた一作です。",
      videoUrl: "https://www.instagram.com/reel/DUcYvGLAV52/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    },
    {
      id: 129,
      title: "子虎に好かれたライダー",
      image: "/designshelf/images/sharezoh/2/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/sharezoh/2/design.png",
      modelImage: "/designshelf/images/sharezoh/2/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0GLR1N5TP?social_share=cm_sw_r_cp_ud_dp_SSZZ2SFHF8QT469GPHTP&customizationToken=MC_Assembly_1%23B0FJKL4LWG&customId=B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=973a9a2e4c77cd6151acbfa2114c1428&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/sharezoh/2",
        design: "design.png",
        slots: { tshirt: "jp/tshirt_model.jpg" },
      },
      features: [
        "ゴーグルをかけた人物と、腕に抱えられた小さな虎を組み合わせたキャラクターイラスト。丸いフレーム構図が全体をまとめ、視線が自然に中心へ集まります。",
        "誇張された表情とシンプルな色使いで、ひと目で物語性が伝わるデザイン。線と形を整理し、縮小表示でもキャラクターの関係性が分かりやすい構成です。"
      ],
      description: "人物と動物を組み合わせた、親しみやすく個性的なキャラクターイラストです。ゴーグル姿の人物と寄り添う虎を一つの円形フレームに収め、表情や仕草から想像が広がるようデザインしています。線と色をシンプルにまとめることで、主役となるキャラクターが際立ち、見る人に印象を残す構成に仕上げています。ストーリー性のあるイラストや、ユーモアを感じさせるキャラクターデザインを好む方に向けた一作です。",
      videoUrl: "https://www.instagram.com/reel/DUcXhdXAa0V/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    },
    {
      id: 128,
      title: "愛を叫ぶアフロ青年",
      image: "/designshelf/images/sharezoh/1/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/sharezoh/1/design.png",
      modelImage: "/designshelf/images/sharezoh/1/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0GLQT3424?social_share=cm_sw_r_cp_ud_dp_4QAQPS34HSYK43AQ96YP&customizationToken=MC_Assembly_1%23B0FJKL4LWG&customId=B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=247ed26e763c6265caf7d4e55a80abc9&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/sharezoh/1",
        design: "design.png",
        slots: { tshirt: "jp/tshirt_model.jpg" },
      },
      features: [
        "大きく口を開けた人物と、腕に抱えられたニワトリを組み合わせた、強い表情が印象的なキャラクターイラスト。丸いフレーム構図で視線が自然に中央へ集まります。",
        "誇張された顔の表情とシンプルな色使いにより、ひと目でユーモラスさが伝わるデザイン。線と形を整理し、縮小表示でもキャラクター性が損なわれない構成です。"
      ],
      description: "人物と動物を組み合わせた、コミカルでインパクトのあるキャラクターイラストです。大きく誇張した表情とポーズを中心に構成し、見る側に強い印象を残すようデザインしています。丸いフレーム内にまとめることで全体のバランスを保ち、主役となるキャラクターが際立つよう調整しています。ユーモアのあるイラスト表現や、個性的なキャラクターデザインを好む方に向けた一作です。",
      videoUrl: "https://www.instagram.com/reel/DUbK3zrgbbc/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    },
    {
      id: 117,
      title: "向かい合う ニヤついたパンダ",
      image: "/designshelf/images/33_panda/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/33_panda/design.png",
      modelImage: "/designshelf/images/33_panda/jp/hoodie_model.jpg",
      price: "¥3,300",
      amazonLink: "https://store.utaraska.co.jp/items/153112461",
      jpAssets: {
        root: "/designshelf/images/33_panda",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
        },
      },
      features: [
        "左右に向かい合うゆるいタッチのパンダの顔をワンポイントで配したビジュアル。太めの輪郭と点描風の毛並み表現で視認性を高めつつ、表情はゆるく抑えて日常使いしやすい仕上げにしています",
        "モノトーンを基調に部分的なアクセント色を抑えることで、色違い展開や複数アイテム展開がしやすい構成にしています。胸元ワンポイントのため重ね着やジャケットとの相性が良く、ギフト展開にも適したデザインです"
      ],
      description: "このデザインは、向かい合う二つのパンダ顔を中心に据えたシンプルなイラストです。線は太めに取り、顔の輪郭と表情を明確にすることで遠目でも目を引き、点描的な毛並みや手のひらのパーツで細部の親しみやすさを出しています。胸元ワンポイントに収めることで主張が強くなりすぎず、普段着への取り入れやすさを重視しました。",
      videoUrl: "https://www.instagram.com/reel/DRuPBASgbfU/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥3,300",
          amazonLink: "https://store.utaraska.co.jp/items/153112461"
        },
      ],
    },
    {
      id: 114,
      title: "向かい合う　目がイってる般若",
      image: "/designshelf/images/30_hannya/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/30_hannya/design.png",
      modelImage: "/designshelf/images/30_hannya/jp/hoodie_model.png",
      price: "¥3,300",
      amazonLink: "https://store.utaraska.co.jp/items/153118426",
      jpAssets: {
        root: "/designshelf/images/30_hannya",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
        },
      },
      features: [
        "向かい合う般若の顔を炎で囲んだ和風モチーフ。輪郭は太めでゆるいタッチにまとめ、強すぎない存在感を狙ったビジュアル設計。",
        "デザインを主役にするワンポイント配置。和の伝統要素とポップな線表現を組み合わせ、年代や性別を問わずコーデに取り入れやすい見え方を意識している。"
      ],
      description: "向かい合う二つの般若の顔を、炎のモチーフで包んだ和風イラストです。線は柔らかめにしつつ表情の輪郭を強調することで、和の雰囲気を保ちながら日常使いしやすいデザインに仕上げています。胸元ワンポイントに収めることで主張が強くなりすぎず、ジャケットや重ね着とも相性が良くなります。",
      videoUrl: "https://www.instagram.com/reel/DWeHNH6AS2_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥3,300",
          amazonLink: "https://store.utaraska.co.jp/items/153118426",
          videoUrl: "https://www.instagram.com/reel/DWeHNH6AS2_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
        },
      ],
      carouselImages: [
        "/designshelf/images/30_hannya/jp/hoodie_model.png",
        "/designshelf/images/30_hannya/design.png",
      ],
    },
    {
      id: 113,
      title: "ゆるいユニコーンとユニコーン",
      image: "/designshelf/images/29_unicorn/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/29_unicorn/design.png",
      modelImage: "/designshelf/images/29_unicorn/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%90%91%E3%81%8B%E3%81%84%E5%90%88%E3%81%86%E3%82%86%E3%82%8B%E3%81%84%E3%83%A6%E3%83%8B%E3%82%B3%E3%83%BC%E3%83%B3-face2face-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0G3B88CZZ?dib=eyJ2IjoiMSJ9.J82KLkJyOhaz4yvdkLbzHihTIcla7FstjWQhCDijtVcSeB8YEXJ1sd5JmVV86w--w0SZ2JqRtYqCBTKdEgTJDdxvgF-TPSz7IMhxsIEdt4Cvv8p3heyfLmxjj-MHWgs1BnXYNsYuS8ENFvdRn3c3MDMRM8jiHGS67y768_qPthNt_nlmO6tb_AuGd7wJTyuJc2f4z4eRuQrN7-cFraSgo8HqKtZbRExCzEaQCPPaIDyeDQApYgEP2tvpJTwlXrAhfFjObEGQjhcufNeZSRNfroG43g0RaU7BM3qcDKhYysM.G0Kh1O_oo5xThhIdt9Khn4jgKZc-Yotgzj1L6XSK-dc&dib_tag=se&qid=1776988357&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-8&customId=B0FJKX4N1W&customizationToken=MC_Assembly_1%23B0FJKX4N1W&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=928bbdc85964ea0e766cf1785753f526&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/29_unicorn",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "jp/sweat_model.png",
          hoodie: "design.png",
          ziphoodie: "design.png",
        },
      },
      features: [
        "左右に向かい合うユニコーンの顔をこだわりのゆるいタッチで描かれているデザイン。可愛さとユーモアを両立させ、日常のコーデに馴染む見え方を意識しています。",
        "どんな色でも映える配色設計で、ギフトやプレゼント、季節商品としても扱いやすいです。"
      ],
      description: "向かい合う二つのユニコーン顔を中心にしたシンプルなビジュアルデザインです。線を太めにしつつ表情はゆるくまとめているため、子供から大人まで幅広く使いやすいのが特徴です。胸元ワンポイントに収めることで主張が強くなりすぎず、複数の色やアイテムに展開しやすい設計にしています。",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%90%91%E3%81%8B%E3%81%84%E5%90%88%E3%81%86%E3%82%86%E3%82%8B%E3%81%84%E3%83%A6%E3%83%8B%E3%82%B3%E3%83%BC%E3%83%B3-face2face-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0G3B88CZZ?dib=eyJ2IjoiMSJ9.J82KLkJyOhaz4yvdkLbzHihTIcla7FstjWQhCDijtVcSeB8YEXJ1sd5JmVV86w--w0SZ2JqRtYqCBTKdEgTJDdxvgF-TPSz7IMhxsIEdt4Cvv8p3heyfLmxjj-MHWgs1BnXYNsYuS8ENFvdRn3c3MDMRM8jiHGS67y768_qPthNt_nlmO6tb_AuGd7wJTyuJc2f4z4eRuQrN7-cFraSgo8HqKtZbRExCzEaQCPPaIDyeDQApYgEP2tvpJTwlXrAhfFjObEGQjhcufNeZSRNfroG43g0RaU7BM3qcDKhYysM.G0Kh1O_oo5xThhIdt9Khn4jgKZc-Yotgzj1L6XSK-dc&dib_tag=se&qid=1776988357&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-8&customId=B0FJKX4N1W&customizationToken=MC_Assembly_1%23B0FJKX4N1W&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=928bbdc85964ea0e766cf1785753f526&ref_=as_li_ss_tl",
          videoUrl: "https://www.instagram.com/reel/DXh4T-aAdV4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/dp/B0G3B8CPGF?tag=designshelf-22&linkCode=ll2" },
        {
          name: "トレーナー",
          price: "¥3,960",
          amazonLink: "https://www.amazon.co.jp/dp/B0G3B6RT4W?dib=eyJ2IjoiMSJ9.i3I9sKr4eHkgWgga8v2FIX90Kg8OtQTdZl4tDEP0cxbifOguakJ3HCNZMJUZCbR1KKLOYqNknkycMhBLw_5jNmugN6OoJmJZ_yFV9CTgSvHmNcK4sHEXFx0LLc-lRmk8i4TC4A0lYRlYmTdV9nBCFhOocwGPX3ktw46aHtS8s3skvE7jmjBzD0RpsfIf32Bo7d7ImZWtLqaZqUg3BxyM1W-oi9vvfBItc38X7u1S-kdwl0Nm--knsx9EC4MWvzD9HngsTF0JJxG0p2S-xzxNG_VzZx6TWcu9TgWWTARMMM8.Ypf4XeZWon56ng5ZSeo4k62IczuHW4bcl1j2AN3KGbU&dib_tag=se&qid=1763778675&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-13&customId=B078RZCQZR&customizationToken=MC_Assembly_1%23B078RZCQZR&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=6142174933afbf811509c277b670b781&ref_=as_li_ss_tl",
          videoUrl: "https://www.instagram.com/reel/DRWeWdfgaLw/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/dp/B0G3PR88JY?tag=designshelf-22&linkCode=ll2" },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: "https://www.amazon.co.jp/dp/B0G3PQPD4W?tag=designshelf-22&linkCode=ll2" },
      ],
      carouselImages: ["/designshelf/images/29_unicorn/design.png"],
    },
    {
      id: 108,
      title: "大きなライオン",
      image: "/designshelf/images/26_lion/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/26_lion/design.png",
      modelImage: "/designshelf/images/26_lion/jp/tshirt_model.jpg",
      price: "¥3,300",
      amazonLink: "https://store.utaraska.co.jp/items/153114726",
      jpAssets: {
        root: "/designshelf/images/26_lion",
        design: "design.png",
        slots: { tshirt: "jp/tshirt_model.jpg" },
      },
      features: [
        "ライオンを大胆で印象的なゆるいタッチで表現。ユニークで目を引くアートスタイル",
        "普段着、カジュアルコーデ、ギフト用途まで幅広く使える汎用性の高いデザイン"
      ],
      description: "力強さと愛嬌を併せ持つこのライオンモチーフは、日本文化やアジアンテイストを好む方におすすめ。個性を演出したいシーンやプレゼントにも最適です。単体での着用はもちろん、重ね着やカジュアルな外出着としても使いやすいデザインです。贈り物としても選びやすいデザインで、年代を問わず合わせやすい点が特徴です。",
      videoUrl: "https://www.instagram.com/reel/DXe0xx5AXm0/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥3,300",
          amazonLink: "https://store.utaraska.co.jp/items/153114726",
          videoUrl: "https://www.instagram.com/reel/DXe0xx5AXm0/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
      ],
    },
    {
      id: 324,
      title: "王とライオン",
      image: "/designshelf/images/47_lion_kanji/desgin.png",
      designImage: "/designshelf/images/47_lion_kanji/desgin.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0HT77JZ21?tag=designshelf-22&linkCode=ll2",
      carouselImages: ["/designshelf/images/47_lion_kanji/desgin.png"],
      features: [
        "漢字の「王」と、たてがみのあるライオンの顔を並べたワンポイント。百獣の王をゆるいタッチで表したデザイン。",
        "文字と動物を左右に置いたシンプルな構図で、白や淡い色のTシャツでも柄が読みやすい。"
      ],
      description: "「王」の漢字と、丸いたてがみのライオンの顔を並べたイラストです。ライオンは目と口を大きく取り、動物だとすぐ分かる形にしています。漢字と動物モチーフを組み合わせた、普段着に使いやすい一枚です。",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0HT77JZ21?tag=designshelf-22&linkCode=ll2" }
      ],
    },
    {
      id: 107,
      title: "ゆるい阿修羅",
      image: "/designshelf/images/4_ashura/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/4_ashura/design.png",
      modelImage: "/designshelf/images/4_ashura/jp/hoodie_model.png",
      price: "¥3,300",
      amazonLink: "https://store.utaraska.co.jp/items/153118438",
      jpAssets: {
        root: "/designshelf/images/4_ashura",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
        },
      },
      features: [
        "阿修羅像をモチーフに、ゆるキャラ風に再構築したユニークなアートデザイン。伝統とユーモアが融合した現代風ミニマル仏像イラスト。",
        "シンプルながら存在感のある線画スタイルと、和柄をあしらった腰巻がアクセント。仏像ファンや仏教カルチャーに興味のある人にも刺さる個性派グラフィック。"
      ],
      description: "このデザインは、日本で広く知られる阿修羅像を、ポップかつユーモラスなタッチで表現した\"ゆるアート\"作品です。宗教的荘厳さよりも、日常に溶け込むかわいさと不思議な存在感を持ち、仏像・仏教カルチャー・和風アート・ご利益デザイン・ゆるキャラ・サブカル・アジアンテイストといった複数のジャンルにアピールします。シンプルな白地に映えるミニマル構成で、老若男女問わず楽しめるデザインです。ユニークなギフトを探している方におすすめ。",
      videoUrl: "https://www.instagram.com/reel/DWY3QEmgS7C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥3,300", amazonLink: "https://store.utaraska.co.jp/items/153118438", videoUrl: "https://www.instagram.com/reel/DWY3QEmgS7C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
      ],
    },
    {
      id: 106,
      title: "ゆるい日本のお面たち",
      image: "/designshelf/images/2_japanese_masks/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/2_japanese_masks/design.png",
      modelImage: "/designshelf/images/2_japanese_masks/jp/sweat_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0D7X1JWJV?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=de310ee73bab901160b591058ee68c42&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/2_japanese_masks",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "jp/sweat_model.png",
          hoodie: "design.png",
          ziphoodie: "design.png",
        },
      },
      features: [
        "6種類の日本伝統仮面をポップに表現した、視覚的にインパクトのあるデザイン。",
        "能・狂言・祭りなどに登場する仮面をモチーフに、日本文化の奥深さをユーモラスに表現。"
      ],
      description: "「JAPANESE MASKS」の文字の上に、6種類の日本の伝統的な仮面がカラフルに描かれたユニークなデザインです。それぞれの仮面は、能や狂言、祭りなどで使用されるもので、文化的な背景や象徴的な意味を持っています。表情豊かで個性的な仮面が並ぶことで、日本文化の多様性や奥深さをユーモラスかつアーティスティックに表現しています。インパクトのあるビジュアルで、日本文化が好きな方、和モチーフのアートを楽しみたい方、個性的なスタイルを求める方におすすめです。",
      videoUrl: "https://www.instagram.com/reel/DWWOXW5gTSY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0D7X1JWJV?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=de310ee73bab901160b591058ee68c42&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWWOXW5gTSY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/dp/B0FH9WBYQT?tag=designshelf-22&linkCode=ll2" },
        { name: "トレーナー", price: "¥3,960", amazonLink: jpAmazonDp('B0FH9VJRZ4'), videoUrl: "https://www.instagram.com/reel/DWWOXW5gTSY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/dp/B0FH9YFJ13?tag=designshelf-22&linkCode=ll2" },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: "https://www.amazon.co.jp/dp/B0FH9ZKYR1?tag=designshelf-22&linkCode=ll2" },
      ],
      carouselImages: ["/designshelf/images/2_japanese_masks/design.png"],
    },
    {
      id: 105,
      title: "ゆるい虎",
      featurePageHref: '/odd/tiger-t-shirts',
      image: "/designshelf/images/3_tiger/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/3_tiger/design.png",
      modelImage: "/designshelf/images/3_tiger/jp/hoodie_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0DPX46DRR?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774613922&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-6&customId=B07536XX75&customizationToken=MC_Assembly_1%23B07536XX75&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=00830f88a7c8d0658fd2993a62d7f7ba&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/3_tiger",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "design.png",
          hoodie: "jp/hoodie_model.png",
          ziphoodie: "design.png",
        },
      },
      features: [
        "大胆で印象的な虎の顔を和風テイストで表現した、ユニークで目を引くアートスタイル。",
        "ゆるキャラ風のかわいらしさと、伝統的なジャパニーズタトゥーアートの要素を融合したポップなデザイン。"
      ],
      description: "このデザインは、和風のタトゥーアートから着想を得た虎の顔を、ポップでゆるいキャラクター風にアレンジしたものです。力強さと愛嬌を併せ持つこの虎モチーフは、日本文化やアジアンテイストを好む方におすすめ。個性を演出したいシーンやプレゼントにも最適です。",
      videoUrl: "https://www.instagram.com/reel/DWXiuyAAeuG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0DPX46DRR?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774613922&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-6&customId=B07536XX75&customizationToken=MC_Assembly_1%23B07536XX75&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=00830f88a7c8d0658fd2993a62d7f7ba&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWXiuyAAeuG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/dp/B0FW2VSX4Y?tag=designshelf-22&linkCode=ll2" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/dp/B0FW3D7D4Q?tag=designshelf-22&linkCode=ll2" },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FW2XZ3Z5?dib=eyJ2IjoiMSJ9.DgcZrcj9ZF4ZwYt72znmJYOLejvlTy7fpr_u4Ius2LESeB8YEXJ1sd5JmVV86w--afEgYwEcNreJ5VK9ZDIlXFtIHgL3Aedj2JXo_osl_FoczlkS5nGD3g85bGvF_k0rfOA1WjaUUtPzlRvwlR_Hi2K4mBXhCc9jMpd5p1PotwtEy23iyDONJem1XvHxAVFpeCej-I8VkZkpQ6vzFnXYQWvNaw6IBgXEjmj0j6icYIoTzV0ux3pHNlMCYPXpe3hRVXQb4ZBSMRlsarZ1apfc2lqaFimsoRmQFcPQ5GoN8rc.tzP_oVOIcN1XhhkfgheTY97YYdbFmm2JBsPky-NCbh8&dib_tag=se&qid=1761865636&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-15&customId=B078RXQC7K&customizationToken=MC_Assembly_1%23B078RXQC7K&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=be9a60af9787e6f525fb5372f20d8995&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQc5u-SgTfA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: "https://www.amazon.co.jp/dp/B0GS4F557Q?tag=designshelf-22&linkCode=ll2" },
      ],
      carouselImages: ["/designshelf/images/3_tiger/design.png"],
    },
    {
      id: 325,
      title: "向かい合うサンタ",
      image: "/designshelf/images/48_santa_sunglasses/tshirt_model.png",
      designImage: "/designshelf/images/48_santa_sunglasses/tshirt_model2.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0HTCJLW98?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=a269191dbb8a10ffbc6a537f9f8c76c1&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/48_santa_sunglasses",
        design: "tshirt_model2.png",
        slots: {
          tshirt: "tshirt_model.png",
        },
      },
      carouselImages: [
        "/designshelf/images/48_santa_sunglasses/tshirt_model.png",
        "/designshelf/images/48_santa_sunglasses/tshirt_model2.png",
      ],
      features: [
        "サングラスをかけたサンタの顔を、左右で向かい合わせたワンポイント。",
        "白や緑の生地に、白ひげと赤が映えるクリスマス向けのイラスト。"
      ],
      description: "赤帽子に白ひげ、星の入ったサングラスのサンタを左右に並べたイラストです。顔は大きく、遠くからでもサンタだと分かる形にしています。クリスマスの普段着に使いやすい一枚です。",
      videoUrl: "https://www.instagram.com/p/DgacFSMEx1e/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0HTCJLW98?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=a269191dbb8a10ffbc6a537f9f8c76c1&ref_=as_li_ss_tl" },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/dp/B0HTCHX3C5?customId=B078RWLY49&customizationToken=MC_Assembly_1%23B078RWLY49&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=480176a85d79d124da224e7d2f410e04&ref_=as_li_ss_tl" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/dp/B0HTCDHD12?customId=B078RZCQZR&customizationToken=MC_Assembly_1%23B078RZCQZR&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=26be59b587f1c60c4f94d730b2905e71&ref_=as_li_ss_tl" },
        { name: "パーカー", price: "¥4,400", amazonLink: jpAmazonDp('B0HTQYR4B2') },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: jpAmazonDp('B0HTQQHM94') },
      ],
    },
    {
      id: 323,
      title: "寅とトラ",
      featurePageHref: "/odd/tiger-t-shirts",
      image: "/designshelf/images/46_tora_kanji/desgin.png",
      designImage: "/designshelf/images/46_tora_kanji/desgin.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0HT776WYQ?tag=designshelf-22&linkCode=ll2",
      carouselImages: ["/designshelf/images/46_tora_kanji/desgin.png"],
      features: [
        "漢字の「寅」と、口を開けた虎の顔を並べたワンポイント。干支の虎をゆるいタッチで表したデザイン。",
        "文字と動物を左右に置いたシンプルな構図で、白や淡い色のTシャツでも柄が読みやすい。"
      ],
      description: "干支の「寅」を漢字で置き、その隣に丸みのある虎の顔を配したイラストです。虎の顔は目と口を大きく取り、遠くからでも動物だと分かる形にしています。和の文字と動物モチーフを組み合わせた、普段着に使いやすい一枚です。",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0HT776WYQ?tag=designshelf-22&linkCode=ll2" }
      ],
    },
    {
      id: 337,
      title: 'ほえる虎（白文字）',
      featurePageHref: '/odd/tiger-t-shirts',
      image: '/designshelf/images/50_tiger2b/tshirt_model_men.png',
      designImage: '/designshelf/images/50_tiger2b/design.png',
      modelImage: '/designshelf/images/50_tiger2b/tshirt_model_women.png',
      price: '¥2,300',
      amazonLink: hoeruToraPrimaryMerchLink.white,
      videoUrl: HOERU_TORA_WHITE_INSTAGRAM,
      jpAssets: {
        root: '/designshelf/images/50_tiger2b',
        design: 'design.png',
        slots: {
          tshirt: 'tshirt_model_men.png',
        },
      },
      features: [
        '口を大きく開けたタイガーの顔の下に、白の「TIGER」ロゴ。黒や濃い色のTシャツ・パーカー向けです。',
        'スカジャン風のポップな吠える虎。ゆるスタイル・ジャパン「吠える猛虎」シリーズ（50_tiger2b）です。',
      ],
      description:
        '虎 トラ 和柄 スカジャン風の「吠える猛虎」をモチーフにしたオリジナルデザインです。イラスト下の「TIGER」は白文字で、黒やネイビーなど濃い生地に合わせたバージョンです。AmazonではTシャツほか、長袖・トレーナー・パーカーなどもシリーズ内で展開しています。',
      carouselImages: [
        '/designshelf/images/50_tiger2b/design.png',
        '/designshelf/images/50_tiger2b/tshirt_model_men.png',
        '/designshelf/images/50_tiger2b/tshirt_model_women.png',
      ],
      variations: HOERU_TORA_WHITE_OFFERS.map((v) =>
        v.name === 'Tシャツ' ? { ...v, videoUrl: HOERU_TORA_WHITE_INSTAGRAM } : v,
      ),
    },
    {
      id: 338,
      title: 'ほえる虎（黒文字）',
      featurePageHref: '/odd/tiger-t-shirts',
      image: '/designshelf/images/50_tiger2a/design.png',
      designImage: '/designshelf/images/50_tiger2a/design.png',
      price: '¥2,300',
      amazonLink: hoeruToraPrimaryMerchLink.black,
      features: [
        '口を大きく開けたタイガーの顔の下に、黒の「TIGER」ロゴ。白や明るい色のTシャツ・パーカー向けです。',
        'スカジャン風のポップな吠える虎。ゆるスタイル・ジャパン「吠える猛虎」シリーズ（50_tiger2a）です。',
      ],
      description:
        '虎 トラ 和柄 スカジャン風の「吠える猛虎」をモチーフにしたオリジナルデザインです。イラスト下の「TIGER」は黒文字で、白やライトカラーの生地に合わせたバージョンです。AmazonではTシャツほか、長袖・トレーナー・パーカーなどもシリーズ内で展開しています。',
      carouselImages: ['/designshelf/images/50_tiger2a/design.png'],
      variations: [...HOERU_TORA_BLACK_OFFERS],
    },
    ...yuruStyleJapanGapProducts,
    {
      id: 104,
      title: "ゆるい龍と龍",
      image: "/designshelf/images/6_dragondragon/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/6_dragondragon/design.png",
      modelImage: "/designshelf/images/6_dragondragon/jp/hoodie_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E9%BE%8D-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7ST3BCV?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774614140&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=10f98261a10808a3a835ccdddb5467a7&ref_=as_li_ss_tl",
      jpAssets: {
        root: "/designshelf/images/6_dragondragon",
        design: "design.png",
        slots: {
          tshirt: "jp/tshirt_model.jpg",
          longsleeve: "design.png",
          sweat: "design.png",
          hoodie: "jp/hoodie_model.png",
          ziphoodie: "design.png",
        },
      },
      features: [
        "左右対称に配置されたドラゴンの顔がユニークで目を引くアートデザイン。ミニマルな構成ながらインパクト抜群。",
        "和風モチーフにポップアートの要素を加えた現代的グラフィック。アジアンテイスト、カジュアルファッション、ストリートアートにマッチ。"
      ],
      description: "このデザインは、左右対称に配置された龍（ドラゴン）の顔が特徴の、ポップで遊び心あふれる和風アートです。アート、ストリート系、アジアンモチーフ、和柄ファッション、オリエンタルデザインなど、幅広いジャンルに対応。デフォルメされた龍の表情がキャッチーで、男女問わず着こなしのアクセントとして最適です。個性的なファッションを楽しみたい方、ギフト用途にもおすすめの一着です。",
      videoUrl: "https://www.instagram.com/reel/DWYyGmEgUvG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E9%BE%8D-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7ST3BCV?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774614140&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=10f98261a10808a3a835ccdddb5467a7&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWYyGmEgUvG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "長袖Tシャツ", price: "¥2,750", amazonLink: "https://www.amazon.co.jp/dp/B0G1YK5K92?tag=designshelf-22&linkCode=ll2" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/dp/B0G1YBL2MH?tag=designshelf-22&linkCode=ll2" },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/dp/B0FY6LHTK1?customId=B0FHTJ9SL4&customizationToken=MC_Assembly_1%23B0FHTJ9SL4&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=9a3f99042dafa133e83a49073256f552&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQaXIDAgQbC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "ジップパーカー", price: "¥4,600", amazonLink: "https://www.amazon.co.jp/dp/B0FY6NZBP1?tag=designshelf-22&linkCode=ll2" },
      ],
      carouselImages: ["/designshelf/images/6_dragondragon/design.png"],
    },
  ];

  // 現在ポップアップ中の商品（ボタン表示制御用）
  const currentProductId = popupId ? parseInt(popupId.replace('imagePopup', '')) : null;
  const currentProduct: Product | undefined = currentProductId ? products.find(p => p.id === currentProductId) : undefined;

  const closeSimpleImagePopup = () => {
    setSimpleImagePopup(null);
    document.body.style.overflow = '';
  };

  const simplePopupProduct = simpleImagePopup
    ? products.find((p) => p.id === simpleImagePopup.productId)
    : undefined;
  const simplePopupSlides = simplePopupProduct
    ? getResolvedCarouselImages(simplePopupProduct, wearFilter)
    : [];
  const simplePopupSlideIndex =
    simpleImagePopup && simplePopupSlides.length > 0
      ? ((simpleImagePopup.slideIndex % simplePopupSlides.length) + simplePopupSlides.length) %
        simplePopupSlides.length
      : 0;
  const simplePopupImageSrc = simplePopupSlides[simplePopupSlideIndex] ?? '';

  const stepSimpleImagePopup = (delta: number) => {
    if (!simpleImagePopup || simplePopupSlides.length <= 1) return;
    const nextIndex =
      (simplePopupSlideIndex + delta + simplePopupSlides.length) % simplePopupSlides.length;
    setSimpleImagePopup({ productId: simpleImagePopup.productId, slideIndex: nextIndex });
    setCarouselIndices((prev) => ({
      ...prev,
      [simpleImagePopup.productId]: nextIndex,
    }));
  };

  const catalogProducts = products
    .filter((product) => {
      if (product.endDate) {
        const now = new Date().getTime();
        const end = new Date(product.endDate).getTime();
        if (end <= now) return false;
      }
      return true;
    })
    .filter((product) => matchesWearFilter(getProductWearTags(product), wearFilter))
    .sort((a, b) => {
      const pinOrder =
        wearFilter === 'figure' || wearFilter === 'all'
          ? [...YURU_STYLE_JP_NEW_PRODUCT_IDS, ...BASE_FIGURE_PIN_ORDER, ...ODD_HOOPERS_PIN_ORDER, 276]
          : [...YURU_STYLE_JP_NEW_PRODUCT_IDS, ...ODD_HOOPERS_PIN_ORDER, 276];
      const aIdx = pinOrder.indexOf(a.id);
      const bIdx = pinOrder.indexOf(b.id);
      if (aIdx === -1 && bIdx === -1) return 0;
      if (aIdx === -1) return 1;
      if (bIdx === -1) return -1;
      return aIdx - bIdx;
    });

  useEffect(() => {
    setCarouselIndices({});
  }, [wearFilter]);

  useEffect(() => {
    if (!simpleImagePopup) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSimpleImagePopup(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSimpleImagePopup(1);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [simpleImagePopup, simplePopupSlideIndex, simplePopupSlides.length]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm">
        <nav>
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
            <Link href="/odd" className="flex items-center">
              <Image 
                src="/designshelf/images/logo.png" 
                alt="utaraska odd" 
                width={120} 
                height={60}
                className="w-[100px] sm:w-[120px] h-auto hover:scale-105 transition-transform"
              />
              
            </Link>
            <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 sm:gap-6">
              <Link href="/odd" className="text-gray-600 hover:text-gray-900 transition-colors">ホーム</Link>
              <Link href="/odd/wallpaper" className="text-gray-600 hover:text-gray-900 transition-colors">無料スマホ壁紙</Link>
              <Link href="/odd/picks" className="text-gray-600 hover:text-gray-900 transition-colors">Amazonおすすめ</Link>
              <OddNoteNavLink />
              <Link href="/odd/tools" className="text-gray-600 hover:text-gray-900 transition-colors">3D制作ツール</Link>
              <Link href="/odd/rakugaki" className="text-gray-600 hover:text-gray-900 transition-colors">らくがきT</Link>
              <Link href="/odd/contact" className="text-gray-600 hover:text-gray-900 transition-colors">お問い合わせ</Link>
              <Link href="/odd/about" className="text-gray-600 hover:text-gray-900 transition-colors">運営情報</Link>
              <ShopRegionSwitch current="jp" variant="compact" className="ml-1" />
            </div>
          </div>
        </nav>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            オリジナルTシャツ・フィギュア | utaraska odd
          </h1>
          <nav aria-label="特集" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <Link href="/odd/basketball-t-shirts" className="text-gray-800 underline underline-offset-4">
              バスケTシャツを見る
            </Link>
            <Link href="/odd/tiger-t-shirts" className="text-gray-800 underline underline-offset-4">
              虎のTシャツを見る
            </Link>
          </nav>
        </div>

      {(wearFilter === 'tshirt' || wearFilter === 'all' || wearFilter === 'figure') && (
        <MakingJournalSection location={wearFilter === 'figure' ? 'figure' : 'catalog'} />
      )}

      {/* AI生成画像の注意書き */}
      <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
        <p className="text-xs text-yellow-800">
          <span className="font-semibold">ご注意：</span>
          一部の着用画像はAIで生成・編集しており、色味や細部が実物と異なる場合があります。ご購入前はAmazonの商品説明等をご確認ください。
        </p>
      </div>

      <div className="mb-6 rounded-lg border border-gray-200 bg-white px-4 py-4 shadow-sm">
        <p className="mb-3 text-center text-xs sm:text-sm text-gray-600">
          ご利用地域に合わせてストアをお選びください
        </p>
        <ShopRegionSwitch current="jp" />
      </div>
      
      {/* バナースライドショー */}
      <section className="mb-12">
        <div
          className="relative w-full overflow-hidden rounded-lg shadow-lg"
          style={{ aspectRatio: bannerRatios[currentBanner] || 1200 / 500 }}
        >
            {banners.map((banner, index) => {
              const bannerImage = (
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  fill
                  className="object-contain cursor-pointer"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 100vw"
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    const ratio = img.naturalWidth && img.naturalHeight ? (img.naturalWidth / img.naturalHeight) : undefined;
                    if (!ratio) return;
                    setBannerRatios((prev) => {
                      const next = [...prev];
                      next[index] = ratio;
                      return next;
                    });
                  }}
                />
              );
              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === currentBanner ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {/^https?:\/\//i.test(banner.link) ? (
                    <a
                      href={banner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full h-full"
                      onClick={() => {
                        if (!banner.couponLineButtonLocation) return;
                        trackCouponLineClick({
                          button_location: banner.couponLineButtonLocation,
                          link_url: banner.link,
                        });
                      }}
                    >
                      {bannerImage}
                    </a>
                  ) : (
                    <Link href={banner.link} className="block w-full h-full">
                      {bannerImage}
                    </Link>
                  )}
                </div>
              );
            })}

            <div
              className="absolute top-4 left-4 sm:top-6 sm:left-6 z-[5] pointer-events-none max-w-[min(92%,18rem)] sm:max-w-none"
              aria-hidden
            >
              <div className="rounded-lg bg-black/50 backdrop-blur-[2px] px-3 py-2 sm:px-4 sm:py-3 border border-white/15 shadow-lg">
                <p className="text-white text-base sm:text-xl font-bold leading-snug tracking-tight">
                  日本文化×遊び心
                </p>
                <p className="text-white/95 text-xs sm:text-base font-medium mt-1 sm:mt-1.5 leading-snug">
                  二度見されがちなTシャツ
                </p>
              </div>
            </div>
            
            {/* バナーインジケーター */}
            <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1 sm:gap-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentBanner(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
                    index === currentBanner ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
            
            {/* ナビゲーションボタン */}
            <button
              onClick={() => setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-1 sm:p-2 rounded-full hover:bg-black/70 transition-colors text-sm sm:text-base"
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentBanner((prev) => (prev + 1) % banners.length)}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-1 sm:p-2 rounded-full hover:bg-black/70 transition-colors text-sm sm:text-base"
            >
              ›
            </button>
          </div>
        </section>

        {/* 商品セクション */}
        <section>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <p className="text-sm font-medium text-gray-700 shrink-0 pt-0.5">アイテムで絞り込み</p>
            <div className="flex flex-wrap gap-2">
              {WEAR_FILTER_OPTIONS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectWearFilter(id)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    wearFilter === id
                      ? 'bg-gray-900 text-white shadow-sm'
                      : 'border border-gray-300 bg-white text-gray-700 hover:border-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="mb-8 rounded-lg border border-gray-200 bg-gray-50 px-4 py-4">
            <p className="mb-4 text-center text-xs sm:text-sm text-gray-600 leading-relaxed">
              Tシャツ以外（パーカー・トレーナー・長袖Tシャツなど）や、当サイトに掲載しきれていないデザインもAmazonで販売しています。下のボタンから全デザインをご確認ください。
            </p>
            <div className="flex justify-center">
              <a
                href={ALL_DESIGNS_AMAZON_URL}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="amazon-btn px-5 py-3 text-sm"
                aria-label="Amazonで販売中の全デザインを見る（らくがきTを除く）"
              >
                <span className="label">Amazonで販売中の全デザインを見る（らくがきTを除く）</span>
              </a>
            </div>
          </div>
          {catalogProducts.length === 0 ? (
            <p className="rounded-lg border border-dashed border-gray-300 bg-gray-50 py-12 text-center text-sm text-gray-600">
              この条件の商品はありません。「すべて」に戻すか、別のアイテムをお試しください。
            </p>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {catalogProducts.map((product, index) => {
              const carouselSlides = getResolvedCarouselImages(product, wearFilter);
              return (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300 w-full self-start">
                <div 
                  className="p-4 flex justify-center items-center h-72 bg-white cursor-pointer relative"
                  onClick={() => openImagePopup(product.id)}
                >
                  {carouselSlides.length > 0 ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {carouselSlides.map((img, imgIndex) => (
                        <Image
                          key={imgIndex}
                          src={img}
                          alt={`${product.title} - 画像${imgIndex + 1}`}
                          width={256}
                          height={256}
                          className={`object-contain hover:scale-105 transition-opacity duration-300 absolute ${
                            (carouselIndices[product.id] ?? 0) === imgIndex ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      ))}
                      {carouselSlides.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCarouselIndices((prev) => ({
                                ...prev,
                                [product.id]:
                                  prev[product.id] === undefined
                                    ? carouselSlides.length - 1
                                    : (prev[product.id] - 1 + carouselSlides.length) % carouselSlides.length,
                              }));
                            }}
                            className="absolute left-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-colors"
                            aria-label="前の画像"
                          >
                            ‹
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCarouselIndices((prev) => ({
                                ...prev,
                                [product.id]:
                                  prev[product.id] === undefined ? 1 : (prev[product.id] + 1) % carouselSlides.length,
                              }));
                            }}
                            className="absolute right-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-colors"
                            aria-label="次の画像"
                          >
                            ›
                          </button>
                          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 z-10">
                            {carouselSlides.map((_, dotIndex) => (
                              <button
                                key={dotIndex}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCarouselIndices((prev) => ({
                                    ...prev,
                                    [product.id]: dotIndex,
                                  }));
                                }}
                                className={`w-2 h-2 rounded-full transition-colors ${
                                  (carouselIndices[product.id] ?? 0) === dotIndex ? 'bg-white' : 'bg-white/50'
                                }`}
                                aria-label={`画像${dotIndex + 1}に移動`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  ) : (
                    <Image 
                      src={product.modelImage ?? product.image}
                      alt={product.title}
                      width={256}
                      height={256}
                      className="object-contain hover:scale-105 transition-transform"
                    />
                  )}
                  {product.endDate && (
                    <span className="absolute top-2 left-2 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded z-20">期間限定</span>
                  )}
                  {isSoldOutProduct(product) && (
                    <span className="absolute top-2 left-2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded z-20">Sold Out</span>
                  )}
                  {showsNewBadge(product) && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-20">NEW</span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="mb-1 line-clamp-2 h-14 text-lg font-semibold leading-7 text-gray-800">
                    {product.featurePageHref ? (
                      <Link
                        href={product.featurePageHref}
                        className="text-gray-800 underline decoration-gray-400 underline-offset-2 transition-colors hover:text-blue-700 hover:decoration-blue-700"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {product.title}
                      </Link>
                    ) : (
                      product.title
                    )}
                  </h3>
                  {product.brand && (
                    <p className="mb-2 text-xs font-medium tracking-wide text-gray-500">{product.brand}</p>
                  )}
                  {product.endDate && <CountdownTimer endDate={product.endDate} />}
                  {(() => {
                    const listRows = getProductListRows(product, wearFilter);
                    const sharedReelAfterList =
                      product.videoUrl &&
                      PRODUCT_REEL_FALLBACK_IDS.has(product.id) &&
                      !(
                        wearFilter === 'longsleeve' &&
                        NO_SHARED_REEL_WHEN_LONGSLEEVE_FILTER_IDS.has(product.id)
                      ) &&
                      !(
                        wearFilter === 'sweat' &&
                        NO_SHARED_REEL_WHEN_SWEAT_FILTER_IDS.has(product.id)
                      ) &&
                      listRows.length > 0 &&
                      listRows.every((r) => !r.videoUrl);
                    const listBody = (
                      <div className="mb-4 space-y-3">
                        {listRows.map((variation, idx) => {
                          const soldOut = isSoldOutProduct(product);
                          const purchaseMeta = !soldOut && variation.amazonLink
                            ? getPurchaseLinkMeta(variation.amazonLink, variation.name)
                            : null;
                          return (
                          <div
                            key={`${product.id}-${variation.name}-${idx}`}
                            className="flex flex-col gap-2 border-b border-gray-200 pb-3 last:border-b-0"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex min-w-0 flex-col">
                                <span className="text-sm font-medium text-gray-800">{variation.name}</span>
                                <div className="mt-1 flex items-center gap-2">
                                  <span className="text-lg font-bold text-gray-800">{variation.price}</span>
                                  <span className="text-xs text-gray-500">税込</span>
                                </div>
                              </div>
                              {soldOut && (
                                <span className="shrink-0 rounded bg-gray-800 px-3 py-2 text-xs font-bold text-white">
                                  Sold Out
                                </span>
                              )}
                              {purchaseMeta && (
                              <a
                                href={variation.amazonLink}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className={`${purchaseMeta.buttonClass} shrink-0`}
                                aria-label={purchaseMeta.ariaLabel}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <span className="label">{purchaseMeta.label}</span>
                              </a>
                              )}
                            </div>
                            {variation.instagramLabelOnly && (
                              <p className="flex items-center gap-2 text-sm text-gray-500">
                                <Image
                                  src="/designshelf/images/Instagram_logo_black.png"
                                  alt="Instagram"
                                  width={20}
                                  height={20}
                                  className="h-5 w-5 shrink-0 opacity-60"
                                  unoptimized
                                />
                                <span>Instagramで見る</span>
                              </p>
                            )}
                            {variation.videoUrl && (
                              <a
                                href={variation.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-blue-600 transition-colors hover:text-blue-800"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Image
                                  src="/designshelf/images/Instagram_logo_black.png"
                                  alt="Instagram"
                                  width={20}
                                  height={20}
                                  className="h-5 w-5 shrink-0"
                                  unoptimized
                                />
                                <span>Instagramで見る</span>
                              </a>
                            )}
                            {variation.instagramPreparing && (
                              <p className="text-sm text-gray-500">Instagram：準備中</p>
                            )}
                          </div>
                          );
                        })}
                        {sharedReelAfterList && (
                          <a
                            href={product.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-blue-600 transition-colors hover:text-blue-800"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Image
                              src="/designshelf/images/Instagram_logo_black.png"
                              alt="Instagram"
                              width={20}
                              height={20}
                              className="h-5 w-5 shrink-0"
                              unoptimized
                            />
                            <span>Instagramで見る</span>
                          </a>
                        )}
                      </div>
                    );
                    if (wearFilter === 'all') {
                      return (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              toggleProductList(index);
                            }}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            className={`text-gray-600 hover:text-gray-900 mb-2 text-left transition-colors relative after:absolute after:right-0 ${expandedProductList === index ? "after:content-['−']" : "after:content-['+']"}`}
                          >
                            商品一覧
                          </button>
                          <div
                            className={`overflow-hidden transition-all duration-300 ${
                              expandedProductList === index ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                            }`}
                            style={{ pointerEvents: expandedProductList === index ? 'auto' : 'none' }}
                          >
                            {listBody}
                          </div>
                        </>
                      );
                    }
                    return listBody;
                  })()}
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleDetails(index);
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className={`text-gray-600 hover:text-gray-900 mb-4 text-left transition-colors relative after:absolute after:right-0 ${expandedDetails === index ? "after:content-['−']" : "after:content-['+']"}`}
                  >
                    商品詳細
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedDetails === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                    style={{ pointerEvents: expandedDetails === index ? 'auto' : 'none' }}
                  >
                    <p className="whitespace-pre-line text-sm text-gray-700 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>
              </div>
            );
            })}
          </div>
          )}
        </section>
      </main>

      {/* 画像ポップアップ */}
      {popupImage && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={closeImagePopup}
        >
          <div className="relative w-full h-full max-w-[95vw] max-h-[95vh] flex flex-col md:flex-row items-center gap-4 md:gap-8" onClick={(e) => e.stopPropagation()}>
            {/* 画像表示エリア */}
            <div className="relative w-full md:max-w-[80vw] h-full md:max-h-[80vh] bg-black rounded-lg flex justify-center items-center flex-1">
              <button
                onClick={closeImagePopup}
                className="absolute top-2 right-2 bg-black/70 text-white text-2xl cursor-pointer w-10 h-10 flex items-center justify-center z-10 hover:bg-black rounded-full transition-colors"
              >
                &times;
              </button>
              <Image
                src={popupImage || ''}
                alt="拡大画像"
                width={800}
                height={800}
                className={`w-full h-full max-w-full max-h-[85vh] md:max-h-[80vh] object-contain cursor-pointer transition-transform ${
                  isZoomed ? 'scale-150' : 'scale-100'
                }`}
                onClick={toggleZoom}
              />
              <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-sm">
                拡大
              </div>
            </div>
            
            {/* コントロールエリア */}
            <div className="flex flex-row md:flex-col gap-2 md:gap-4 md:min-w-[200px] w-full md:w-auto justify-center md:justify-start">
              {currentProduct && (
                <>
                  <button
                    onClick={() => switchImageType('product')}
                    className={`flex flex-col items-center p-3 rounded transition-colors ${
                      currentImageType === 'product' 
                        ? 'bg-white text-black' 
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Image
                      src={currentProduct.image}
                      alt="商品画像"
                      width={64}
                      height={64}
                      className="object-contain mb-2"
                    />
                    <span className="text-sm">商品画像</span>
                  </button>
                  <button
                    onClick={() => switchImageType('design')}
                    className={`flex flex-col items-center p-3 rounded transition-colors ${
                      currentImageType === 'design' 
                        ? 'bg-white text-black' 
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Image
                      src={currentProduct.designImage}
                      alt="デザイン画像"
                      width={64}
                      height={64}
                      className="object-contain mb-2"
                    />
                    <span className="text-sm">デザイン画像</span>
                  </button>
                  {currentProduct.modelImage && (
                    <button
                      onClick={() => switchImageType('model')}
                      className={`flex flex-col items-center p-3 rounded transition-colors ${
                        currentImageType === 'model' 
                          ? 'bg-white text-black' 
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      <Image
                        src={currentProduct.modelImage}
                        alt="着用イメージ"
                        width={64}
                        height={64}
                        className="object-contain mb-2"
                      />
                      <span className="text-sm">着用イメージ</span>
                    </button>
                  )}
                  {currentProduct.videoUrl && (
                    <a
                      href={currentProduct.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded bg-white/20 text-white hover:bg-white/30 transition-colors mt-2"
                    >
                      <Image
                        src="/designshelf/images/Instagram_logo.png"
                        alt="Instagram"
                        width={20}
                        height={20}
                        className="w-5 h-5"
                        unoptimized
                      />
                      <span className="text-sm">Instagramで見る</span>
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* シンプルな画像拡大モーダル（カルーセル商品の一部） */}
      {simpleImagePopup && simplePopupImageSrc && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={closeSimpleImagePopup}
        >
          <div
            className="relative flex max-w-[95vw] max-h-[95vh] items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeSimpleImagePopup}
              className="absolute -top-2 right-0 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/70 text-2xl text-white transition-colors hover:bg-black md:right-2 md:top-2"
              aria-label="閉じる"
            >
              &times;
            </button>
            {simplePopupSlides.length > 1 && (
              <button
                type="button"
                onClick={() => stepSimpleImagePopup(-1)}
                className="absolute left-0 z-20 flex h-12 w-12 -translate-x-2 items-center justify-center rounded-full bg-black/60 text-3xl text-white transition-colors hover:bg-black/80 md:-translate-x-14"
                aria-label="前の画像"
              >
                ‹
              </button>
            )}
            <Image
              src={simplePopupImageSrc}
              alt="拡大画像"
              width={900}
              height={900}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
            {simplePopupSlides.length > 1 && (
              <button
                type="button"
                onClick={() => stepSimpleImagePopup(1)}
                className="absolute right-0 z-20 flex h-12 w-12 translate-x-2 items-center justify-center rounded-full bg-black/60 text-3xl text-white transition-colors hover:bg-black/80 md:translate-x-14"
                aria-label="次の画像"
              >
                ›
              </button>
            )}
            {simplePopupSlides.length > 1 && (
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-white/80">
                {simplePopupSlideIndex + 1} / {simplePopupSlides.length}
              </span>
            )}
          </div>
        </div>
      )}

      {/* フッター */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">
                <UtaraskaCorporateLink className="hover:text-gray-200 transition-colors" />
              </h3>
              <p className="text-gray-300 mb-2">〒150-0043<br />東京都渋谷区道玄坂1丁目10番8号渋谷道玄坂東急ビル2F−C</p>
              <p className="text-gray-300">contact@utaraska.co.jp</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">utaraska odd</h4>
              <ul className="space-y-2">
                <li><Link href="/odd/basketball-t-shirts" className="text-gray-300 hover:text-white transition-colors">バスケTシャツ</Link></li>
                <li><Link href="/odd/tiger-t-shirts" className="text-gray-300 hover:text-white transition-colors">虎のTシャツ</Link></li>
                <li><Link href="/odd/picks" className="text-gray-300 hover:text-white transition-colors">AmazonおすすめTシャツ</Link></li>
                <li><Link href="/odd/tools" className="text-gray-300 hover:text-white transition-colors">3D制作ツール</Link></li>
                <li>
                  <a href="https://note.com/utaraska_odd" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">制作ノート</a>
                </li>
                <li><Link href="/odd/rakugaki" className="text-gray-300 hover:text-white transition-colors">らくがきT</Link></li>
                <li><Link href="/odd/privacy" className="text-gray-300 hover:text-white transition-colors">プライバシーポリシー</Link></li>
                <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">ウタラスカ合同会社について</Link></li>
                <li><Link href="/odd/about" className="text-gray-300 hover:text-white transition-colors">運営情報</Link></li>
                <li>
                  <Link href="/odd/contact" className="text-gray-300 hover:text-white transition-colors">お問い合わせ</Link>
                  <div className="text-xs text-gray-500 mt-1">v0.1.4</div>
                </li>
              </ul>
              <div className="mt-6">
                <a 
                  href="https://www.instagram.com/utaraska_odd/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                >
                  <Image 
                    src="/designshelf/images/Instagram_logo.png" 
                    alt="Instagram" 
                    width={20} 
                    height={20}
                    className="w-5 h-5"
                    unoptimized
                  />
                  <span className="text-sm">@utaraska_odd</span>
                </a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-gray-700">
            <p className="text-gray-400 mb-2">&copy; 2025 <UtaraskaCorporateLink className="hover:text-gray-300 transition-colors">ウタラスカ合同会社</UtaraskaCorporateLink>. All rights reserved.</p>
            <p className="text-xs text-gray-500 max-w-4xl mx-auto">
              一部の着用画像はAIで生成・編集しており、色味や細部が実物と異なる場合があります。ご購入前はAmazonの商品説明等をご確認ください。
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}