'use client';

import { WALLPAPER_LINE_FRIEND_URL } from '@/lib/designshelf/wallpaperCatalog';
import {
  trackWallpaperLineClick,
  type WallpaperButtonLocation,
} from '@/lib/designshelf/wallpaperAnalytics';

export function WallpaperLineButton({
  buttonLocation,
  collectionId,
  wallpaperName,
  className = '',
}: {
  buttonLocation: WallpaperButtonLocation;
  collectionId?: string;
  wallpaperName?: string;
  className?: string;
}) {
  return (
    <a
      href={WALLPAPER_LINE_FRIEND_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-lg bg-[#06C755] px-6 py-3 text-center text-sm font-bold text-white transition-opacity hover:opacity-90 sm:text-base ${className}`}
      onClick={() =>
        trackWallpaperLineClick({
          button_location: buttonLocation,
          collection_id: collectionId,
          wallpaper_name: wallpaperName,
          link_url: WALLPAPER_LINE_FRIEND_URL,
        })
      }
    >
      LINE友だち登録で無料GET
    </a>
  );
}