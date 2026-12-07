/**
 * 壁紙 LP / DL ページ用 GA4 カスタムイベント（プロパティ: G-ECVYESFRPV / gtag.js）
 *
 * 指示書イベント:
 * - wallpaper_collection_view … 紹介ページ表示
 * - wallpaper_line_click … LINE 友だち登録ボタン
 * - wallpaper_download_page_view … DL ページ表示
 * - wallpaper_download … 壁紙保存ボタン（保存完了ではなくクリック）
 * - wallpaper_product_click … 関連グッズリンク
 */

export const GA4_MEASUREMENT_ID = 'G-ECVYESFRPV';

export type WallpaperButtonLocation =
  | 'hero'
  | 'collection'
  | 'footer'
  | 'variant_save'
  | 'variant_open'
  | 'related_product';

export type WallpaperAnalyticsParams = {
  collection_id?: string;
  wallpaper_name?: string;
  wallpaper_variant?: string;
  button_location?: WallpaperButtonLocation;
  link_url?: string;
  page_path?: string;
  page_location?: string;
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

  gtag('event', eventName, {
    send_to: GA4_MEASUREMENT_ID,
    transport_type: 'beacon',
    ...payload,
  });
}

function pageContext(): { page_path: string; page_location: string } {
  return {
    page_path: window.location.pathname,
    page_location: window.location.href,
  };
}

export function trackWallpaperCollectionView() {
  sendWallpaperEvent('wallpaper_collection_view', pageContext());
}

export function trackWallpaperDownloadPageView() {
  sendWallpaperEvent('wallpaper_download_page_view', pageContext());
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