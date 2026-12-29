import catalog from '@/lib/designshelf/oddToolsCatalog.json';

export const NOTE_JOURNAL_URL = 'https://note.com/utaraska_odd';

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

export type OddToolsProduct = {
  id: string;
  category: OddToolsCategoryId;
  name: string;
  maker: string;
  description: string;
  usage: string;
  comment: string;
  image: string;
  purchaseUrl: string;
  usedInHouse: boolean;
};

type CatalogFile = {
  categories: OddToolsCategory[];
  products: OddToolsProduct[];
};

const data = catalog as CatalogFile;

export const ODD_TOOLS_CATEGORIES = data.categories;

export function getPublishedOddToolsProducts(): OddToolsProduct[] {
  return data.products.filter((product) => {
    const url = product.purchaseUrl.trim();
    return url.startsWith('https://') && product.image.trim().length > 0 && product.name.trim().length > 0;
  });
}

export function getPublishedOddToolsByCategory(): { category: OddToolsCategory; products: OddToolsProduct[] }[] {
  const published = getPublishedOddToolsProducts();
  return ODD_TOOLS_CATEGORIES.map((category) => ({
    category,
    products: published.filter((product) => product.category === category.id),
  }));
}
