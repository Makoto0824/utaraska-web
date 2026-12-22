'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AmazonCreatorsPickCategoryResult } from '@/lib/designshelf/amazonCreatorsPicks';

type Tab = { id: string; label: string };

function ProductCard({
  product,
  eager,
}: {
  product: AmazonCreatorsPickCategoryResult['products'][number];
  eager: boolean;
}) {
  return (
    <article className="h-full border border-gray-200 rounded-xl p-4 flex flex-col">
      <a href={product.detailPageUrl} target="_blank" rel="noopener noreferrer sponsored" className="block mb-3">
        {product.imageUrl ? (
          // Amazon画像は公式URLを直接表示し、当サイトでは保存しない
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.title}
            width={500}
            height={500}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={eager ? 'high' : 'low'}
            className="w-full h-48 object-contain bg-gray-50 rounded-lg"
          />
        ) : (
          <div className="w-full h-48 bg-gray-50 rounded-lg" />
        )}
      </a>
      <h3 className="text-sm font-semibold text-gray-800 leading-relaxed mb-2">
        <a href={product.detailPageUrl} target="_blank" rel="noopener noreferrer sponsored" className="hover:underline">
          {product.title}
        </a>
      </h3>
      <p className="text-base font-bold text-gray-900 mb-1">{product.price ?? '価格はAmazonで確認'}</p>
      <p className="text-xs text-gray-500 mb-4">
        {product.categorySalesRank != null && product.categorySalesRankName
          ? `${product.categorySalesRankName}の売れ筋 ${product.categorySalesRank}位`
          : 'カテゴリー別の売れ筋順位は取得できませんでした'}
      </p>
      <a
        href={product.detailPageUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="mt-auto inline-flex items-center justify-center rounded-md bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
      >
        Amazonで見る
      </a>
    </article>
  );
}

export function PicksBoard({
  tabs,
  categories,
  updatedLabel,
}: {
  tabs: Tab[];
  categories: AmazonCreatorsPickCategoryResult[];
  updatedLabel: string | null;
}) {
  const [category, setCategory] = useState('all');

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get('category');
    if (raw && tabs.some((tab) => tab.id === raw)) setCategory(raw);
  }, [tabs]);

  const visible = useMemo(
    () => (category === 'all' ? categories : categories.filter((entry) => entry.category === category)),
    [categories, category],
  );

  function selectCategory(next: string) {
    setCategory(next);
    const href = next === 'all' ? '/odd/picks' : `/odd/picks?category=${encodeURIComponent(next)}`;
    window.history.replaceState(null, '', href);
  }

  return (
    <>
      <section className="mb-8" aria-label="カテゴリで絞り込み">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => selectCategory(tab.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Amazonの売れ筋商品" className="mb-12 space-y-10">
        {visible.map((entry, categoryIndex) => (
          <div key={entry.category}>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-gray-800">{entry.category}</h2>
              {updatedLabel && entry.products.length > 0 ? (
                <p className="text-xs text-gray-500">更新: {updatedLabel}</p>
              ) : null}
            </div>
            {entry.products.length === 0 ? (
              <p className="text-gray-500 text-sm py-6">このカテゴリの商品情報は現在表示できません。</p>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {entry.products.map((product, productIndex) => (
                  <li key={`${entry.category}-${product.asin}`}>
                    <ProductCard product={product} eager={categoryIndex === 0 && productIndex < 2} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    </>
  );
}
