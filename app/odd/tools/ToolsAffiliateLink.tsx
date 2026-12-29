'use client';

import { trackOddToolsAffiliateClick } from '@/lib/designshelf/oddMakingAnalytics';

export function ToolsAffiliateLink({
  href,
  productId,
  productName,
}: {
  href: string;
  productId: string;
  productName: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={() =>
        trackOddToolsAffiliateClick({
          product_id: productId,
          product_name: productName,
          link_url: href,
        })
      }
      className="mt-auto inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
    >
      購入先を見る
    </a>
  );
}
