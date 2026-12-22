import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Amazonおすすめ | utaraska odd',
  description:
    'utaraska oddがAmazonで見つけたTシャツ、パーカー、ダウンパーカー、スウェットを紹介するページです。オリジナル商品ではありません。Amazonアソシエイトリンクが含まれます。',
};

export default function JpPicksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
