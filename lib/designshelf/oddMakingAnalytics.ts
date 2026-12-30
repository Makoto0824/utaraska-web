/**
 * odd 制作ノート / 3D制作ツール用 GA4 カスタムイベント（プロパティ: G-ECVYESFRPV / gtag.js）
 *
 * - odd_note_click … note への遷移
 * - odd_tools_affiliate_click … 制作ツールの購入リンク
 */

export const GA4_MEASUREMENT_ID = 'G-ECVYESFRPV';

export const NOTE_JOURNAL_URL = 'https://note.com/utaraska_odd';

export type OddNoteClickLocation = 'catalog' | 'figure' | 'tools' | 'nav';

type OddMakingEventName = 'odd_note_click' | 'odd_tools_affiliate_click';

function sendOddMakingEvent(eventName: OddMakingEventName, params?: Record<string, string | undefined>) {
  if (typeof window === 'undefined') return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== 'function') return;

  const payload = Object.fromEntries(
    Object.entries(params ?? {}).filter(([, value]) => value != null && value !== ''),
  );

  gtag('event', eventName, {
    send_to: GA4_MEASUREMENT_ID,
    transport_type: 'beacon',
    page_path: window.location.pathname,
    page_location: window.location.href,
    ...payload,
  });
}

export function trackOddNoteClick(location: OddNoteClickLocation) {
  sendOddMakingEvent('odd_note_click', {
    button_location: location,
    link_url: NOTE_JOURNAL_URL,
  });
}

export function trackOddToolsAffiliateClick(params: {
  product_id: string;
  product_name: string;
  link_url: string;
}) {
  sendOddMakingEvent('odd_tools_affiliate_click', params);
}
