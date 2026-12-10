/**
 * ゆるスタイル・ジャパン Amazon 掲載のうち odd JP に未登録だったデザイン（ブランド検索差分より）。
 */
import { jpAmazonDp } from '@/lib/designshelf/amazonLinks';

export type JpGapVariation = { name: string; price: string; amazonLink: string; videoUrl?: string };

export type JpGapProduct = {
  id: number;
  title: string;
  image: string;
  designImage: string;
  /** カルーセル用の追加モデル（例: 女性モデル） */
  modelImage?: string;
  price: string;
  amazonLink: string;
  features: [string, string];
  description: string;
  variations: JpGapVariation[];
  featurePageHref?: string;
  carouselImages: string[];
  videoUrl?: string;
};

const v = (name: string, price: string, asin: string): JpGapVariation => ({
  name,
  price,
  amazonLink: jpAmazonDp(asin),
});

/** odd 一覧で NEW 表示・先頭ピンする商品（Amazon 差分で追加した id、配列順＝表示優先順） */
export const YURU_STYLE_JP_NEW_PRODUCT_IDS: readonly number[] = [
  339, 340, 341, 342, 343, 344, 345,
] as const;

export function pinYuruStyleJapanNewProductsFirst<T extends { id: number }>(items: T[]): T[] {
  const order = YURU_STYLE_JP_NEW_PRODUCT_IDS;
  return [...items].sort((a, b) => {
    const aIdx = order.indexOf(a.id);
    const bIdx = order.indexOf(b.id);
    if (aIdx === -1 && bIdx === -1) return 0;
    if (aIdx === -1) return 1;
    if (bIdx === -1) return -1;
    return aIdx - bIdx;
  });
}

export const YURU_STYLE_JP_GAP_PRODUCTS: JpGapProduct[] = [
  {
    id: 339,
    title: '龍虎（スカジャン風）',
    image: '/designshelf/images/55_ryu_tora_sukajan/model_tshirt_men.jpg',
    designImage: '/designshelf/images/55_ryu_tora_sukajan/design.jpg',
    modelImage: '/designshelf/images/55_ryu_tora_sukajan/model_tshirt_women.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HTCGLGBF'),
    videoUrl:
      'https://www.instagram.com/p/DgxW8ORkyzE/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    features: [
      '龍と虎をスカジャン風に描いたポップな和柄イラスト。',
      'Tシャツからパーカーまで展開（Amazon掲載）。',
    ],
    description:
      '「龍虎 龍と虎 スカジャン風 和柄」のシリーズ。ゆるスタイル・ジャパン Amazon で複数の型を選べます。',
    variations: [
      {
        ...v('Tシャツ', '¥2,300', 'B0HTCGLGBF'),
        videoUrl:
          'https://www.instagram.com/p/DgxW8ORkyzE/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
      },
      v('長袖Tシャツ', '¥2,750', 'B0HTCKM2BK'),
      v('トレーナー', '¥3,960', 'B0HTCJGH9R'),
      v('パーカー', '¥4,400', 'B0HTC7B2MQ'),
      v('ジップパーカー', '¥4,600', 'B0HTCFKCZH'),
    ],
    carouselImages: [
      '/designshelf/images/55_ryu_tora_sukajan/model_tshirt_men.jpg',
      '/designshelf/images/55_ryu_tora_sukajan/model_tshirt_women.jpg',
      '/designshelf/images/55_ryu_tora_sukajan/design.jpg',
    ],
  },
  {
    id: 340,
    title: '龍神（スカジャン風）',
    image: '/designshelf/images/56_ryujin_sukajan/design.jpg',
    designImage: '/designshelf/images/56_ryujin_sukajan/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVFJ3X2P'),
    features: ['龍と宝珠をスカジャン風に描いた和柄ポップデザイン。', '胸元ワンポイント向けの構図です。'],
    description: '龍神モチーフのスカジャン風イラスト。和柄・ドラゴンが好きな方におすすめです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVFJ3X2P')],
    carouselImages: ['/designshelf/images/56_ryujin_sukajan/design.jpg'],
  },
  {
    id: 341,
    title: '沖縄シーサー（阿吽）',
    image: '/designshelf/images/52_shisa/design.jpg',
    designImage: '/designshelf/images/52_shisa/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVDF3CVX'),
    features: ['向かい合うシーサーの阿吽構図。', '沖縄・和風ポップな守り神モチーフ。'],
    description: '沖縄のシーサーを可愛く描いたイラスト。阿吽の一対が胸元で映えるデザインです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVDF3CVX')],
    carouselImages: ['/designshelf/images/52_shisa/design.jpg'],
  },
  {
    id: 342,
    title: '獅子舞',
    image: '/designshelf/images/53_shishimai/design.jpg',
    designImage: '/designshelf/images/53_shishimai/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVFVL362'),
    features: ['正月・縁起物の獅子舞をポップに描いたイラスト。', '和のイベント・文化モチーフ。'],
    description: '獅子舞をモチーフにしたお正月向けのユーモラスなグラフィックです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVFVL362')],
    carouselImages: ['/designshelf/images/53_shishimai/design.jpg'],
  },
  {
    id: 343,
    title: 'シュガースカル（花柄）',
    image: '/designshelf/images/54_sugar_skull/model_tshirt.jpg',
    designImage: '/designshelf/images/54_sugar_skull/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVDJ533K'),
    features: [
      'カラフルなシュガースカルと花柄のポップデザイン。',
      'カラベラとは別柄の、死者の日モチーフ。',
    ],
    description: 'メキシカンスカルと花を組み合わせたカラフルなドクロイラストです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVDJ533K')],
    carouselImages: [
      '/designshelf/images/54_sugar_skull/model_tshirt.jpg',
      '/designshelf/images/54_sugar_skull/design.jpg',
    ],
  },
  {
    id: 344,
    title: '向かい合うライオン',
    image: '/designshelf/images/57_lion_pair/design.jpg',
    designImage: '/designshelf/images/57_lion_pair/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVDF5TWR'),
    features: ['百獣の王ライオンが向かい合うユーモラスな構図。', '動物イラストのワンポイント向け。'],
    description: '二匹のライオンが向き合う、おもしろかわいい動物グラフィックです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVDF5TWR')],
    carouselImages: ['/designshelf/images/57_lion_pair/design.jpg'],
  },
  {
    id: 345,
    title: '骨をくわえた犬',
    image: '/designshelf/images/58_dog_bone/design.jpg',
    designImage: '/designshelf/images/58_dog_bone/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVDFH89F'),
    features: ['骨をくわえた二匹の犬を並べたユーモラスなイラスト。', 'ペット・動物好き向け。'],
    description: '犬と骨をテーマにした、ゆるい動物イラストのTシャツです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVDFH89F')],
    carouselImages: ['/designshelf/images/58_dog_bone/design.jpg'],
  },
];