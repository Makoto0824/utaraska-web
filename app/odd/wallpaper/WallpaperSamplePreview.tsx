'use client';

import Image from 'next/image';

const PREVIEW_WIDTH = 432;
const PREVIEW_HEIGHT = 960;

/** 紹介ページ用。プレビューは保存用ではないことを UI でも明示する */
export function WallpaperSamplePreview({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${PREVIEW_WIDTH} / ${PREVIEW_HEIGHT}` }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Image
        src={src}
        alt={alt}
        width={PREVIEW_WIDTH}
        height={PREVIEW_HEIGHT}
        className="pointer-events-none h-full w-full select-none object-contain"
        sizes="(max-width: 640px) 45vw, 200px"
        loading="lazy"
        draggable={false}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="rounded bg-black/50 px-2 py-1 text-[10px] font-bold tracking-[0.25em] text-white sm:text-xs">
          SAMPLE
        </span>
      </div>
    </div>
  );
}