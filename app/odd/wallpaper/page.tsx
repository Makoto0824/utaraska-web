import type { Metadata } from 'next';
import { OddWallpaperChrome } from './OddWallpaperChrome';
import { WallpaperCollectionContent } from './WallpaperCollectionContent';

const title = '無料スマホ壁紙・待ち受け画像 | utaraska odd';
const description =
  'utaraska oddのオリジナルイラストを使用したスマホ壁紙を無料配布。虎や龍など、個性的な待ち受け画像をLINE友だち限定でプレゼント。';
const path = '/odd/wallpaper';
const ogImage = '/designshelf/images/odd/wallpaper/preview/tiger-simple.jpg';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.utaraska.co.jp'),
  title,
  description,
  alternates: {
    canonical: `https://www.utaraska.co.jp${path}`,
  },
  openGraph: {
    title,
    description,
    url: `https://www.utaraska.co.jp${path}`,
    type: 'website',
    locale: 'ja_JP',
    images: [
      {
        url: ogImage,
        width: 432,
        height: 960,
        alt: 'utaraska odd TIGER スマホ壁紙プレビュー',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
};

export default function WallpaperCollectionPage() {
  return (
    <OddWallpaperChrome activeNav="wallpaper">
      <WallpaperCollectionContent />
    </OddWallpaperChrome>
  );
}