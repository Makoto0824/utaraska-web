'use client';

import { trackOddToolsAffiliateClick } from '@/lib/designshelf/oddMakingAnalytics';
import type { OddToolsLinkType } from '@/lib/designshelf/oddToolsCatalog';

const LINK_LABELS: Record<OddToolsLinkType, string> = {
  amazon: 'Amazonで見る',
  invite: '招待リンクから登録する',
  official: '公式サイトを見る',
};

export function ToolsAffiliateLink({
  href,
  productId,
  productName,
  linkType,
}: {
  href: string;
  productId: string;
  productName: string;
  linkType: OddToolsLinkType;
}) {
  const label = LINK_LABELS[linkType] ?? '購入先を見る';

  return (
    <a
      href={href}
      target="_blank"
      rel={linkType === 'official' ? 'noopener noreferrer' : 'sponsored noopener noreferrer'}
      aria-label={`${productName}：${label}`}
      onClick={() =>
        trackOddToolsAffiliateClick({
          product_id: productId,
          product_name: productName,
          link_url: href,
        })
      }
      className="mt-auto inline-flex md:self-start items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
    >
      {label}
    </a>
  );
}
