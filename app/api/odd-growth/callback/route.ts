import { NextRequest, NextResponse } from 'next/server';
import { readConfig } from '@/lib/odd-growth/config';
import {
  SESSION_COOKIE,
  STATE_COOKIE,
  sealSession,
  sessionCookieOptions,
} from '@/lib/odd-growth/session';
import {
  exchangeCode,
  exchangeLongLivedToken,
  getProfile,
} from '@/lib/odd-growth/threads';

function redirectReview(appUrl: string, reviewPath: string, error?: string) {
  const url = new URL(reviewPath, appUrl);
  if (error) url.searchParams.set('error', error);
  return NextResponse.redirect(url);
}

export async function GET(request: NextRequest) {
  const config = readConfig();
  if (!config) {
    return new NextResponse('App configuration is incomplete.', { status: 500 });
  }

  const params = request.nextUrl.searchParams;
  if (params.get('error')) {
    return redirectReview(config.appUrl, config.reviewPath, 'denied');
  }

  const code = params.get('code');
  const state = params.get('state');
  const expectedState = request.cookies.get(STATE_COOKIE)?.value;
  if (!code || !state || !expectedState || state !== expectedState) {
    return redirectReview(config.appUrl, config.reviewPath, 'state');
  }

  try {
    const shortLived = await exchangeCode({
      apiBase: config.apiBase,
      appId: config.appId,
      appSecret: config.appSecret,
      redirectUri: config.redirectUri,
      code,
    });
    const longLived = await exchangeLongLivedToken({
      appSecret: config.appSecret,
      accessToken: shortLived.accessToken,
    });
    const profile = await getProfile(config.apiBase, longLived.accessToken);
    const maxAge = Math.max(60, Math.min(longLived.expiresIn, 60 * 24 * 60 * 60));
    const response = redirectReview(config.appUrl, config.reviewPath);
    response.cookies.set(
      SESSION_COOKIE,
      sealSession(
        {
          accessToken: longLived.accessToken,
          userId: profile.id || shortLived.userId,
          username: profile.username,
          expiresAt: Date.now() + maxAge * 1000,
        },
        config.sessionSecret,
      ),
      sessionCookieOptions(maxAge),
    );
    response.cookies.set(STATE_COOKIE, '', sessionCookieOptions(0));
    return response;
  } catch {
    return redirectReview(config.appUrl, config.reviewPath, 'oauth');
  }
}
