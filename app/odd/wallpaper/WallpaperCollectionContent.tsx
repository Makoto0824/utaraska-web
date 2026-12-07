'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import {
  PUBLISHED_WALLPAPER_COLLECTIONS,
  type WallpaperCollection,
} from '@/lib/designshelf/wallpaperCatalog';
import { trackWallpaperCollectionView } from '@/lib/designshelf/wallpaperAnalytics';
import { WallpaperLineButton } from './WallpaperLineButton';
import { WallpaperSamplePreview } from './WallpaperSamplePreview';

function WallpaperCollectionCard({ collection }: { collection: WallpaperCollection }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gray-500">{collection.collectionNumber}</p>
          <h2 className="text-2xl font-bold tracking-wide">{collection.name}</h2>
          <p className="mt-1 text-sm text-gray-600">{collection.description}</p>
        </div>
        {collection.isNew ? (
          <span className="rounded bg-gray-900 px-2 py-1 text-xs font-bold text-white">NEW</span>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {collection.variants.map((variant) => (
          <figure key={variant.kind} className="min-w-0">
            <p className="mb-2 text-center text-xs font-semibold tracking-widest text-gray-700">
              {variant.label}
            </p>
            <WallpaperSamplePreview
              src={variant.previewSrc}
              alt={`${collection.name} ${variant.label} 壁紙プレビュー（サンプル）`}
              className="mx-auto w-full max-w-[180px] rounded-lg border border-gray-100 bg-gray-50 sm:max-w-[200px]"
            />
            <figcaption className="mt-2 text-center text-[11px] leading-snug text-gray-500">
              {variant.label === 'SIMPLE' ? 'ワンポイント' : '総柄'}
              <span className="mt-0.5 block text-[10px] text-gray-400">プレビュー用サンプル</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 flex justify-center">
        <WallpaperLineButton
          buttonLocation="collection"
          collectionId={collection.id}
          wallpaperName={collection.name}
          className="w-full max-w-sm"
        />
      </div>
    </article>
  );
}

export function WallpaperCollectionContent() {
  const collections = [...PUBLISHED_WALLPAPER_COLLECTIONS].sort((a, b) => a.sortOrder - b.sortOrder);

  const collectionViewSent = useRef(false);
  useEffect(() => {
    if (collectionViewSent.current) return;
    collectionViewSent.current = true;
    trackWallpaperCollectionView();
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <nav aria-label="パンくず" className="text-sm text-gray-600">
        <Link href="/odd" className="underline underline-offset-4">
          utaraska odd
        </Link>
        <span aria-hidden> / </span>
        <span>WALLPAPER COLLECTION</span>
      </nav>

      <section className="mt-6 rounded-xl border border-gray-200 bg-white px-5 py-8 text-center shadow-sm sm:px-10">
        <h1 className="text-3xl font-bold tracking-wide sm:text-4xl">WALLPAPER COLLECTION</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-800">お気に入りのイラストを、毎日のスマホに。</p>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
          utaraska oddのオリジナルイラストを使用したスマホ壁紙を、LINE友だち限定で無料プレゼント。
        </p>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-gray-500">
          このページの画像は低解像度のプレビュー（SAMPLE）です。待ち受けに使う高解像度版は、LINE友だち登録後のダウンロードページでお渡しします。
        </p>
        <div className="mt-8 flex justify-center">
          <WallpaperLineButton buttonLocation="hero" className="w-full max-w-md" />
        </div>
      </section>

      <section className="mt-10 space-y-8" aria-labelledby="wallpaper-list-heading">
        <h2 id="wallpaper-list-heading" className="sr-only">
          壁紙コレクション一覧
        </h2>
        {collections.map((collection) => (
          <WallpaperCollectionCard key={collection.id} collection={collection} />
        ))}
      </section>

      <section className="mt-12 rounded-xl border border-gray-200 bg-white px-5 py-8 text-center shadow-sm">
        <p className="text-sm text-gray-600">
          LINE公式アカウントを友だち追加すると、壁紙のダウンロードページURLをお届けします。
        </p>
        <div className="mt-6 flex justify-center">
          <WallpaperLineButton buttonLocation="footer" className="w-full max-w-md" />
        </div>
      </section>
    </main>
  );
}