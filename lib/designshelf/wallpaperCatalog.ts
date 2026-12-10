/** /odd/wallpaper 系で使う壁紙コレクション（プレビュー・DL画像は public 配下） */
/** プレビュー JPG は SAMPLE 透かし入り。再生成: python3 scripts/watermark_wallpaper_previews.py（原本からやり直す場合は先に差し替え） */

import { HOERU_TORA_SERIES_SEARCH } from '@/lib/designshelf/hoeruToraAmazon';

export const WALLPAPER_LINE_FRIEND_URL = 'https://lin.ee/naI8ug8';

export type WallpaperVariantKind = 'simple' | 'pattern';

export type WallpaperVariant = {
  kind: WallpaperVariantKind;
  label: 'SIMPLE' | 'PATTERN';
  previewSrc: string;
  downloadSrc: string;
  width: number;
  height: number;
};

export type WallpaperCollection = {
  id: string;
  collectionNumber: string;
  name: string;
  slug: string;
  description: string;
  isNew: boolean;
  isPublished: boolean;
  sortOrder: number;
  variants: [WallpaperVariant, WallpaperVariant];
  /** 空なら「このデザインのグッズを見る」を非表示 */
  relatedProductUrl?: string;
  relatedProductLabel?: string;
};

const WALLPAPER_ROOT = '/designshelf/images/odd/wallpaper';

export const WALLPAPER_COLLECTIONS: WallpaperCollection[] = [
  {
    id: 'tiger',
    collectionNumber: 'No.001',
    name: 'TIGER',
    slug: 'tiger',
    description: 'ほえる虎のイラストを、ワンポイントと総柄の2パターンで。',
    isNew: false,
    isPublished: true,
    sortOrder: 1,
    variants: [
      {
        kind: 'simple',
        label: 'SIMPLE',
        previewSrc: `${WALLPAPER_ROOT}/preview/tiger-simple.jpg`,
        downloadSrc: `${WALLPAPER_ROOT}/download/tiger-simple.png`,
        width: 1440,
        height: 3200,
      },
      {
        kind: 'pattern',
        label: 'PATTERN',
        previewSrc: `${WALLPAPER_ROOT}/preview/tiger-pattern.jpg`,
        downloadSrc: `${WALLPAPER_ROOT}/download/tiger-pattern.png`,
        width: 1440,
        height: 3200,
      },
    ],
    relatedProductUrl: HOERU_TORA_SERIES_SEARCH,
    relatedProductLabel: 'ほえる虎のグッズを見る',
  },
  {
    id: 'dragon',
    collectionNumber: 'No.002',
    name: 'DRAGON',
    slug: 'dragon',
    description: '向かい合う龍のイラストを、ワンポイントと総柄の2パターンで。',
    isNew: false,
    isPublished: true,
    sortOrder: 2,
    variants: [
      {
        kind: 'simple',
        label: 'SIMPLE',
        previewSrc: `${WALLPAPER_ROOT}/preview/dragon-simple.jpg`,
        downloadSrc: `${WALLPAPER_ROOT}/download/dragon-simple.png`,
        width: 1440,
        height: 3200,
      },
      {
        kind: 'pattern',
        label: 'PATTERN',
        previewSrc: `${WALLPAPER_ROOT}/preview/dragon-pattern.jpg`,
        downloadSrc: `${WALLPAPER_ROOT}/download/dragon-pattern.png`,
        width: 1440,
        height: 3200,
      },
    ],
    relatedProductUrl: 'https://www.utaraska.co.jp/odd',
    relatedProductLabel: '向かい合う龍のグッズを見る',
  },
];

export const PUBLISHED_WALLPAPER_COLLECTIONS = WALLPAPER_COLLECTIONS.filter((c) => c.isPublished);