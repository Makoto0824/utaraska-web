import Image from 'next/image';
import Link from 'next/link';
import { UtaraskaCorporateLink } from '@/lib/designshelf/UtaraskaCorporateLink';
import { getPublishedOddToolsByCategory } from '@/lib/designshelf/oddToolsCatalog';
import { ToolsAffiliateLink } from './ToolsAffiliateLink';
import { ToolsNoteLink } from './ToolsNoteLink';
import { OddNoteNavLink } from '../OddNoteNavLink';

export default function OddToolsPage() {
  const allGroups = getPublishedOddToolsByCategory();
  const publishedCount = allGroups.reduce((sum, group) => sum + group.products.length, 0);
  const groups = publishedCount > 0 ? allGroups.filter((group) => group.products.length > 0) : allGroups;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <nav>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4">
            <Link href="/odd" className="flex items-center shrink-0">
              <Image
                src="/designshelf/images/logo.png"
                alt="utaraska odd"
                width={120}
                height={60}
                className="h-auto w-[100px] hover:scale-105 transition-transform sm:w-[120px]"
              />
            </Link>
            <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm sm:gap-6 sm:text-base">
              <Link href="/odd" className="text-gray-600 transition-colors hover:text-gray-900">
                ホーム
              </Link>
              <Link href="/odd/picks" className="text-gray-600 transition-colors hover:text-gray-900">
                Amazonおすすめ
              </Link>
              <OddNoteNavLink className="text-gray-600 transition-colors hover:text-gray-900" />
              <Link href="/odd/tools" className="font-medium text-gray-900">
                3D制作ツール
              </Link>
              <Link href="/odd/rakugaki" className="text-gray-600 transition-colors hover:text-gray-900">
                らくがきT
              </Link>
              <Link href="/odd/contact" className="text-gray-600 transition-colors hover:text-gray-900">
                お問い合わせ
              </Link>
              <Link href="/odd/about" className="text-gray-600 transition-colors hover:text-gray-900">
                運営情報
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-8">
        <div className="rounded-lg bg-white p-5 shadow-lg sm:p-8">
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-gray-500">TOOLS & MATERIALS</p>
          <h1 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">フィギュア制作の道具と機材</h1>
          <p className="mb-4 text-sm leading-relaxed text-gray-600 sm:text-base">
            utaraska oddのフィギュア制作で使用している機材や道具、制作に役立つサービスをご紹介します。
          </p>
          <p className="mb-6 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:text-sm">
            このページにはアフィリエイト広告を含みます。Amazonのアソシエイトとして、utaraska oddは適格販売により収入を得ています。
          </p>

          <nav aria-label="道具のカテゴリー" className="mb-8 flex flex-wrap gap-2">
            {groups.map(({ category }) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-sm text-gray-700 hover:border-gray-500 hover:bg-gray-50"
              >
                {category.label}
              </a>
            ))}
          </nav>

          {publishedCount === 0 ? (
            <p className="mb-10 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-8 text-center text-sm text-gray-600">
              購入先リンクと商品情報の登録が済んだものから、ここに掲載します。
            </p>
          ) : null}

          <div className="space-y-10">
            {groups.map(({ category, products }) => (
              <section key={category.id} id={category.id} className="scroll-mt-6">
                <h2 className="border-b-2 border-gray-800 pb-2 text-xl font-semibold text-gray-800">{category.label}</h2>
                {products.length === 0 ? (
                  <p className="text-sm text-gray-500">このカテゴリーの掲載商品は準備中です。</p>
                ) : (
                  <ul className="divide-y divide-gray-200">
                    {products.map((product) => (
                      <li key={product.id}>
                        <article className="grid gap-4 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
                          <div>
                            {product.image ? (
                              <div className="relative mb-3 h-48 overflow-hidden rounded-lg bg-gray-50">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  className="object-contain"
                                  sizes="(max-width: 768px) 100vw, 460px"
                                />
                              </div>
                            ) : null}
                            <p
                              className={`mb-2 w-fit rounded px-2 py-0.5 text-xs font-medium ${
                                product.usedInHouse
                                  ? 'bg-gray-900 text-white'
                                  : 'border border-gray-400 bg-white text-gray-700'
                              }`}
                            >
                              {product.usedInHouse ? '実際に使用している道具' : '参考として紹介する道具'}
                            </p>
                            <h3 className="text-lg font-semibold leading-snug text-gray-900">{product.name}</h3>
                            <p className="mb-2 mt-1 text-sm text-gray-500">{product.maker}</p>
                            <p className="text-sm leading-relaxed text-gray-700">{product.description}</p>
                          </div>
                          <div className="flex flex-col">
                            <dl className="mb-4 space-y-3 text-sm">
                              <div>
                                <dt className="text-xs font-semibold text-gray-500">使用用途</dt>
                                <dd className="mt-0.5 text-gray-800">{product.usage}</dd>
                              </div>
                              {product.comment ? (
                                <div className="border-l-2 border-gray-300 pl-3">
                                  <dt className="text-xs font-semibold text-gray-500">
                                    {product.usedInHouse ? '使ってみたコメント' : 'コメント'}
                                  </dt>
                                  <dd className="mt-0.5 leading-relaxed text-gray-700">{product.comment}</dd>
                                </div>
                              ) : null}
                            </dl>
                            {product.linkType === 'invite' ? (
                              <p className="mb-2 text-xs text-gray-500">このリンクは紹介用の招待リンクです。</p>
                            ) : null}
                            <ToolsAffiliateLink
                              href={product.purchaseUrl}
                              productId={product.id}
                              productName={product.name}
                              linkType={product.linkType}
                            />
                          </div>
                        </article>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-12 rounded-lg border border-gray-200 bg-gray-50 px-5 py-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-900">これらの道具を使ったフィギュアの作り方</h2>
            <p className="mb-4 text-sm leading-relaxed text-gray-600">
              制作工程や使用機材の工夫は、noteの制作ノートで公開しています。
            </p>
            <ToolsNoteLink />
          </section>
        </div>
      </main>

      <footer className="mt-16 bg-gray-800 py-12 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xl font-bold">
                <UtaraskaCorporateLink className="hover:text-gray-200 transition-colors" />
              </h3>
              <p className="mb-2 text-gray-300">
                〒150-0043
                <br />
                東京都渋谷区道玄坂1丁目10番8号渋谷道玄坂東急ビル2F−C
              </p>
              <p className="text-gray-300">contact@utaraska.co.jp</p>
            </div>
            <div>
              <h4 className="mb-4 text-lg font-semibold">utaraska odd</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/odd/tools" className="text-gray-300 transition-colors hover:text-white">
                    3D制作ツール
                  </Link>
                </li>
                <li>
                  <a
                    href="https://note.com/utaraska_odd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 transition-colors hover:text-white"
                  >
                    制作ノート
                  </a>
                </li>
                <li>
                  <Link href="/odd/about" className="text-gray-300 transition-colors hover:text-white">
                    運営情報
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
