import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { refreshAmazonCreatorsPicksSnapshot } from '@/lib/designshelf/amazonCreatorsPicksStore';
import { notifyOddPicksRefresh } from '@/lib/designshelf/oddPicksNotify';

export const dynamic = 'force-dynamic';
export const maxDuration = 120;
export const preferredRegion = 'hnd1';

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return process.env.NODE_ENV !== 'production';
  const header = request.headers.get('authorization');
  return header === `Bearer ${secret}`;
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  try {
    const snapshot = await refreshAmazonCreatorsPicksSnapshot();
    revalidateTag('odd-picks', 'max');
    revalidatePath('/odd/picks');
    const categories = snapshot.categories.map((category) => ({
      category: category.category,
      count: category.products.length,
      fetchedCount: category.fetchedCount,
    }));
    await notifyOddPicksRefresh({
      ok: true,
      updatedAt: snapshot.updatedAt,
      categories,
    });
    return NextResponse.json({
      ok: true,
      updatedAt: snapshot.updatedAt,
      expiresAt: snapshot.expiresAt,
      categories,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'refresh_failed';
    await notifyOddPicksRefresh({ ok: false, error: message });
    return NextResponse.json({ ok: false, error: message }, { status: 503 });
  }
}
