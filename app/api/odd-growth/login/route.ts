import { randomBytes } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { readConfig, REVIEW_PATH } from '@/lib/odd-growth/config';
import { STATE_COOKIE, sessionCookieOptions } from '@/lib/odd-growth/session';

export async function GET(request: NextRequest) {
  const config = readConfig();
  if (!config) {
    return NextResponse.redirect(new URL(`${REVIEW_PATH}?error=config`, request.url));
  }

  const state = randomBytes(16).toString('hex');
  const authorize = new URL('https://threads.com/oauth/authorize');
  authorize.searchParams.set('client_id', config.appId);
  authorize.searchParams.set('redirect_uri', config.redirectUri);
  authorize.searchParams.set('scope', 'threads_basic,threads_keyword_search');
  authorize.searchParams.set('response_type', 'code');
  authorize.searchParams.set('state', state);

  const response = NextResponse.redirect(authorize);
  response.cookies.set(STATE_COOKIE, state, sessionCookieOptions(10 * 60));
  return response;
}
