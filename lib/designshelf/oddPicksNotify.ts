/**
 * /odd/picks の自動更新結果を Slack Incoming Webhook へ送る。
 * Webhook URL は環境変数だけに置き、ログには出さない。
 */

const PICKS_URL = 'https://www.utaraska.co.jp/odd/picks';

type RefreshCategoryCount = {
  category: string;
  count: number;
};

function formatJst(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function buildMessage(input: {
  ok: boolean;
  updatedAt?: string;
  error?: string;
  categories?: RefreshCategoryCount[];
}): string {
  if (!input.ok) {
    return [
      'Amazonおすすめの自動更新に失敗しました。',
      input.error ? `理由: ${input.error}` : null,
      `ページ: ${PICKS_URL}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  const lines = [
    'Amazonおすすめの自動更新が成功しました。',
    input.updatedAt ? `更新: ${formatJst(input.updatedAt)}` : null,
    ...(input.categories ?? []).map((entry) => `${entry.category}: ${entry.count}件`),
    `ページ: ${PICKS_URL}`,
  ];
  return lines.filter(Boolean).join('\n');
}

export async function notifyOddPicksRefresh(input: {
  ok: boolean;
  updatedAt?: string;
  error?: string;
  categories?: RefreshCategoryCount[];
}): Promise<void> {
  const webhook = process.env.SLACK_PICKS_WEBHOOK_URL?.trim();
  if (!webhook) return;

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: buildMessage(input) }),
    });
    if (!response.ok) {
      console.error('odd picks Slack notify failed', response.status);
    }
  } catch {
    console.error('odd picks Slack notify failed');
  }
}
