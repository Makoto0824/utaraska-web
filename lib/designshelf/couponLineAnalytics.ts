/**
 * odd クーポン誘導（LINE）用 GA4 カスタムイベント（プロパティ: G-ECVYESFRPV / gtag.js）
 *
 * - coupon_line_click … LINE クーポン導線のクリック（button_location）
 */

import { GA4_MEASUREMENT_ID } from '@/lib/designshelf/wallpaperAnalytics';

export type CouponLineButtonLocation = 'banner10';

export type CouponLineClickParams = {
  button_location: CouponLineButtonLocation;
  link_url?: string;
  page_path?: string;
  page_location?: string;
};

function sendCouponLineEvent(eventName: 'coupon_line_click', params?: CouponLineClickParams) {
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

export function trackCouponLineClick(params: CouponLineClickParams) {
  const ctx =
    typeof window !== 'undefined'
      ? { page_path: window.location.pathname, page_location: window.location.href }
      : {};
  sendCouponLineEvent('coupon_line_click', { ...ctx, ...params });
}