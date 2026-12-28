import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.utaraska.co.jp'),
  title: {
    default: 'odd-growth | ウタラスカ合同会社',
    template: '%s | odd-growth',
  },
  description:
    'utaraska合同会社が運営する Threads 運用支援アプリ odd-growth の案内、プライバシーポリシー、利用規約、データ削除手順です。',
};

export default function OddGrowthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
