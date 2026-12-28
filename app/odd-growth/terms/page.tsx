import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/utaraska/homeData';
import {
  LegalSection,
  ODD_GROWTH_APP_EMAIL,
  ODD_GROWTH_UPDATED,
  OddGrowthLegalChrome,
} from '../OddGrowthLegalChrome';

export const metadata: Metadata = {
  title: '利用規約',
  description: 'odd-growth の利用条件、禁止事項、免責、準拠法を記載した利用規約です。',
};

export default function OddGrowthTermsPage() {
  return (
    <OddGrowthLegalChrome
      kicker="Terms of Service"
      title="利用規約"
      lead="この利用規約は、utaraska合同会社（以下「当社」）が運営するアプリ odd-growth（以下「本アプリ」）の利用条件を定めるものです。"
    >
      <LegalSection id="scope" title="1. 適用">
        <p>
          本規約は、本アプリの利用、Threads アカウントの接続、および本アプリに関する問い合わせに適用されます。本アプリを利用する人は、本規約に同意したものとします。
        </p>
      </LegalSection>

      <LegalSection id="service" title="2. 本アプリの内容">
        <p>
          本アプリは、当社が自社ブランド utaraska odd の Threads
          運用を支援するための社内ツールです。公式の Threads API
          を使い、当社アカウントの接続、公開投稿のキーワード検索、検索結果の確認、および管理者承認後の返信を行います。
        </p>
        <p>
          本アプリは一般向けの公開サービスではなく、当社が許可した管理者のみが利用します。
        </p>
      </LegalSection>

      <LegalSection id="account" title="3. アカウントの接続">
        <p>
          本アプリに Threads アカウントを接続できるのは、当社が許可した利用者に限ります。利用者は、自己の責任でアカウント情報と認証情報を管理してください。
        </p>
        <p>
          接続を解除したい場合は、Threads 側の連携設定から解除するか、
          <a href={`mailto:${ODD_GROWTH_APP_EMAIL}`} className="ut-inline-link">
            {ODD_GROWTH_APP_EMAIL}
          </a>
          へご連絡ください。
        </p>
      </LegalSection>

      <LegalSection id="prohibited" title="4. 禁止事項">
        <p>利用者は、本アプリの利用にあたり、次の行為をしてはなりません。</p>
        <ul>
          <li>法令、Meta のプラットフォーム規約、Threads の利用規約に反する行為</li>
          <li>公式 API 以外の方法による情報取得、スクレイピング、過度な自動操作</li>
          <li>スパム、誤解を招く宣伝、募集趣旨に合わない返信</li>
          <li>第三者の権利を侵害する行為</li>
          <li>本アプリや関連システムへの不正アクセス、認証情報の漏えい</li>
          <li>当社が許可していない第三者への本アプリの提供</li>
        </ul>
      </LegalSection>

      <LegalSection id="platform" title="5. Meta および Threads の規約">
        <p>
          本アプリの利用には、Meta および Threads の規約、開発者向けポリシーが適用されます。これらの規約と本規約が異なる場合、本アプリによる Threads
          の利用については、当該プラットフォームの規約にも従ってください。
        </p>
      </LegalSection>

      <LegalSection id="privacy" title="6. 情報の取り扱い">
        <p>
          本アプリにおける情報の取り扱いは、
          <Link href="/odd-growth/privacy" className="ut-inline-link">
            プライバシーポリシー
          </Link>
          に従います。削除の求め方は
          <Link href="/odd-growth/data-deletion" className="ut-inline-link">
            データ削除手順
          </Link>
          をご確認ください。
        </p>
      </LegalSection>

      <LegalSection id="disclaimer" title="7. 免責">
        <p>
          当社は、本アプリの正確性、完全性、特定目的への適合性を保証しません。Threads API
          の仕様変更、障害、アカウント制限など、当社の合理的な支配を超える事由により生じた損害について、当社に故意または重過失がある場合を除き、責任を負いません。
        </p>
      </LegalSection>

      <LegalSection id="changes" title="8. 規約の変更と利用停止">
        <p>
          当社は、必要に応じて本規約を変更できます。変更後の内容は、本ページに掲載した時点で有効になります。当社は、本規約に違反した場合や運用上必要な場合、本アプリの利用を停止できます。
        </p>
      </LegalSection>

      <LegalSection id="law" title="9. 準拠法と管轄">
        <p>
          本規約は日本法に準拠します。本アプリに関して紛争が生じた場合、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
        </p>
      </LegalSection>

      <LegalSection id="contact" title="10. お問い合わせ">
        <p>
          本規約に関するお問い合わせは、
          <a href={`mailto:${ODD_GROWTH_APP_EMAIL}`} className="ut-inline-link">
            {ODD_GROWTH_APP_EMAIL}
          </a>
          または
          <a href={`mailto:${COMPANY_INFO.email}`} className="ut-inline-link">
            {COMPANY_INFO.email}
          </a>
          へご連絡ください。
        </p>
      </LegalSection>

      <p className="ut-legal-meta">
        制定日: {ODD_GROWTH_UPDATED}
        <br />
        最終更新日: {ODD_GROWTH_UPDATED}
        <br />
        運営: {COMPANY_INFO.name}
      </p>
    </OddGrowthLegalChrome>
  );
}
