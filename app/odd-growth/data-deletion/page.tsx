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
  title: 'データ削除手順',
  description:
    'odd-growth が保存しているデータの削除を求める方法、削除する情報、対応の流れを記載しています。',
};

export default function OddGrowthDataDeletionPage() {
  return (
    <OddGrowthLegalChrome
      kicker="Data Deletion"
      title="データ削除手順"
      lead="このページでは、odd-growth が保存しているデータの削除を求める方法を説明します。utaraska合同会社が運営する本アプリに関する手続きです。"
    >
      <LegalSection id="who" title="1. 削除を求められる方">
        <p>次のいずれかに当たる方は、当社が保存している関係データの削除を求められます。</p>
        <ul>
          <li>本アプリに Threads アカウントを接続した方</li>
          <li>本アプリがキーワード検索で取得し、保存している公開投稿の投稿者</li>
          <li>本アプリに関するお問い合わせで、当社へ情報を送った方</li>
        </ul>
      </LegalSection>

      <LegalSection id="how" title="2. 削除を求める方法">
        <p>削除を希望する場合は、次のメールアドレスへご連絡ください。</p>
        <ul>
          <li>
            アプリに関する連絡先:{' '}
            <a href={`mailto:${ODD_GROWTH_APP_EMAIL}`} className="ut-inline-link">
              {ODD_GROWTH_APP_EMAIL}
            </a>
          </li>
          <li>
            会社の連絡先:{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="ut-inline-link">
              {COMPANY_INFO.email}
            </a>
          </li>
        </ul>
        <p>メールには、次の内容を書いてください。</p>
        <ul>
          <li>件名: odd-growth のデータ削除依頼</li>
          <li>Threads のユーザー名、または投稿URL</li>
          <li>削除を希望する情報の内容</li>
          <li>返信を受け取るメールアドレス</li>
        </ul>
        <p>
          当社は、依頼者が本人または正当な権限を持つことを確認したうえで対応します。確認のために、追加の情報をお願いする場合があります。
        </p>
      </LegalSection>

      <LegalSection id="what" title="3. 削除する情報">
        <p>確認ができた場合、当社が本アプリのために保存している次の情報を削除します。</p>
        <ul>
          <li>接続した Threads アカウントの識別情報とアクセストークン</li>
          <li>対象となる公開投稿の保存データ、検索結果、処理履歴</li>
          <li>対象となるお問い合わせ内容</li>
        </ul>
        <p>
          法令上の保存義務がある情報、紛争対応に必要な最小限の記録、すでに匿名化して個人を識別できなくした情報は、削除の対象外となることがあります。その場合は、理由をお知らせします。
        </p>
      </LegalSection>

      <LegalSection id="threads" title="4. Threads 上の情報">
        <p>
          当社が削除できるのは、本アプリが保存している複製データです。Threads
          上に公開されている投稿そのものは、投稿者ご自身が Threads 上で削除してください。当社アカウントから行った返信を削除したい場合も、同じ窓口へご連絡ください。
        </p>
        <p>
          Threads 側で本アプリとの連携を解除すると、以後の新しいデータ取得は止まります。すでに当社が保存しているデータの削除は、このページの手順で別途ご依頼ください。
        </p>
      </LegalSection>

      <LegalSection id="process" title="5. 対応の流れ">
        <ol>
          <li>上記窓口で削除依頼を受け付けます。</li>
          <li>本人確認と、対象データの特定を行います。</li>
          <li>対象データを削除し、結果をメールでお知らせします。</li>
        </ol>
        <p>対応は、依頼を受け付けてから合理的な期間内に行います。</p>
      </LegalSection>

      <LegalSection id="policy" title="6. 関連文書">
        <p>
          情報の取り扱い全体は
          <Link href="/odd-growth/privacy" className="ut-inline-link">
            プライバシーポリシー
          </Link>
          を、利用条件は
          <Link href="/odd-growth/terms" className="ut-inline-link">
            利用規約
          </Link>
          をご確認ください。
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
