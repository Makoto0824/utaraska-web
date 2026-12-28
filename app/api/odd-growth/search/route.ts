import { NextRequest, NextResponse } from 'next/server';
import { readConfig } from '@/lib/odd-growth/config';
import { readSession } from '@/lib/odd-growth/session';
import { searchPosts, ThreadsApiError } from '@/lib/odd-growth/threads';

export async function POST(request: NextRequest) {
  const config = readConfig();
  if (!config) {
    return NextResponse.json({ error: 'App configuration is incomplete.' }, { status: 500 });
  }

  const session = await readSession(config.sessionSecret);
  if (!session) {
    return NextResponse.json({ error: 'Connect a Threads account first.' }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { q?: string } | null;
  const query = body?.q?.trim() ?? '';
  if (!query) {
    return NextResponse.json({ error: 'Enter a keyword.' }, { status: 400 });
  }

  try {
    const posts = await searchPosts(config.apiBase, session.accessToken, query);
    return NextResponse.json({
      query,
      posts,
      note: 'Until threads_keyword_search is approved, Threads returns only posts owned by the connected account.',
    });
  } catch (error) {
    const message =
      error instanceof ThreadsApiError ? error.message : 'Keyword search failed.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
