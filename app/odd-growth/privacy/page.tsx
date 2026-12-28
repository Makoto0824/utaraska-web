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
  title: 'プライバシーポリシー',
  description:
    'odd-growth が取得する情報、利用目的、保管、第三者提供、削除の求め方を記載したプライバシーポリシーです。',
};

export default function OddGrowthPrivacyPage() {
  return (
    <OddGrowthLegalChrome
      kicker="Privacy Policy"
      title="プライバシーポリシー"
      lead="このプライバシーポリシーは、utaraska合同会社（以下「当社」）が運営するアプリ odd-growth（以下「本アプリ」）における情報の取り扱いを説明するものです。"
    >
      <LegalSection id="about" title="1. このポリシーについて">
        <p>
          本ポリシーは、本アプリの利用、Threads アカウントの接続、公式 API
          による情報の取得、および本アプリに関するお問い合わせに適用されます。本アプリは、当社が自社ブランド
          utaraska odd の Threads 運用を支援するための社内ツールです。
        </p>
        <p>
          本ページは、utaraska odd のサイトやショップ向けのプライバシーポリシーとは別の文書です。
        </p>
      </LegalSection>

      <LegalSection id="operator" title="2. 運営者">
        <p>
          本アプリの運営者は {COMPANY_INFO.name} です。所在地は {COMPANY_INFO.address.replaceAll('\n', ' ')}{' '}
          です。会社情報の詳細は
          <Link href="/about" className="ut-inline-link">
            会社情報
          </Link>
          をご確認ください。
        </p>
      </LegalSection>

      <LegalSection id="app" title="3. 本アプリの内容">
        <p>本アプリは、次の目的で使います。</p>
        <ul>
          <li>当社が管理する Threads アカウントの接続と、自社の投稿・プロフィール情報の確認</li>
          <li>公式の Threads API による、公開投稿のキーワード検索</li>
          <li>検索結果の確認、保存、および当社管理者による返信要否の判断</li>
          <li>管理者が承認した場合に限り、当社アカウントからの返信</li>
        </ul>
        <p>
          検索や返信には、Meta が提供する公式の Threads API のみを使います。スクレイピングや、公式 API
          以外の自動操作は行いません。
        </p>
      </LegalSection>

      <LegalSection id="data" title="4. 取得する情報">
        <p>本アプリが取り扱う情報には、次のようなものがあります。</p>
        <ul>
          <li>
            接続した Threads アカウントの情報（ユーザーID、ユーザー名、プロフィール情報、アクセストークンなど）
          </li>
          <li>
            キーワード検索で取得した公開投稿の情報（投稿ID、本文、投稿者のユーザー名、投稿日時、投稿URL、メディアの種類やURLなど）
          </li>
          <li>検索キーワード、検索日時、返信の判断結果、返信内容、処理履歴</li>
          <li>お問い合わせ時に送っていただいた氏名またはアカウント名、メールアドレス、問い合わせ内容</li>
          <li>不正利用の防止や障害対応に必要なアクセスログ</li>
        </ul>
        <p>
          公開投稿の情報は、Threads 上ですでに公開されている内容です。本アプリは、投稿者が本アプリへ会員登録することを求めません。
        </p>
      </LegalSection>

      <LegalSection id="purpose" title="5. 利用目的">
        <p>取得した情報は、次の目的で利用します。</p>
        <ul>
          <li>当社の Threads アカウント運用と、本アプリの提供</li>
          <li>自社の存在や作品に関係する公開投稿の検索、確認、記録</li>
          <li>検索した公開投稿への返信要否の判断と、管理者承認後の返信</li>
          <li>重複処理の防止、障害対応、不正利用の防止</li>
          <li>お問い合わせ、開示、削除等の求めへの対応</li>
          <li>法令、Meta のプラットフォーム規約、開発者向けポリシーへの対応</li>
        </ul>
        <p>
          取得した情報を販売したり、第三者の広告配信のために提供したりすることはありません。
        </p>
      </LegalSection>

      <LegalSection id="public-posts" title="6. 公開投稿の取り扱い">
        <p>
          キーワード検索で取得した公開投稿は、当社管理者が内容を確認し、作品紹介などの募集趣旨に合うかを判断するために使います。募集趣旨に合わない投稿への宣伝返信は行いません。
        </p>
        <p>
          返信する場合は、当社の管理者が内容を確認し、承認したときに限り、当社の Threads
          アカウントから行います。人間の承認なしに自動で返信する運用は、必要な許可を確認できるまで行いません。
        </p>
        <p>
          現時点では、取得した投稿本文を外部の生成AIサービスへ送信しません。将来送信する場合は、送信を始める前に本ポリシーを更新します。
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="7. 第三者提供と外部サービス">
        <p>当社は、次の場合を除き、本人の同意なく個人に関する情報を第三者へ提供しません。</p>
        <ul>
          <li>法令に基づく場合</li>
          <li>人の生命、身体または財産の保護のために必要がある場合</li>
          <li>業務の遂行に必要な範囲で、守秘義務のある委託先へ取り扱いを委託する場合</li>
        </ul>
        <p>本アプリの運用では、次の外部サービスを利用します。</p>
        <ul>
          <li>Meta Platforms および Threads API（アカウント接続、検索、投稿の取得、返信）</li>
          <li>ホスティング、データベース、メール送信などの業務委託先</li>
        </ul>
        <p>
          Threads 上の情報の取り扱いには、Meta の規約とプライバシーポリシーも適用されます。
        </p>
      </LegalSection>

      <LegalSection id="retention" title="8. 保管と安全管理">
        <p>
          情報は、利用目的の達成に必要な期間保管します。目的を達した情報、不要になった検索結果、削除の求めがあった情報は、合理的に可能な範囲で速やかに削除または匿名化します。
        </p>
        <p>
          アクセストークンなどの認証情報は、本アプリの運用に必要な範囲でのみ保持し、公開しません。当社は、不正アクセス、漏えい、改ざん、滅失を防ぐため、必要かつ適切な安全管理措置を講じます。
        </p>
      </LegalSection>

      <LegalSection id="rights" title="9. 開示・訂正・削除等">
        <p>
          ご本人から、当社が保有する情報の開示、訂正、削除、利用停止を求められた場合、本人確認のうえ、法令に従い合理的な範囲で対応します。手続きは
          <Link href="/odd-growth/data-deletion" className="ut-inline-link">
            データ削除手順
          </Link>
          をご確認ください。
        </p>
      </LegalSection>

      <LegalSection id="website" title="10. 本サイト閲覧時のアクセス解析">
        <p>
          本ポリシーを掲載している www.utaraska.co.jp では、サイトの利用状況を把握するために Google
          Analytics を利用しています。Cookie 等を通じて、閲覧ページや端末情報が Google
          社に送信される場合があります。これは本アプリが Threads から取得する情報とは別の、当社サイトのアクセス解析です。
        </p>
      </LegalSection>

      <LegalSection id="changes" title="11. ポリシーの変更">
        <p>
          当社は、必要に応じて本ポリシーを変更することがあります。変更後の内容は、本ページに掲載した時点で有効になります。重要な変更がある場合は、本ページ上でお知らせします。
        </p>
      </LegalSection>

      <LegalSection id="contact" title="12. お問い合わせ">
        <p>
          本ポリシーおよび本アプリの情報の取り扱いに関するお問い合わせは、次の窓口へご連絡ください。
        </p>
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
