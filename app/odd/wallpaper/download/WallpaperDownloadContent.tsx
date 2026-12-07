'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  PUBLISHED_WALLPAPER_COLLECTIONS,
  type WallpaperCollection,
  type WallpaperVariant,
} from '@/lib/designshelf/wallpaperCatalog';
import {
  trackWallpaperDownload,
  trackWallpaperDownloadPageView,
  trackWallpaperProductClick,
} from '@/lib/designshelf/wallpaperAnalytics';

const PREVIEW_WIDTH = 432;
const PREVIEW_HEIGHT = 960;

function downloadFileName(collection: WallpaperCollection, variant: WallpaperVariant) {
  return `utaraska-odd-${collection.slug}-${variant.kind}.png`;
}

function WallpaperDownloadCard({
  collection,
  variant,
}: {
  collection: WallpaperCollection;
  variant: WallpaperVariant;
}) {
  const [openedHint, setOpenedHint] = useState(false);
  const fileName = downloadFileName(collection, variant);

  const trackDownloadClick = (buttonLocation: 'variant_save' | 'variant_open') => {
    trackWallpaperDownload({
      collection_id: collection.id,
      wallpaper_name: collection.name,
      wallpaper_variant: variant.kind,
      button_location: buttonLocation,
      link_url: variant.downloadSrc,
    });
  };

  const openImageForSave = () => {
    trackDownloadClick('variant_open');
    setOpenedHint(true);
    window.open(variant.downloadSrc, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div
        className="relative mx-auto w-full max-w-[220px] overflow-hidden rounded-lg border border-gray-100 bg-gray-50"
        style={{ aspectRatio: `${PREVIEW_WIDTH} / ${PREVIEW_HEIGHT}` }}
      >
        <Image
          src={variant.previewSrc}
          alt={`${collection.name} ${variant.label} 壁紙`}
          width={PREVIEW_WIDTH}
          height={PREVIEW_HEIGHT}
          className="h-full w-full object-contain"
          sizes="220px"
          loading="lazy"
        />
      </div>
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">{collection.collectionNumber}</p>
        <h3 className="text-lg font-bold">{collection.name}</h3>
        <p className="mt-1 text-xs font-semibold tracking-widest text-gray-700">{variant.label}</p>
        <p className="mt-2 text-xs text-gray-500">
          {variant.width} × {variant.height}px（PNG）
        </p>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <a
          href={variant.downloadSrc}
          download={fileName}
          onClick={() => trackDownloadClick('variant_save')}
          className="rounded-lg bg-gray-900 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-gray-800"
        >
          壁紙を保存する
        </a>
        <button
          type="button"
          onClick={openImageForSave}
          className="rounded-lg border border-gray-300 px-4 py-2 text-center text-xs text-gray-700 transition-colors hover:bg-gray-50"
        >
          画像を開いて長押しで保存（LINE・iPhone向け）
        </button>
        {openedHint ? (
          <p className="text-center text-[11px] leading-relaxed text-gray-500">
            表示された画像を長押し（または共有メニュー）から「写真に保存」してください。
          </p>
        ) : null}
      </div>
    </article>
  );
}

function RelatedProductLink({ collection }: { collection: WallpaperCollection }) {
  if (!collection.relatedProductUrl || !collection.relatedProductLabel) return null;

  return (
    <p className="mt-4 text-center">
      <a
        href={collection.relatedProductUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-gray-800 underline underline-offset-4"
        onClick={() =>
          trackWallpaperProductClick({
            collection_id: collection.id,
            wallpaper_name: collection.name,
            button_location: 'related_product',
            link_url: collection.relatedProductUrl,
          })
        }
      >
        {collection.relatedProductLabel}
      </a>
    </p>
  );
}

export function WallpaperDownloadContent() {
  const collections = [...PUBLISHED_WALLPAPER_COLLECTIONS].sort((a, b) => a.sortOrder - b.sortOrder);

  const downloadViewSent = useRef(false);
  useEffect(() => {
    if (downloadViewSent.current) return;
    downloadViewSent.current = true;
    trackWallpaperDownloadPageView();
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <section className="rounded-xl border border-gray-200 bg-white px-5 py-8 text-center shadow-sm sm:px-8">
        <h1 className="text-3xl font-bold tracking-wide sm:text-4xl">WALLPAPER DOWNLOAD</h1>
        <p className="mt-3 text-sm font-semibold text-gray-800">LINE友だち限定プレゼント</p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-600">
          お気に入りの壁紙をダウンロードして、スマホのロック画面やホーム画面に設定してみてください。
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
          新しいデザインも随時追加していきます。
        </p>
      </section>

      <section className="mt-8 space-y-10" aria-labelledby="download-list-heading">
        <h2 id="download-list-heading" className="sr-only">
          ダウンロード一覧
        </h2>
        {collections.map((collection) => (
          <div key={collection.id}>
            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500">{collection.collectionNumber}</p>
              <h2 className="text-xl font-bold">{collection.name}</h2>
              <p className="mt-1 text-sm text-gray-600">{collection.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {collection.variants.map((variant) => (
                <WallpaperDownloadCard key={variant.kind} collection={collection} variant={variant} />
              ))}
            </div>
            <RelatedProductLink collection={collection} />
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-xl border border-gray-200 bg-white px-5 py-6 text-sm leading-relaxed text-gray-700 shadow-sm">
        <h2 className="mb-3 text-base font-bold text-gray-900">保存のしかた</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            「壁紙を保存する」で保存できる場合は、そのまま端末に保存してください。
          </li>
          <li>
            iPhoneやLINE内ブラウザでは保存できないことがあります。そのときは「画像を開いて長押しで保存」を使い、表示された画像を長押しして写真に保存してください。
          </li>
        </ul>
      </section>

      <section className="mt-8 rounded-xl border border-gray-200 bg-white px-5 py-6 text-sm leading-relaxed text-gray-700 shadow-sm">
        <h2 className="mb-3 text-base font-bold text-gray-900">利用上の注意</h2>
        <p>本壁紙は個人利用を目的として無料配布しています。</p>
        <p className="mt-2">スマートフォンのロック画面・ホーム画面などでご利用いただけます。</p>
        <p className="mt-2">画像の無断転載、再配布、販売、商用利用はご遠慮ください。</p>
        <p className="mt-4 text-xs text-gray-500">© utaraska odd</p>
        <p className="mt-6">
          <Link href="/odd/wallpaper" className="font-medium text-gray-900 underline underline-offset-4">
            壁紙紹介ページへ戻る
          </Link>
        </p>
      </section>
    </main>
  );
}