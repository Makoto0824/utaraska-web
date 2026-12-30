import catalog from '@/lib/designshelf/oddToolsCatalog.json';

export type OddToolsCategoryId =
  | 'printer'
  | 'filament'
  | 'printer-supplies'
  | 'sandpaper'
  | 'paint'
  | 'coating'
  | 'ai-3d'
  | 'other-tools';

export type OddToolsCategory = {
  id: OddToolsCategoryId;
  label: string;
};

/** amazon: Amazonの商品リンク / invite: 紹介用の招待リンク / official: 広告ではない公式サイト */
export type OddToolsLinkType = 'amazon' | 'invite' | 'official';

export type OddToolsProduct = {
  id: string;
  category: OddToolsCategoryId;
  name: string;
  maker: string;
  description: string;
  usage: string;
  comment: string;
  /** 自社撮影または使用許諾済みの画像（/designshelf/... の形式）。空欄なら画像なしで表示 */
  image: string;
  /** 空欄の商品は非公開 */
  purchaseUrl: string;
  linkType: OddToolsLinkType;
  usedInHouse: boolean;
};

type CatalogFile = {
  categories: OddToolsCategory[];
  products: OddToolsProduct[];
};

const data = catalog as CatalogFile;

export const ODD_TOOLS_CATEGORIES = data.categories;

export function getPublishedOddToolsProducts(): OddToolsProduct[] {
  return data.products
    .map((product) => ({
      ...product,
      name: (product.name ?? '').trim(),
      image: (product.image ?? '').trim(),
      purchaseUrl: (product.purchaseUrl ?? '').trim(),
    }))
    .filter((product) => product.purchaseUrl.startsWith('https://') && product.name.length > 0);
}

export function getPublishedOddToolsByCategory(): { category: OddToolsCategory; products: OddToolsProduct[] }[] {
  const published = getPublishedOddToolsProducts();
  return ODD_TOOLS_CATEGORIES.map((category) => ({
    category,
    products: published.filter((product) => product.category === category.id),
  }));
}
