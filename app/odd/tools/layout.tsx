import type { Metadata } from 'next';

const title = 'フィギュア制作の道具と機材 | utaraska odd';
const description =
  'utaraska oddのフィギュア制作で使用している機材や道具、制作に役立つサービスを紹介します。3Dプリンター、フィラメント、塗装用品など。';
const url = 'https://www.utaraska.co.jp/odd/tools';
const image = '/designshelf/images/banner7_toys.jpg';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.utaraska.co.jp'),
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    locale: 'ja_JP',
    images: [{ url: image, alt: 'utaraska odd のフィギュア' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [image],
  },
};

export default function OddToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
