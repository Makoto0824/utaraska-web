import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/utaraska/homeData';
import {
  ODD_GROWTH_APP_EMAIL,
  ODD_GROWTH_UPDATED,
  OddGrowthLegalChrome,
} from './OddGrowthLegalChrome';

export const metadata: Metadata = {
  title: 'odd-growth',
  description:
    'utaraska合同会社が自社の Threads 運用のために使うアプリ odd-growth の案内です。プライバシーポリシー、利用規約、データ削除手順を掲載しています。',
};

const DOCUMENTS = [
  {
    href: '/odd-growth/privacy',
    title: 'プライバシーポリシー',
    body: '取得する情報、利用目的、保管、削除の求め方を記載しています。',
  },
  {
    href: '/odd-growth/terms',
    title: '利用規約',
    body: '本アプリの利用条件、禁止事項、準拠法を記載しています。',
  },
  {
    href: '/odd-growth/data-deletion',
    title: 'データ削除手順',
    body: '保存しているデータの削除を求める方法と、対応の流れを記載しています。',
  },
] as const;

export default function OddGrowthIndexPage() {
  return (
    <OddGrowthLegalChrome
      kicker="App"
      title="odd-growth"
      lead="odd-growth は、utaraska合同会社が自社ブランド utaraska odd の Threads 運用を支援するために使うアプリです。一般向けの公開サービスではありません。"
      backHref="/"
      backLabel="← トップへ"
    >
      <p>
        本アプリは、当社が管理する Threads アカウントを接続し、公式の Threads API
        を使って公開投稿をキーワード検索します。検索結果は当社の管理者が確認し、必要な場合に返信の判断に使います。
      </p>

      <div className="ut-legal-docs">
        {DOCUMENTS.map((doc) => (
          <article key={doc.href} className="ut-project-card">
            <h2 className="ut-project-title">{doc.title}</h2>
            <p className="ut-project-body">{doc.body}</p>
            <div className="ut-project-links">
              <Link href={doc.href} className="ut-btn ut-btn--primary">
                {doc.title}を見る
              </Link>
            </div>
          </article>
        ))}
      </div>

      <p className="ut-legal-meta">
        運営者: {COMPANY_INFO.name}
        <br />
        アプリに関する連絡先:{' '}
        <a href={`mailto:${ODD_GROWTH_APP_EMAIL}`} className="ut-inline-link">
          {ODD_GROWTH_APP_EMAIL}
        </a>
        <br />
        最終更新日: {ODD_GROWTH_UPDATED}
      </p>
    </OddGrowthLegalChrome>
  );
}
