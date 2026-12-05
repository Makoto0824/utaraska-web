export type WallpaperButtonLocation = 'hero' | 'collection' | 'footer' | 'variant';

export type WallpaperAnalyticsParams = {
  collection_id?: string;
  wallpaper_name?: string;
  wallpaper_variant?: string;
  button_location?: WallpaperButtonLocation;
  link_url?: string;
};

type WallpaperEventName =
  | 'wallpaper_collection_view'
  | 'wallpaper_line_click'
  | 'wallpaper_download_page_view'
  | 'wallpaper_download'
  | 'wallpaper_product_click';

function sendWallpaperEvent(eventName: WallpaperEventName, params?: WallpaperAnalyticsParams) {
  if (typeof window === 'undefined') return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== 'function') return;

  const payload = Object.fromEntries(
    Object.entries(params ?? {}).filter(([, value]) => value != null && value !== ''),
  );
  gtag('event', eventName, payload);
}

export function trackWallpaperCollectionView() {
  sendWallpaperEvent('wallpaper_collection_view');
}

export function trackWallpaperDownloadPageView() {
  sendWallpaperEvent('wallpaper_download_page_view');
}

export function trackWallpaperLineClick(params: WallpaperAnalyticsParams) {
  sendWallpaperEvent('wallpaper_line_click', params);
}

export function trackWallpaperDownload(params: WallpaperAnalyticsParams) {
  sendWallpaperEvent('wallpaper_download', params);
}

export function trackWallpaperProductClick(params: WallpaperAnalyticsParams) {
  sendWallpaperEvent('wallpaper_product_click', params);
}