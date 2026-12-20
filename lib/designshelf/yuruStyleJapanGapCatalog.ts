/**
 * ゆるスタイル・ジャパン Amazon 掲載のうち odd JP に未登録だったデザイン（ブランド検索差分より）。
 */
import { jpAmazonDp } from '@/lib/designshelf/amazonLinks';

export type JpGapVariation = { name: string; price: string; amazonLink: string; videoUrl?: string };

type JpGapClothingSlot = 'tshirt' | 'longsleeve' | 'sweat' | 'hoodie' | 'ziphoodie';

/** odd 一覧の型別画像（OddCatalog JpAssetsConfig と同じ考え方） */
export type JpGapJpAssets = {
  root: string;
  design: string;
  slots: Partial<Record<JpGapClothingSlot, string>>;
  carouselPrefix?: string[];
  carouselPrefixByWear?: Partial<Record<JpGapClothingSlot, string[]>>;
};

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
  /** 指定時は gap 商品の jpAssets 自動生成を上書き */
  jpAssets?: JpGapJpAssets;
};

const v = (name: string, price: string, asin: string): JpGapVariation => ({
  name,
  price,
  amazonLink: jpAmazonDp(asin),
});

/** odd 一覧で NEW 表示・先頭ピンする商品（Amazon 差分で追加した id、配列順＝表示優先順） */
export const YURU_STYLE_JP_NEW_PRODUCT_IDS: readonly number[] = [
  355, 349, 350, 351, 352, 353, 354, 346, 347, 348, 339, 340, 341, 342, 343, 344, 345,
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
    id: 355,
    title: '猛虎（手描き）',
    image: '/designshelf/images/68_tiger_fullbody/design.jpg',
    designImage: '/designshelf/images/68_tiger_fullbody/design.jpg',
    modelImage: '/designshelf/images/68_tiger_fullbody/model_swet_men.jpg',
    price: '¥2,300',
    amazonLink:
      'https://www.amazon.co.jp/dp/B0HWQ78TDN?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5fadb8ffcf489e38418c76507f57e94e&ref_=as_li_ss_tl',
    featurePageHref: '/odd/tiger-t-shirts',
    jpAssets: {
      root: '/designshelf/images/68_tiger_fullbody',
      design: 'design.jpg',
      slots: {
        tshirt: 'design.jpg',
        longsleeve: 'design.jpg',
        sweat: 'model_swet_men.jpg',
        hoodie: 'model_hoodie_men.jpg',
        ziphoodie: 'design.jpg',
      },
      carouselPrefixByWear: {
        sweat: ['model_swet_men.jpg', 'model_swet_women.jpg'],
        hoodie: ['model_hoodie_men.jpg', 'model_hoodie_women.jpg'],
      },
    },
    features: [
      '全身の猛虎を、手描きの線とスカジャン風のタッチで描いたレトロな和柄イラスト。',
      'Tシャツからジップパーカーまで、Amazonで型を選べます。',
    ],
    description:
      '這うような姿勢の猛虎を、太い輪郭とレトロな色面で描いたオリジナルデザインです。顔だけの虎とは別に、全身の動きが見える構図にしています。和柄やスカジャン風の動物イラストが好きな方の普段着向けです。',
    variations: [
      {
        name: 'Tシャツ',
        price: '¥2,300',
        amazonLink:
          'https://www.amazon.co.jp/dp/B0HWQ78TDN?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5fadb8ffcf489e38418c76507f57e94e&ref_=as_li_ss_tl',
      },
      {
        name: '長袖Tシャツ',
        price: '¥2,750',
        amazonLink:
          'https://www.amazon.co.jp/dp/B0HWQBGP3P?customId=B078RWLY49&customizationToken=MC_Assembly_1%23B078RWLY49&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=ef338dc6a3de483bbf143acf90e1934c&ref_=as_li_ss_tl',
      },
      {
        name: 'トレーナー',
        price: '¥3,960',
        amazonLink:
          'https://www.amazon.co.jp/dp/B0HWQ6KDHS?customId=B078RZCQZR&customizationToken=MC_Assembly_1%23B078RZCQZR&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5a09d2fcdaa9a932a20ec3736ca27d1c&ref_=as_li_ss_tl',
      },
      {
        name: 'パーカー',
        price: '¥4,400',
        amazonLink:
          'https://www.amazon.co.jp/dp/B0HWQ4X3PZ?customId=B078RXQC7K&customizationToken=MC_Assembly_1%23B078RXQC7K&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=eaef1df2033b46f92c6cc3522e31c9bf&ref_=as_li_ss_tl',
      },
      {
        name: 'ジップパーカー',
        price: '¥4,600',
        amazonLink:
          'https://www.amazon.co.jp/dp/B0HWQ2YKQ1?customId=B07P7YGFHL&customizationToken=MC_Assembly_1%23B07P7YGFHL&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bc2d1ea616eec74dd6d9fe5699631cb9&ref_=as_li_ss_tl',
      },
    ],
    carouselImages: [
      '/designshelf/images/68_tiger_fullbody/design.jpg',
      '/designshelf/images/68_tiger_fullbody/model_swet_men.jpg',
      '/designshelf/images/68_tiger_fullbody/model_swet_women.jpg',
      '/designshelf/images/68_tiger_fullbody/model_hoodie_men.jpg',
      '/designshelf/images/68_tiger_fullbody/model_hoodie_women.jpg',
    ],
  },
  {
    id: 339,
    title: '龍虎（スカジャン風）',
    image: '/designshelf/images/55_ryu_tora_sukajan/design.png',
    designImage: '/designshelf/images/55_ryu_tora_sukajan/design.png',
    modelImage: '/designshelf/images/55_ryu_tora_sukajan/model_tshirt_women.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HTCGLGBF'),
    videoUrl:
      'https://www.instagram.com/p/DgxW8ORkyzE/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    jpAssets: {
      root: '/designshelf/images/55_ryu_tora_sukajan',
      design: 'design.png',
      slots: {
        tshirt: 'design.png',
        longsleeve: 'design.png',
        sweat: 'design.png',
        hoodie: 'design.png',
        ziphoodie: 'design.png',
      },
    },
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
    carouselImages: ['/designshelf/images/55_ryu_tora_sukajan/design.png'],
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
  {
    id: 346,
    title: '招き猫',
    image: '/designshelf/images/59_maneki_neko/design.png',
    designImage: '/designshelf/images/59_maneki_neko/design.png',
    modelImage: '/designshelf/images/59_maneki_neko/model_hoodie_women.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVFZ6JFJ'),
    jpAssets: {
      root: '/designshelf/images/59_maneki_neko',
      design: 'design.png',
      slots: {
        tshirt: 'design.png',
        longsleeve: 'design.png',
        sweat: 'design.png',
        hoodie: 'model_hoodie_men.jpg',
        ziphoodie: 'design.png',
      },
      carouselPrefixByWear: {
        hoodie: ['model_hoodie_men.jpg', 'model_hoodie_women.jpg'],
      },
    },
    features: [
      '「招」の文字と招き猫を組み合わせた開運・商売繁盛の縁起物イラスト。',
      '和風ポップな漢字と猫のワンポイント向けデザイン。',
    ],
    description:
      '招き猫と「招」の漢字をモチーフにした、ゆるスタイル・ジャパン Amazon 掲載の和柄グラフィックです。Tシャツからパーカーまで複数の型を選べます。',
    variations: [
      v('Tシャツ', '¥2,300', 'B0HVFZ6JFJ'),
      v('長袖Tシャツ', '¥2,750', 'B0HVKC5JHS'),
      v('トレーナー', '¥3,960', 'B0HVKCH8BX'),
      v('パーカー', '¥4,400', 'B0HVKG6VCC'),
      v('ジップパーカー', '¥4,600', 'B0HVKD5SFK'),
    ],
    carouselImages: ['/designshelf/images/59_maneki_neko/design.png'],
  },
  {
    id: 347,
    title: 'たぬき（信楽焼風）',
    image: '/designshelf/images/60_tanuki/model_tshirt_men.jpg',
    designImage: '/designshelf/images/60_tanuki/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVFLN5MT'),
    features: [
      '信楽焼のたぬきを思わせる、商売繁盛の縁起物イラスト。',
      '和風・かわいい動物の胸元ワンポイント向け。',
    ],
    description:
      'たぬきと狸の縁起をテーマにしたゆるい和風イラスト。店舗や日常使いに取り入れやすいポップなタッチです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVFLN5MT')],
    carouselImages: [
      '/designshelf/images/60_tanuki/model_tshirt_men.jpg',
      '/designshelf/images/60_tanuki/design.jpg',
    ],
  },
  {
    id: 348,
    title: '赤鬼・青鬼',
    image: '/designshelf/images/61_akaoni/design.png',
    designImage: '/designshelf/images/61_akaoni/design.png',
    modelImage: '/designshelf/images/61_akaoni/model_swet_men.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVFSJS3S'),
    jpAssets: {
      root: '/designshelf/images/61_akaoni',
      design: 'design.png',
      slots: {
        tshirt: 'design.png',
        longsleeve: 'design.png',
        sweat: 'model_swet_men.jpg',
        hoodie: 'design.png',
        ziphoodie: 'design.png',
      },
    },
    features: [
      '節分に馴染む赤鬼と青鬼、鬼文字を組み合わせたスカジャン風イラスト。',
      '妖怪・和柄ポップを楽しめる胸元デザイン。',
    ],
    description:
      '赤鬼と青鬼を並べたユーモラスな和柄グラフィック。節分やイベント、ストリート寄りのコーデにも使いやすい一枚です。',
    variations: [
      v('Tシャツ', '¥2,300', 'B0HVFSJS3S'),
      v('トレーナー', '¥3,960', 'B0HVQBXTBS'),
    ],
    carouselImages: ['/designshelf/images/61_akaoni/design.png'],
  },
  {
    id: 349,
    title: 'りんごモンスター',
    image: '/designshelf/images/62_ringo_monster/design.jpg',
    designImage: '/designshelf/images/62_ringo_monster/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HW21NYX6'),
    features: [
      '笑顔のりんごとひらがなを組み合わせたフルーツモンスター風イラスト。',
      'かわいくて少し変わったキャラクター・文字デザイン。',
    ],
    description:
      '赤いりんごをモチーフにしたユーモラスなオリジナルキャラクター。フルーツのかわいらしさとコミカルな表情を合わせた、ゆるスタイル・ジャパン Amazon 掲載のグラフィックです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HW21NYX6')],
    carouselImages: ['/designshelf/images/62_ringo_monster/design.jpg'],
  },
  {
    id: 350,
    title: '黒猫（叫ぶ猫）',
    image: '/designshelf/images/63_kuro_neko/design.jpg',
    designImage: '/designshelf/images/63_kuro_neko/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVZB6VHZ'),
    features: [
      '向かい合う二匹の黒猫が叫ぶ、おもしろかわいい動物イラスト。',
      '猫好き・アニマルモチーフ向けの胸元ワンポイント。',
    ],
    description:
      '黒猫が向かい合って吠える（叫ぶ）構図のポップな動物グラフィックです。日常着にも取り入れやすいゆるいタッチに仕上げています。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVZB6VHZ')],
    carouselImages: ['/designshelf/images/63_kuro_neko/design.jpg'],
  },
  {
    id: 351,
    title: '狐面',
    image: '/designshelf/images/64_kitsune_men/design.jpg',
    designImage: '/designshelf/images/64_kitsune_men/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVZ7RYB4'),
    features: [
      '桜と稲荷を思わせる狐のお面を、和彫風スカジャン調に描いたイラスト。',
      '和柄・お面・妖怪ポップを楽しめる胸元デザイン。',
    ],
    description:
      '狐面と桜をモチーフにした和柄スカジャン風グラフィック。稲荷・お面好き向けのゆるスタイル・ジャパン Amazon 掲載デザインです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVZ7RYB4')],
    carouselImages: ['/designshelf/images/64_kitsune_men/design.jpg'],
  },
  {
    id: 352,
    title: '天狗',
    image: '/designshelf/images/65_tengu/design.jpg',
    designImage: '/designshelf/images/65_tengu/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVZ7F4W2'),
    features: [
      '天狗のお面をスカジャン風に描いた、ひらがな入りの妖怪イラスト。',
      '和柄・妖怪ポップを楽しめる胸元デザイン。',
    ],
    description:
      'てんぐのお面をモチーフにしたユーモラスな和柄グラフィック。節分やイベント、ストリート寄りのコーデにも使いやすい一枚です。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVZ7F4W2')],
    carouselImages: ['/designshelf/images/65_tengu/design.jpg'],
  },
  {
    id: 353,
    title: '昇り鯉',
    image: '/designshelf/images/66_nobori_koi/design.jpg',
    designImage: '/designshelf/images/66_nobori_koi/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVZ1ZL2T'),
    features: [
      '波と錦鯉の昇り鯉を、和彫風スカジャン調に描いた縁起物イラスト。',
      '和柄・縁起物モチーフの胸元ワンポイント向け。',
    ],
    description:
      '昇り鯉と波を組み合わせた和柄スカジャン風グラフィック。縁起物・和彫・スカジャンテイストが好きな方におすすめです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVZ1ZL2T')],
    carouselImages: ['/designshelf/images/66_nobori_koi/design.jpg'],
  },
  {
    id: 354,
    title: '獅子舞（和彫風）',
    image: '/designshelf/images/67_shishimai_irezumi/design.jpg',
    designImage: '/designshelf/images/67_shishimai_irezumi/design.jpg',
    price: '¥2,300',
    amazonLink: jpAmazonDp('B0HVZ58L9F'),
    features: [
      '獅子頭を和彫風・お祭り調に描いた縁起物イラスト（既存の獅子舞とは別柄）。',
      '正月・和柄ポップを楽しめる胸元デザイン。',
    ],
    description:
      '獅子舞の獅子頭を和彫風に再解釈したグラフィックです。既存の「獅子舞」シリーズとは別ラインの Amazon 掲載デザインです。',
    variations: [v('Tシャツ', '¥2,300', 'B0HVZ58L9F')],
    carouselImages: ['/designshelf/images/67_shishimai_irezumi/design.jpg'],
  },
];