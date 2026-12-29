import Image from 'next/image';
import Link from 'next/link';
import { UtaraskaCorporateLink } from '@/lib/designshelf/UtaraskaCorporateLink';
import { AMAZON_CREATORS_PICK_CATEGORIES } from '@/lib/designshelf/amazonCreatorsPicks';
import { getCachedAmazonCreatorsPicksSnapshot } from '@/lib/designshelf/amazonCreatorsPicksStore';
import { PicksBoard } from './PicksBoard';
import { OddNoteNavLink } from '../OddNoteNavLink';

export const revalidate = 3600;
export const preferredRegion = 'hnd1';

const PICKS_PATH = '/odd/picks';

const FILTER_TABS = [
  { id: 'all', label: 'すべて' },
  ...AMAZON_CREATORS_PICK_CATEGORIES.map((category) => ({ id: category, label: category })),
];

function formatUpdatedAt(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export default async function JpPicksPage() {
  const snapshot = await getCachedAmazonCreatorsPicksSnapshot();
  const hasCreatorProducts = snapshot.categories.some((entry) => entry.products.length > 0);
  const updatedLabel = formatUpdatedAt(snapshot.updatedAt);
  const copyrightYear = Number.isFinite(Date.parse(snapshot.updatedAt))
    ? new Date(snapshot.updatedAt).getFullYear()
    : 2026;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <nav>
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4">
            <Link href="/odd" className="flex items-center shrink-0">
              <Image
                src="/designshelf/images/logo.png"
                alt="utaraska odd"
                width={120}
                height={60}
                className="w-[100px] sm:w-[120px] h-auto hover:scale-105 transition-transform"
              />
            </Link>
            <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm sm:text-base sm:gap-6">
              <Link href="/odd" className="text-gray-600 hover:text-gray-900 transition-colors">
                ホーム
              </Link>
              <Link href={PICKS_PATH} className="text-gray-900 font-medium">
                Amazonおすすめ
              </Link>
              <OddNoteNavLink />
              <Link href="/odd/tools" className="text-gray-600 hover:text-gray-900 transition-colors">
                3D制作ツール
              </Link>
              <Link href="/odd/rakugaki" className="text-gray-600 hover:text-gray-900 transition-colors">
                らくがきT
              </Link>
              <Link href="/odd/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                お問い合わせ
              </Link>
              <Link href="/odd/about" className="text-gray-600 hover:text-gray-900 transition-colors">
                運営情報
              </Link>
              <Link href="/odd/en" className="text-gray-600 hover:text-gray-900 transition-colors">
                EN Store
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-3 sm:px-4 py-8 w-full min-w-0">
        <div className="bg-white rounded-lg shadow-lg p-5 sm:p-8 w-full min-w-0">
          <p className="text-xs text-gray-500 mb-1">Amazon Picks</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Amazonおすすめ</h1>

          <section className="mb-8 space-y-3 text-gray-600 leading-relaxed text-sm sm:text-base">
            <p>utaraska oddがAmazonで見つけた気になる商品を紹介するページです。</p>
            <p>掲載している商品はutaraska oddオリジナル商品ではありません。</p>
            <p>商品リンクにはAmazonアソシエイトリンクが含まれます。</p>
            <p>
              Tシャツ・パーカー・ダウンパーカー・スウェットは、Amazonのカテゴリー別売れ筋順位をもとに毎日更新します。検索結果の表示順は掲載順に使いません。
            </p>
          </section>

          {snapshot.error && !hasCreatorProducts ? (
            <p className="text-gray-500 text-sm mb-8">
              Amazonの商品情報を現在取得できないため、Tシャツ・パーカー・ダウンパーカー・スウェットは表示していません。
            </p>
          ) : null}

          <PicksBoard tabs={FILTER_TABS} categories={snapshot.categories} updatedLabel={updatedLabel} />

          <section className="mt-12 pt-8 border-t border-gray-200 text-sm text-gray-600 space-y-3 leading-relaxed">
            <p>このページにはAmazonアソシエイトリンクを含みます。</p>
            <p>掲載している商品はutaraska oddオリジナル商品ではありません。</p>
            <p>商品情報、価格、在庫状況はAmazonの商品ページでご確認ください。</p>
            <p>価格や画像などの商品情報は、Amazonの規約に従い定期的に更新しています。</p>
          </section>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">
                <UtaraskaCorporateLink className="hover:text-gray-200 transition-colors" />
              </h3>
              <p className="text-gray-300 mb-2">
                〒150-0043
                <br />
                東京都渋谷区道玄坂1丁目10番8号渋谷道玄坂東急ビル2F−C
              </p>
              <p className="text-gray-300">contact@utaraska.co.jp</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">utaraska odd</h4>
              <ul className="space-y-2">
                <li>
                  <Link href={PICKS_PATH} className="text-gray-300 hover:text-white transition-colors">
                    Amazonおすすめ
                  </Link>
                </li>
                <li>
                  <Link href="/odd/about" className="text-gray-300 hover:text-white transition-colors">
                    運営情報
                  </Link>
                </li>
                <li>
                  <Link href="/odd/privacy" className="text-gray-300 hover:text-white transition-colors">
                    プライバシーポリシー
                  </Link>
                </li>
                <li>
                  <Link href="/odd/contact" className="text-gray-300 hover:text-white transition-colors">
                    お問い合わせ
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>
              &copy; {copyrightYear}{' '}
              <UtaraskaCorporateLink className="hover:text-gray-300 transition-colors">
                utaraska合同会社
              </UtaraskaCorporateLink>{' '}
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
